import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  SequenceDiagram,
} from '@/primitives';

function BrowserNavigationPipelineSvg() {
  const topRow = [
    { step: '1. URL Navigation', sub: 'Type address + Enter', x: 26, tone: 'accent' as const },
    { step: '2. HTTP Byte Stream', sub: 'HTML & CSS bytes arrive', x: 222, tone: 'teal' as const },
    { step: '3. HTML & CSS Parse', sub: 'Tokenize tags & rules', x: 418, tone: 'purple' as const },
    { step: '4. DOM + CSSOM', sub: 'Node & style trees', x: 614, tone: 'ok' as const },
  ];

  const bottomRow = [
    { step: '5. Render Tree', sub: 'Visible nodes + styles', x: 26, tone: 'ok' as const },
    { step: '6. Layout', sub: 'Box x, y, width, height', x: 222, tone: 'accent' as const },
    { step: '7. Paint', sub: 'Draw text & pixels', x: 418, tone: 'teal' as const },
    { step: '8. GPU Composite', sub: 'Merge layers to screen', x: 614, tone: 'purple' as const },
  ];

  const toneStyle = {
    accent: { fill: 'var(--accent-soft)', stroke: 'var(--accent)' },
    teal: { fill: 'var(--teal-soft)', stroke: 'var(--teal)' },
    purple: { fill: 'var(--purple-soft)', stroke: 'var(--purple)' },
    ok: { fill: 'var(--ok-soft)', stroke: 'var(--ok)' },
  };

  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Eight-stage browser rendering pipeline from URL Navigation and HTTP Byte Stream through HTML and CSS Parsing, DOM and CSSOM, Render Tree, Layout, Paint, and GPU Composite"
    >
      <defs>
        <marker id="nav-pipe-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      <rect x="10" y="8" width="800" height="210" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="30" fontSize="11.4" fontWeight="700" fill="var(--text)">
        The ~50 ms Browser Pipeline: From Pressing Enter to Pixels on Screen
      </text>
      <text x="26" y="46" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        DOM = Document Object Model (HTML tree) · CSSOM = CSS Object Model (Style tree) · GPU = Graphics Processing Unit
      </text>

      {/* Row 1: Stages 1 to 4 */}
      {topRow.map((b, idx) => {
        const s = toneStyle[b.tone];
        return (
          <g key={b.step}>
            <rect x={b.x} y="62" width="174" height="52" rx="7" fill={s.fill} stroke={s.stroke} strokeWidth="1.5" />
            <text x={b.x + 87} y="84" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {b.step}
            </text>
            <text x={b.x + 87} y="101" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
              {b.sub}
            </text>
            {idx < 3 && (
              <line
                x1={b.x + 176}
                y1="88"
                x2={b.x + 193}
                y2="88"
                stroke="var(--text-muted)"
                strokeWidth="1.7"
                markerEnd="url(#nav-pipe-arr)"
              />
            )}
          </g>
        );
      })}

      {/* Connector Row 1 -> Row 2 */}
      <path
        d="M 701 114 L 701 128 L 113 128 L 113 140"
        fill="none"
        stroke="var(--text-muted)"
        strokeWidth="1.6"
        strokeDasharray="4 3"
        markerEnd="url(#nav-pipe-arr)"
      />

      {/* Row 2: Stages 5 to 8 */}
      {bottomRow.map((b, idx) => {
        const s = toneStyle[b.tone];
        return (
          <g key={b.step}>
            <rect x={b.x} y="144" width="174" height="52" rx="7" fill={s.fill} stroke={s.stroke} strokeWidth="1.5" />
            <text x={b.x + 87} y="166" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {b.step}
            </text>
            <text x={b.x + 87} y="183" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
              {b.sub}
            </text>
            {idx < 3 && (
              <line
                x1={b.x + 176}
                y1="170"
                x2={b.x + 193}
                y2="170"
                stroke="var(--text-muted)"
                strokeWidth="1.7"
                markerEnd="url(#nav-pipe-arr)"
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}

function UrlAndHttpAnatomySvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Uniform Resource Locator anatomy showing scheme, host, port, path, query string, and client-only fragment identifier alongside HTTP request and response headers"
    >
      <rect x="10" y="8" width="800" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="30" fontSize="11.3" fontWeight="700" fill="var(--text)">
        Uniform Resource Locator (URL) Wire Anatomy &amp; HyperText Transfer Protocol (HTTP) Headers
      </text>
      <text x="26" y="46" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Everything before #fragment travels over Transmission Control Protocol (TCP); #fragment stays in the browser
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
      <text x="40" y="136" fontSize="10" fontWeight="700" fill="var(--accent)">HTTP/2 Request (Multiplexed HTTP v2)</text>
      <text x="40" y="153" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">GET /guide/html?lang=en&amp;v=2 HTTP/2</text>
      <text x="40" y="168" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Host: docs.site.dev · Accept: text/html</text>
      <text x="40" y="183" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--warn)">(#box-model stripped locally before sending!)</text>

      <rect x="420" y="118" width="374" height="74" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="434" y="136" fontSize="10" fontWeight="700" fill="var(--ok)">HTTP/2 Response + Charset Contract</text>
      <text x="434" y="153" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">HTTP/2 200 OK</text>
      <text x="434" y="168" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">Content-Type: text/html; charset=utf-8</text>
      <text x="434" y="183" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">X-Content-Type-Options: nosniff</text>
    </svg>
  );
}

function SemanticVsDivSoupSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of non-semantic div soup versus Semantic HTML5 landmark elements generating an Accessibility Object Model tree"
    >
      {/* Left: div soup */}
      <rect x="12" y="10" width="388" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11.3" fontWeight="700" fill="var(--danger)">
        A. Generic &lt;div&gt;-Soup (Opaque Accessibility Tree)
      </text>
      <text x="28" y="48" fontSize="9.3" fill="var(--text-muted)">
        No landmark roles, no Tab focus, weak Search Engine Optimization (SEO)
      </text>

      <rect x="28" y="60" width="356" height="102" rx="7" fill="var(--bg-code)" stroke="var(--border)" />
      <text x="40" y="79" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">&lt;div class=&quot;top-bar&quot;&gt;Menu&lt;/div&gt;</text>
      <text x="40" y="96" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">&lt;div class=&quot;body-wrap&quot;&gt;</text>
      <text x="52" y="113" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--danger)">&lt;div class=&quot;btn&quot; onclick=&quot;save()&quot;&gt;Save&lt;/div&gt;</text>
      <text x="40" y="130" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">&lt;/div&gt;</text>
      <text x="40" y="148" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">Accessibility Tree: generic → generic → generic (&quot;Save&quot;)</text>

      <rect x="28" y="170" width="356" height="28" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="206" y="188" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--danger)">
        Tab key skips .btn; Landmark Rotor sees 0 landmarks
      </text>

      {/* Right: semantic HTML5 */}
      <rect x="420" y="10" width="388" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.3" fontWeight="700" fill="var(--ok)">
        B. Semantic HTML5 Landmarks &amp; Native Controls
      </text>
      <text x="436" y="48" fontSize="9.3" fill="var(--text-muted)">
        Structured DOM → Accessibility Object Model (AOM)
      </text>

      <rect x="436" y="60" width="356" height="102" rx="7" fill="var(--bg-code)" stroke="var(--border)" />
      <text x="448" y="79" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--teal)">&lt;header&gt;&lt;nav aria-label=&quot;Main&quot;&gt;...&lt;/nav&gt;&lt;/header&gt;</text>
      <text x="448" y="96" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">&lt;main&gt;&lt;article&gt;&lt;h1&gt;Title&lt;/h1&gt;</text>
      <text x="460" y="113" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">&lt;button type=&quot;button&quot;&gt;Save&lt;/button&gt;</text>
      <text x="448" y="130" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">&lt;/article&gt;&lt;/main&gt;&lt;footer&gt;...&lt;/footer&gt;</text>
      <text x="448" y="148" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">AOM exposes: banner → navigation → main → button</text>

      <rect x="436" y="170" width="356" height="28" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="614" y="188" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        Built-in Tab focus, Enter/Space activation &amp; Skip-to-Main
      </text>
    </svg>
  );
}

function CascadePipelineSvg() {
  const tiers = [
    { rank: '1', name: 'Origin & !important', note: 'User-Agent (browser) < Author (page) < Author !important', tone: 'purple' as const },
    { rank: '2', name: 'Inline style=""', note: 'Beats normal author stylesheets (unless !important)', tone: 'warn' as const },
    { rank: '3', name: '@layer Order', note: 'Unlayered beats @layer; later @layer beats earlier @layer', tone: 'teal' as const },
    { rank: '4', name: 'Specificity (a, b, c)', note: 'Lexicographical (a first, then b, then c): ID > Class > Tag', tone: 'accent' as const },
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
      <text x="26" y="30" fontSize="11.4" fontWeight="700" fill="var(--text)">
        Cascading Style Sheets (CSS) Cascade Decision Pipeline (Highest Precedence → Tie-Breaker)
      </text>
      <text x="26" y="46" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Specificity is ONLY consulted at Step 4—after Origin, Inline style, and @layer have been checked!
      </text>

      {tiers.map((t, idx) => {
        const y = 58 + idx * 27;
        const c = toneMap[t.tone];
        return (
          <g key={t.rank}>
            <rect x="26" y={y} width="768" height="23" rx="5" fill={c.fill} stroke={c.stroke} strokeWidth="1.2" />
            <text x="38" y={y + 15} fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill={c.stroke}>
              Step {t.rank}
            </text>
            <text x="102" y={y + 15} fontSize="10" fontWeight="700" fill="var(--text)">
              {t.name}
            </text>
            <text x="272" y={y + 15} fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {t.note}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function CascadeWorkedTraceSvg() {
  const rows = [
    {
      layer: '@layer base (Rank 1)',
      rule: ':where(#buy) { background: gray; }',
      spec: '(0, 0, 0)',
      status: 'Rank 1 · Loses',
      fill: 'var(--bg-subtle)',
      stroke: 'var(--border-strong)',
      statusColor: 'var(--text-muted)',
    },
    {
      layer: '@layer components (Rank 2)',
      rule: '#buy.btn { background: blue; }',
      spec: '(1, 1, 0)',
      status: 'Rank 2 · Loses',
      fill: 'var(--accent-soft)',
      stroke: 'var(--accent)',
      statusColor: 'var(--accent)',
    },
    {
      layer: '@layer utilities (Rank 3)',
      rule: '.primary { background: green; }',
      spec: '(0, 1, 0)',
      status: 'Rank 3 · WINS ✓',
      fill: 'var(--ok-soft)',
      stroke: 'var(--ok)',
      statusColor: 'var(--ok)',
    },
  ];

  return (
    <svg
      viewBox="0 0 820 210"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Worked cascade trace comparing three competing rules on button id buy class btn primary across @layer order and specificity"
    >
      <rect x="10" y="8" width="800" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="26" y="30" fontSize="11.3" fontWeight="700" fill="var(--text)">
        Worked Trace Target: &lt;button id=&quot;buy&quot; class=&quot;btn primary&quot;&gt;Buy&lt;/button&gt;
      </text>
      <text x="26" y="46" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Declared at top: @layer base, components, utilities;  (later layer outranks earlier layer regardless of tuple)
      </text>

      {rows.map((r, idx) => {
        const y = 60 + idx * 44;
        return (
          <g key={r.layer}>
            <rect x="26" y={y} width="768" height="36" rx="6" fill={r.fill} stroke={r.stroke} strokeWidth={idx === 2 ? 1.8 : 1.2} />
            <text x="38" y={y + 22} fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {r.layer}
            </text>
            <text x="226" y={y + 22} fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {r.rule}
            </text>
            <rect x="540" y={y + 6} width="116" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
            <text x="598" y={y + 22} textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {r.spec}
            </text>
            <rect x="666" y={y + 6} width="116" height="24" rx="4" fill="var(--bg-elevated)" stroke={r.stroke} />
            <text x="724" y={y + 22} textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill={r.statusColor}>
              {r.status}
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
      <text x="28" y="48" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Declared: width: 200px; padding: 20px; border: 5px solid;
      </text>

      {/* content-box bar */}
      <text x="28" y="72" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        content-box (default) → Rendered = 250px!
      </text>
      <rect x="28" y="80" width="250" height="30" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="2" />
      <rect x="53" y="84" width="200" height="22" rx="3" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="153" y="99" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
        200px + 40 + 10 = 250px
      </text>

      {/* border-box bar */}
      <text x="28" y="132" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        border-box → Rendered = 200px (exact!)
      </text>
      <rect x="28" y="140" width="200" height="30" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <rect x="53" y="144" width="150" height="22" rx="3" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="128" y="159" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        150 + 40 + 10 = 200px
      </text>

      {/* Right: Margin Collapse */}
      <rect x="420" y="10" width="388" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="436" y="32" fontSize="11.3" fontWeight="700" fill="var(--teal)">
        B. Vertical Margin Collapse (Normal Block Flow)
      </text>
      <text x="436" y="48" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Adjacent vertical margins merge to max(m1, m2), NOT m1 + m2
      </text>

      <rect x="444" y="64" width="340" height="32" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="614" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Block 1 (margin-bottom: 24px)
      </text>

      <rect x="444" y="98" width="340" height="30" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" strokeDasharray="4 3" />
      <text x="614" y="117" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Collapsed Gap = max(24px, 16px) = 24px (NOT 40px)
      </text>

      <rect x="444" y="130" width="340" height="32" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="614" y="150" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Block 2 (margin-top: 16px)
      </text>

      <text x="614" y="182" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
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
      <text x="28" y="48" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Self-contained layout mini-world: traps floats &amp; child margins
      </text>

      <rect x="28" y="62" width="356" height="98" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="42" y="80" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        .card (display: flow-root) → Height expands!
      </text>
      <rect x="42" y="90" width="118" height="56" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="101" y="122" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        float: left
      </text>
      <rect x="174" y="90" width="194" height="56" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="271" y="114" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Sibling BFC never wraps
      </text>
      <text x="271" y="130" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        under float; no shadow clip
      </text>
      <text x="206" y="182" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Prefer flow-root over overflow: hidden (keeps shadows!)
      </text>

      {/* Right: Stacking Context Trap */}
      <rect x="420" y="10" width="388" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="436" y="32" fontSize="11.3" fontWeight="700" fill="var(--danger)">
        B. Stacking Context Trap (Why z-index: 9999 Fails!)
      </text>
      <text x="436" y="48" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        z-index is ONLY compared within the SAME Stacking Context
      </text>

      {/* Header Context z=1 */}
      <rect x="436" y="62" width="174" height="96" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="523" y="80" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        &lt;header&gt; (z-index: 1)
      </text>
      <rect x="450" y="92" width="146" height="52" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="523" y="114" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        .dropdown
      </text>
      <text x="523" y="130" textAnchor="middle" fontSize="9.0" fontFamily="var(--font-mono)" fill="var(--text)">
        z: 9999 (trapped!)
      </text>

      {/* Main Context z=2 overlapping */}
      <rect x="594" y="84" width="198" height="74" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="693" y="114" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        &lt;main&gt; (z-index: 2)
      </text>
      <text x="693" y="134" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
        Paints ON TOP of 9999!
      </text>

      <text x="614" y="182" textAnchor="middle" fontSize="9.0" fontFamily="var(--font-mono)" fill="var(--text-muted)">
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
    'Start from how a URL becomes pixels, trace HTTP response contracts and Semantic HTML5 landmarks, and master the exact CSS Cascade (@layer + specificity tuples), box-sizing, Margin Collapse, Block Formatting Contexts, and Stacking Contexts.',
  status: 'ready',
  sections: [
    {
      id: 'http-url-and-semantic-html',
      number: '1.1.1',
      title: 'HTTP Document Contracts, URLs & Semantic HTML5 Landmarks',
      depth: 'concept',
      summary:
        'See how pressing Enter on a URL flows through HTTP, HTML/CSS parsing, DOM, CSSOM, Render Tree, Layout, Paint, and GPU Composite, and why Semantic HTML5 landmarks outperform generic <div>-soup.',
      terms: [
        'DOM & CSSOM',
        'Render Tree',
        'Uniform Resource Locator (URL)',
        'HyperText Transfer Protocol (HTTP)',
        'Content-Type & UTF-8',
        'Semantic HTML5',
        'Accessibility Object Model (AOM)',
      ],
      slides: [
        {
          id: 'browser-navigation-to-pixels-overview',
          title: 'From Pressing Enter to Pixels: The End-to-End Browser Pipeline',
          subtitle: 'What happens in the ~50 ms after you type a Uniform Resource Locator (URL) and press Enter',
          tag: 'Concept · Cold On-Ramp',
          fragments: 2,
          takeaway:
            'A browser turns an HTTP byte stream into a DOM tree (HTML structure) and CSSOM tree (styles), merges only visible nodes into the Render Tree, and then runs Layout, Paint, and GPU Composite.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <BrowserNavigationPipelineSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Worked Input → DOM + CSSOM Trees</div>
                    <pre
                      style={{
                        margin: '0 0 0.45rem 0',
                        padding: '0.45rem 0.55rem',
                        fontSize: '0.75rem',
                        borderRadius: 6,
                        background: 'var(--bg-code)',
                        border: '1px solid var(--border)',
                        overflowX: 'auto',
                      }}
                    >{`<!-- HTML -->
<h1>Hello</h1>
<p class="hidden">Secret</p>

/* CSS */
h1 { color: navy; }
.hidden { display: none; }`}</pre>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>DOM</strong> (Document Object Model) parses <strong>both</strong> elements:{' '}
                      <code>h1</code> (+ text <code>&quot;Hello&quot;</code>) and <code>p.hidden</code> (+ text{' '}
                      <code>&quot;Secret&quot;</code>). <strong>CSSOM</strong> (CSS Object Model) stores two rules:{' '}
                      <code>h1 → color: navy</code> and <code>.hidden → display: none</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Render Tree → Layout → Paint → GPU Composite
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.79rem', gap: '0.35rem' }}>
                      <div>
                        <strong>Render Tree:</strong> Combines DOM + CSSOM, keeping <strong>only</strong>{' '}
                        <code>h1 (&quot;Hello&quot;, color: navy)</code>. Because <code>display: none</code> removes geometry,{' '}
                        <code>&lt;p class=&quot;hidden&quot;&gt;</code> is excluded completely!
                      </div>
                      <div>
                        <strong>Layout:</strong> Computes exact box coordinates (<code>x, y, width, height</code>) for{' '}
                        <code>h1</code>.
                      </div>
                      <div>
                        <strong>Paint &amp; GPU Composite:</strong> Paint draws navy glyphs into layer bitmaps; the{' '}
                        <strong>Graphics Processing Unit (GPU)</strong> composites layers onto your display.
                      </div>
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the 8 stages in the diagram from top-left to bottom-right to build your master map of the
                browser before diving into details:
              </p>
              <ol>
                <li>
                  <strong>Top Row (Stages 1–4, Fetch &amp; Parse):</strong> Typing a{' '}
                  <strong>Uniform Resource Locator (URL)</strong> starts an{' '}
                  <strong>HTTP (HyperText Transfer Protocol)</strong> fetch. As HTML and CSS bytes stream in, the
                  parsers build two separate in-memory trees: the <strong>Document Object Model (DOM)</strong> for HTML
                  elements and text, and the <strong>CSS Object Model (CSSOM)</strong> for stylesheet rules.
                </li>
                <li>
                  <strong>Bottom Row (Stages 5–8, Geometry &amp; Pixels):</strong> The engine combines DOM and CSSOM
                  into the <strong>Render Tree</strong>, computes box sizes and positions in <strong>Layout</strong>,
                  fills pixels in <strong>Paint</strong>, and hands layers to the{' '}
                  <strong>Graphics Processing Unit (GPU)</strong> in <strong>GPU Composite</strong>.
                </li>
                <li>
                  <strong>Tracing the Worked Example (Panels 1 &amp; 2):</strong> Look at the 4-line HTML and 2-line CSS
                  snippet in Panel 1. Even though <code>&lt;p class=&quot;hidden&quot;&gt;Secret&lt;/p&gt;</code> has{' '}
                  <code>display: none</code>, it <em>still</em> enters the DOM tree (so JavaScript can read or unhide it
                  later). When Panel 2 builds the Render Tree, <code>display: none</code> drops <code>p.hidden</code>{' '}
                  before Layout ever runs—only <code>h1</code> gets a bounding box and navy pixels!
                </li>
              </ol>
              <Callout kind="invariant" title="Road Map for Chapter 1">
                Sections 1.1.1–1.1.3 cover Stages 1–4 (URLs, HTTP, Semantic HTML/DOM, CSS Cascade, and Box Model);
                Sections 1.2.1–1.2.3 cover Stage 6 layout engines (Flexbox, Grid) and DOM Events.
              </Callout>
            </>
          ),
          terms: ['DOM & CSSOM', 'Render Tree'],
        },
        {
          id: 'url-anatomy-and-http-exchange',
          title: 'From URL to HTTP Response: Document Encoding & MIME Contracts',
          subtitle: 'Every web page begins with a Uniform Resource Locator (URL) and a HyperText Transfer Protocol (HTTP) byte stream',
          tag: 'Concept · Web Document Fetch',
          fragments: 3,
          takeaway:
            'Browsers strip #fragment locally before sending an HTTP request, and rely on Content-Type: text/html; charset=utf-8 plus nosniff to decode bytes without Mojibake or MIME-confusion Cross-Site Scripting (XSS).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <UrlAndHttpAnatomySvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. URL #fragment Is Client-Only</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Parts from <code>/guide/html</code> through <code>?lang=en&amp;v=2</code> travel over{' '}
                      <strong>HTTP/2</strong> (multiplexed HTTP version 2). The <code>#box-model</code> fragment is{' '}
                      <strong>never</strong> sent to the server—browsers use it locally to scroll or drive Single-Page
                      Application (SPA) routes.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Charset &amp; UTF-8 Precedence
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Without <strong>8-bit Unicode Transformation Format (UTF-8)</strong>, multi-byte characters corrupt
                      into <strong>Mojibake</strong> (garbled text such as <code>Ã©</code> when bytes are decoded with the
                      wrong encoding). The HTTP <code>Content-Type</code> header overrides{' '}
                      <code>&lt;meta charset=&quot;utf-8&quot;&gt;</code>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. MIME Type &amp; nosniff
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Multipurpose Internet Mail Extensions (MIME)</strong> labels (such as{' '}
                      <code>text/html</code>) tell the browser how to parse bytes. Sending{' '}
                      <code>X-Content-Type-Options: nosniff</code> stops browsers from guessing and executing an uploaded{' '}
                      <code>.txt</code> file as script—preventing <strong>Cross-Site Scripting (XSS)</strong> (attacker
                      scripts running in a user&apos;s browser).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the diagram from the top URL bar down to the two wire boxes below, then connect each fragment card:
              </p>
              <ul>
                <li>
                  <strong>Top URL Strip → Bottom-Left Wire Box (Fragment 1):</strong> Notice how the first five boxes (
                  <code>https://</code>, <code>docs.site.dev</code>, <code>:443</code>, <code>/guide/html</code>,{' '}
                  <code>?lang=en&amp;v=2</code>) map directly into <code>GET /guide/html?lang=en&amp;v=2 HTTP/2</code>{' '}
                  and <code>Host: docs.site.dev</code>. The dashed orange box (<code>#box-model</code>) stays inside the
                  browser and never crosses the network.
                </li>
                <li>
                  <strong>Bottom-Right Wire Box (Fragments 2 &amp; 3):</strong> The server replies with status{' '}
                  <code>200 OK</code> (other common codes: <code>301/308</code> permanent redirect,{' '}
                  <code>304 Not Modified</code> cached reuse, <code>4xx</code> client error, <code>5xx</code> server
                  error), the authoritative <code>charset=utf-8</code> encoding, and <code>nosniff</code>.
                </li>
                <li>
                  <strong>Pre-scanner &amp; Fallback <code>&lt;meta charset=&quot;utf-8&quot;&gt;</code>:</strong> Always
                  place <code>&lt;meta charset=&quot;utf-8&quot;&gt;</code> in the first 1,024 bytes of{' '}
                  <code>&lt;head&gt;</code> so the HTML <strong>pre-scanner</strong> (a fast lookahead pass that
                  discovers stylesheets and scripts early) and local file loads never guess an old legacy encoding.
                </li>
              </ul>
              <Callout kind="production" title="Continuous Integration (CI) Verification With curl">
                Run <code>curl -sI https://your-site.com/ | grep -iE &quot;content-type|x-content-type&quot;</code> in{' '}
                <strong>Continuous Integration (CI)</strong> (automated checks run on every code push) to verify every
                HTML entrypoint serves <code>text/html; charset=utf-8</code> and{' '}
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
          subtitle: 'Why HyperText Markup Language 5 (HTML5) semantics—not div-soup—power screen readers, keyboards, and Search Engine Optimization (SEO)',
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
                    <div className="panel-box-title">1. Accessibility Object Model (AOM) &amp; SEO</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Alongside the DOM tree, browsers build an <strong>Accessibility Object Model (AOM)</strong> tree of
                      roles, names, and states. Screen readers expose a <strong>Landmark Rotor</strong> (keyboard
                      shortcut menu listing <code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code>,{' '}
                      <code>&lt;main&gt;</code>, and <code>&lt;footer&gt;</code>), and{' '}
                      <strong>Search Engine Optimization (SEO)</strong> crawlers rank structured content accurately.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Native Controls &amp; First Rule of ARIA
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      A native <code>&lt;button&gt;</code> gives <code>Tab</code> focus, <code>Enter</code>/
                      <code>Space</code> activation, and <code>disabled</code> states automatically. Under{' '}
                      <strong>Accessible Rich Internet Applications (ARIA)</strong> (attributes like{' '}
                      <code>aria-label</code>), never rebuild a native control with{' '}
                      <code>&lt;div role=&quot;button&quot;&gt;</code>—failing{' '}
                      <strong>WCAG 2.2 Level A</strong> (baseline Web Content Accessibility Guidelines).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the two side-by-side panels in the diagram above before reading the two rules beneath them:
              </p>
              <ul>
                <li>
                  <strong>Panel A (Generic <code>&lt;div&gt;</code>-Soup):</strong> Every element maps to a meaningless{' '}
                  <code>generic</code> node in the Accessibility Tree. A keyboard user pressing <code>Tab</code> skips{' '}
                  <code>.btn</code> completely, and a screen reader&apos;s Landmark Rotor finds zero page regions.
                </li>
                <li>
                  <strong>Panel B (Semantic HTML5 Landmarks):</strong> Replacing those <code>&lt;div&gt;</code>s with{' '}
                  <code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code>,{' '}
                  <code>&lt;footer&gt;</code>, and <code>&lt;button&gt;</code> automatically emits{' '}
                  <code>banner → navigation → main → button</code> in the AOM—giving every interactive control a{' '}
                  <strong>Role</strong>, <strong>Name/State</strong>, and <strong>Keyboard Operability</strong>.
                </li>
                <li>
                  <strong>Heading &amp; Form Hygiene (Fragments 1 &amp; 2):</strong> Keep one logical{' '}
                  <code>&lt;h1&gt;</code> per page without skipping levels (<code>&lt;h1&gt; → &lt;h3&gt;</code>) just
                  for visual size (use CSS classes instead), and always pair <code>&lt;input id=&quot;email&quot;&gt;</code>{' '}
                  with <code>&lt;label for=&quot;email&quot;&gt;</code>.
                </li>
              </ul>
              <Callout kind="pitfall" title="The <div onclick> Production Failure Mode">
                Replacing <code>&lt;button&gt;</code> with <code>&lt;div onclick=&quot;...&quot;&gt;</code> breaks
                keyboard-only users (cannot Tab to it), voice-control users (&quot;Click Save&quot; fails), and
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
            'The HTML state-machine tokenizer decodes UTF-8 bytes incrementally as TCP packets arrive—without waiting for the full file—and triggers the preload scanner for stylesheets and scripts.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <SequenceDiagram
                title="Initial Document Navigation: URL → HTTP Response → DOM + AOM"
                actors={[
                  { id: 'browser', label: 'Browser UI', sublabel: 'Address bar' },
                  { id: 'net', label: 'HTTP / TLS', sublabel: 'Encrypted network' },
                  { id: 'origin', label: 'Origin Server', sublabel: 'CDN edge / App' },
                  { id: 'parser', label: 'HTML Parser', sublabel: 'DOM & AOM' },
                ]}
                steps={[
                  {
                    from: 'browser',
                    to: 'net',
                    label: 'Navigate to https://site.dev/docs?v=2#intro',
                    detail: 'Browser parses URL and keeps #intro locally for post-load anchor scrolling.',
                  },
                  {
                    from: 'net',
                    to: 'origin',
                    label: 'GET /docs?v=2 HTTP/2 over TLS',
                    detail: 'Request omits #intro; sends Host and Accept: text/html over encrypted tunnel.',
                  },
                  {
                    from: 'origin',
                    to: 'net',
                    label: '200 OK · Content-Type: text/html; charset=utf-8',
                    detail: 'First TCP congestion window delivers headers, MIME type, and UTF-8 charset.',
                    kind: 'return',
                  },
                  {
                    from: 'net',
                    to: 'parser',
                    label: 'Stream UTF-8 chunks incrementally',
                    detail: 'State-machine tokenizer emits nodes while preload scanner spots <link>/<script>.',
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
              <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
                <div className="panel-box-title">Network &amp; Parser Terms Defined</div>
                <div className="kv-list" style={{ fontSize: '0.78rem', gap: '0.28rem' }}>
                  <div>
                    <strong>Transport Layer Security (TLS):</strong> Encrypted tunnel protecting HTTP requests and
                    responses in transit.{' '}
                    <strong>Content Delivery Network (CDN):</strong> Geographically nearby edge cache serving HTML and
                    assets with low latency.
                  </div>
                  <div>
                    <strong>TCP Congestion Window:</strong> Initial burst of network packets a server can send before
                    waiting for client acknowledgment—small enough that the first HTML chunk often fits in one round
                    trip.
                  </div>
                  <div>
                    <strong>State-Machine Tokenizer &amp; Preload Scanner:</strong> The tokenizer reads bytes
                    chunk-by-chunk, switching between tag/attribute/text states to emit DOM nodes while the{' '}
                    <strong>preload scanner</strong> looks ahead for <code>&lt;link&gt;</code> stylesheets and{' '}
                    <code>&lt;script&gt;</code> URLs so they start downloading immediately.
                  </div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Follow the 5 sequence arrows from top to bottom to see how networking and parsing overlap in time:
              </p>
              <ol>
                <li>
                  <strong>Arrow 1 (Browser UI → HTTP / TLS):</strong> You submit <code>https://site.dev/docs?v=2#intro</code>.
                  The browser strips <code>#intro</code> and remembers it locally.
                </li>
                <li>
                  <strong>Arrow 2 (HTTP / TLS → Origin Server):</strong> The network stack opens a{' '}
                  <strong>Transport Layer Security (TLS)</strong> encrypted tunnel and sends{' '}
                  <code>GET /docs?v=2 HTTP/2</code> to the app or nearest{' '}
                  <strong>Content Delivery Network (CDN)</strong> edge server.
                </li>
                <li>
                  <strong>Arrow 3 (Origin → Network, return):</strong> Within the very first{' '}
                  <strong>TCP congestion window</strong>, <code>200 OK</code> and{' '}
                  <code>Content-Type: text/html; charset=utf-8</code> arrive so the browser locks in UTF-8 decoding right
                  away.
                </li>
                <li>
                  <strong>Arrow 4 (Network → HTML Parser):</strong> Rather than waiting for the whole file, the parser
                  feeds each arriving chunk into its <strong>state-machine tokenizer</strong> and fires the{' '}
                  <strong>preload scanner</strong> in parallel.
                </li>
                <li>
                  <strong>Arrow 5 (HTML Parser → Browser UI):</strong> As DOM and AOM nodes commit, assistive tools see
                  landmarks immediately and the viewport scrolls down to <code>id=&quot;intro&quot;</code>.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-http-and-semantic-html',
          title: 'Diagnostic Check: HTTP Headers, URL Fragments & Semantic HTML5',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.1.1',
          fragments: 0,
          takeaway:
            'HTTP Content-Type charset takes priority over meta charset, URL #fragments stay on the client, and native button elements expose AOM role and keyboard focus automatically.',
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
                  detail: 'nosniff restricts HTML rendering to strict XHTML (Extensible HyperText Markup Language, strict XML-parsed HTML) documents only.',
                },
              ]}
              correctId="b"
              explanation="According to the WHATWG HTML encoding sniffing algorithm, an explicit charset in the HTTP Content-Type response header takes higher precedence than <meta charset='utf-8'>, causing UTF-8 characters to render as Mojibake. Meanwhile, #team-4 is never sent to the server, nosniff only blocks MIME-type guessing (it has nothing to do with strict XML-parsed XHTML), and <div onclick> has neither a button role in the Accessibility Object Model (AOM) nor Tab/Enter keyboard support—use <button type='button'>."
            />
          ),
          notes: (
            <>
              <p>
                Walk through each claim in the scenario before selecting your answer:
              </p>
              <ol>
                <li>
                  <strong>Encoding Precedence:</strong> The HTTP header says <code>iso-8859-1</code> while{' '}
                  <code>&lt;meta&gt;</code> says <code>utf-8</code>. HTTP headers win—producing Mojibake on multi-byte
                  characters.
                </li>
                <li>
                  <strong>URL Fragment:</strong> <code>#team-4</code> stays in the browser, so it cannot trigger a server
                  404 (ruling out Option A).
                </li>
                <li>
                  <strong>Interactive Control &amp; Distractors:</strong> A <code>&lt;div onclick&gt;</code> stays a{' '}
                  <code>generic</code> AOM node without Tab focus (ruling out Option C), and <code>nosniff</code> only
                  stops MIME sniffing—it never forces strict XML-parsed{' '}
                  <strong>XHTML (Extensible HyperText Markup Language)</strong> mode (ruling out Option D).
                </li>
              </ol>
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
        'Master the CSS Cascade priority order including @layer cascade layers, trace competing selectors through (ID, Class/Attr/Pseudo, Element) tuples, compute content-box vs. border-box dimensions, and resolve vertical Margin Collapse.',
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
            'Normal CSS declarations resolve by Origin, Inline Style, @layer Order, Lexicographical Specificity (a, b, c), and Source Order; unlayered rules always beat @layer rules.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CascadePipelineSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Tuple (a, b, c) Is Lexicographical</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <code>a</code> = <code>#id</code> count, <code>b</code> = <code>.class</code> / <code>[attr]</code>{' '}
                      / <strong>pseudo-class</strong> (state selector like <code>:hover</code>), <code>c</code> ={' '}
                      <code>div</code> / <code>::before</code>. <strong>Lexicographical</strong> means compare{' '}
                      <code>a</code> first, then <code>b</code>, then <code>c</code>—so <code>(1, 0, 0)</code>{' '}
                      <strong>always</strong> beats <code>(0, 25, 0)</code>!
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
                Read the 5-step pipeline in the SVG top-to-bottom—never skip straight to Specificity:
              </p>
              <ol>
                <li>
                  <strong>Steps 1–2 (Origin &amp; Inline Style):</strong> <strong>User-Agent</strong> (the browser&apos;s
                  built-in default stylesheet) loses to <strong>Author</strong> (the page developer&apos;s CSS), while{' '}
                  <code>!important</code> flips priority to the top. Normal inline <code>style=&quot;&quot;</code> beats
                  all external author stylesheets.
                </li>
                <li>
                  <strong>Step 3 (<code>@layer</code> Order, Fragment 3):</strong> For normal declarations, later layers
                  beat earlier layers, and <strong>unlayered</strong> author CSS beats every <code>@layer</code>. For{' '}
                  <code>!important</code> declarations, layer priority reverses (earlier layer <code>!important</code>{' '}
                  wins, letting resets enforce <code>[hidden] {'{ display: none !important; }'}</code>).
                </li>
                <li>
                  <strong>Steps 4–5 (Specificity &amp; Source Order, Fragments 1 &amp; 2):</strong> Only rules in the
                  same layer reach Step 4. Try counting{' '}
                  <code>#sidebar ul.nav &gt; li.active a:hover::after</code>: 1 ID (<code>#sidebar</code>), 3
                  classes/pseudo-classes (<code>.nav</code>, <code>.active</code>, <code>:hover</code>), 4
                  elements/pseudo-elements (<code>ul</code>, <code>li</code>, <code>a</code>, <code>::after</code>) ={' '}
                  <code>(1, 3, 4)</code>.
                </li>
              </ol>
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
          id: 'cascade-worked-selector-trace',
          title: 'Worked Example: Tracing 3 Competing Rules Across @layer, (a, b, c), :where() & Source Order',
          subtitle: 'Step-by-step Cascade resolution on a single button element',
          tag: 'Mechanism · Worked Cascade Trace',
          fragments: 3,
          takeaway:
            'Always compare @layer rank before comparing (a, b, c) specificity tuples, treat :where() as (0, 0, 0), and fall back to Source Order only when every higher tier ties.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CascadeWorkedTraceSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Layer Rank &amp; :where()</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Rule 1 uses <code>:where(#buy)</code> inside <code>@layer base</code> (Rank 1). First,{' '}
                      <code>:where()</code> zeroes its tuple to <code>(0, 0, 0)</code>. Second, Rank 1 loses to Ranks 2
                      and 3 before specificity is even inspected!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Same-Layer Tuple Duel
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Suppose <code>@layer components</code> holds both <code>#buy.btn</code> <code>(1, 1, 0)</code> and{' '}
                      <code>button.btn.primary</code> <code>(0, 2, 1)</code>. Since both sit in Rank 2, compare tuples
                      lexicographically: <code>1 &gt; 0</code> in slot <code>a</code>, so <code>#buy.btn</code> wins!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Exact Tie → Source Order
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      In the SVG, <code>.primary</code> in <code>@layer utilities</code> (Rank 3) beats Rank 2 despite
                      smaller <code>(0, 1, 0)</code>. If <code>utilities</code> also declared <code>.btn</code>{' '}
                      <code>(0, 1, 0)</code> earlier in the file, <strong>Source Order</strong> picks the later{' '}
                      <code>.primary</code>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the three rows of the worked trace table on{' '}
                <code>&lt;button id=&quot;buy&quot; class=&quot;btn primary&quot;&gt;Buy&lt;/button&gt;</code>:
              </p>
              <ol>
                <li>
                  <strong>Row 1 (<code>@layer base</code>, Fragment 1):</strong> Even though <code>#buy</code> is an ID,
                  wrapping it in <code>:where(#buy)</code> drops its specificity to <code>(0, 0, 0)</code>—and its
                  layer rank (1) already puts it below both <code>components</code> and <code>utilities</code>.
                </li>
                <li>
                  <strong>Row 2 (<code>@layer components</code>, Fragment 2):</strong> <code>#buy.btn</code> has 1 ID + 1
                  class = <code>(1, 1, 0)</code>. Inside the same layer, that beats any number of classes like{' '}
                  <code>button.btn.primary</code> <code>(0, 2, 1)</code> because <code>a = 1 &gt; 0</code>.
                </li>
                <li>
                  <strong>Row 3 (<code>@layer utilities</code>, Fragment 3):</strong> <code>.primary</code> has only{' '}
                  <code>(0, 1, 0)</code>, yet because <code>utilities</code> is Rank 3 &gt; Rank 2,{' '}
                  <code>background: green</code> wins outright. Only if another <code>(0, 1, 0)</code> rule sits in{' '}
                  <code>utilities</code> does the browser check which line appeared last (Source Order).
                </li>
              </ol>
            </>
          ),
          terms: ['CSS Cascade', 'Specificity Tuple (a, b, c)', '@layer (Cascade Layers)'],
        },
        {
          id: 'box-sizing-and-margin-collapse',
          title: 'Box Model Sizing (content-box vs. border-box) & Margin Collapse',
          subtitle: 'Exact geometry formulas for rendered box widths and Normal Flow vertical margin merging',
          tag: 'Mechanism · Box Geometry',
          fragments: 0,
          takeaway:
            'Always reset *, *::before, *::after to box-sizing: border-box so padding and borders stay inside declared widths; in Normal Flow, vertical margins collapse to max(m1, m2).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <BoxSizingAndCollapseSvg />
              <div className="panel-box" style={{ padding: '0.5rem 0.75rem' }}>
                <div className="panel-box-title">Key Term: Normal Flow</div>
                <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                  <strong>Normal Flow</strong> is the browser&apos;s default layout algorithm before Flexbox or Grid is
                  enabled: block elements (<code>&lt;div&gt;</code>, <code>&lt;p&gt;</code>) stack vertically top-to-bottom,
                  and inline elements (<code>&lt;span&gt;</code>, text) flow horizontally left-to-right. Vertical margin
                  collapse occurs <strong>only</strong> between adjacent block boxes in Normal Flow.
                </p>
              </div>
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
                Trace both panels of the SVG above and match each bar to the four Derivation equations:
              </p>
              <ol>
                <li>
                  <strong>SVG Panel A (<code>content-box</code> vs. <code>border-box</code>):</strong> With{' '}
                  <code>width: 200px; padding: 20px; border: 5px solid</code>, the red <code>content-box</code> bar
                  grows to <code>200 + (20+20) + (5+5) = 250px</code> (Equation 1). The green <code>border-box</code>{' '}
                  bar locks the outer edge at <code>200px</code> and shrinks inner content to <code>150px</code>{' '}
                  (Equation 2).
                </li>
                <li>
                  <strong>SVG Panel B (Vertical Margin Collapse):</strong> In Normal Flow, Block 1&apos;s{' '}
                  <code>24px</code> bottom margin and Block 2&apos;s <code>16px</code> top margin overlap into a single{' '}
                  <code>max(24, 16) = 24px</code> gap instead of adding to <code>40px</code> (Equations 3 &amp; 4).
                </li>
                <li>
                  <strong>Parent–Child Margin Collapse Trap:</strong> If a <code>&lt;section&gt;</code> has no top
                  border, no top padding, and no isolated layout boundary (such as <code>display: flow-root</code>,
                  covered next in Section 1.1.3), its first child <code>&lt;h2 style=&quot;margin-top: 32px&quot;&gt;</code>{' '}
                  pushes the entire parent <code>&lt;section&gt;</code> down by 32px!
                </li>
              </ol>
              <Callout kind="invariant" title="Universal Box-Sizing Best Practice">
                Use <code>html {'{ box-sizing: border-box; }'}</code> paired with{' '}
                <code>*, *::before, *::after {'{ box-sizing: inherit; }'}</code> inside <code>@layer base</code> so
                every component agrees on outer bounding dimensions while legacy widgets opting into{' '}
                <code>content-box</code> still inherit cleanly.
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
          fragments: 0,
          takeaway:
            '@layer precedence outranks specificity tuples for normal declarations, and content-box adds padding plus border on top of declared width.',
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
                Check both halves of the problem independently:
              </p>
              <ol>
                <li>
                  <strong>Color (<code>@layer</code> check):</strong> <code>@layer base, theme;</code> places{' '}
                  <code>theme</code> after <code>base</code>, so <code>.card</code> in <code>theme</code> beats{' '}
                  <code>#app .card.active</code> in <code>base</code> regardless of the ID selector → <code>teal</code>.
                </li>
                <li>
                  <strong>Outer Width (<code>content-box</code> formula):</strong>{' '}
                  <code>300 + (20 + 20) + (5 + 5) = 350px</code> → Option A.
                </li>
              </ol>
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
                      A <strong>Block Formatting Context (BFC)</strong> is a self-contained Normal Flow mini-world that
                      traps internal floats and blocks parent–child margin collapse. Historically, developers hacked{' '}
                      <code>overflow: hidden</code>—which clipped focus rings and dropdowns! Modern CSS uses{' '}
                      <code>display: flow-root</code> with zero clipping side effects.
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
                      <code>isolation: isolate</code> forms a new <strong>Stacking Context</strong> (an atomic paint
                      layer), trapping child <code>z-index: 9999</code> inside its parent&apos;s rank.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through Panel A (layout isolation) and Panel B (paint-order isolation) in the diagram above:
              </p>
              <ul>
                <li>
                  <strong>SVG Panel A (BFC via <code>display: flow-root</code>, Fragment 1):</strong> Notice how{' '}
                  <code>.card</code> expands vertically around the <code>float: left</code> box instead of collapsing
                  to <code>0px</code> height, while the sibling box stays neatly beside the float without wrapping
                  underneath—all without clipping drop shadows.
                </li>
                <li>
                  <strong>SVG Panel B (Stacking Context Trap, Fragment 2):</strong> Even though <code>.dropdown</code>{' '}
                  sets <code>z-index: 9999</code>, its parent <code>&lt;header&gt;</code> created a Stacking Context at{' '}
                  <code>z-index: 1</code>. When the engine paints siblings <code>&lt;header&gt;</code> (<code>1</code>)
                  vs. <code>&lt;main&gt;</code> (<code>2</code>), <code>&lt;main&gt;</code> paints on top of the entire{' '}
                  <code>&lt;header&gt;</code> subtree! Watch out for hidden triggers like <code>opacity: 0.99</code> or{' '}
                  <code>transform: translateY(0)</code>.
                </li>
                <li>
                  <strong>2024–2026 Native Top Layer:</strong> Native <code>&lt;dialog&gt;</code> (via{' '}
                  <code>dialog.showModal()</code>) and HTML <code>popover</code> attributes render in the browser&apos;s{' '}
                  <strong>Top Layer</strong>—above every Stacking Context in the document.
                </li>
              </ul>
              <Callout kind="production" title="Intentional Isolation With isolation: isolate">
                Add <code>isolation: isolate;</code> on your app root container (<code>#root</code>) so portals and
                modals rendered as siblings at <code>&lt;body&gt;</code> level never collide with arbitrary{' '}
                <code>z-index</code> values inside the main app tree.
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
          subtitle: 'Why CSS engines match selectors right-to-left using hash buckets—and how to audit cascade and encoding live',
          tag: 'Internals · Style Engine',
          fragments: 0,
          takeaway:
            'Browser engines (Blink and Gecko) index rules by their rightmost key selector (ID, Class, or Tag) and match right-to-left; inspect final resolution with getComputedStyle() and curl plus grep.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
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
                      'curl -sIL follows redirects and pipes headers into grep (the command-line line-matching text filter) so you can verify text/html; charset=utf-8 and X-Content-Type-Options: nosniff.',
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
              <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
                <div className="panel-box-title">How Blink &amp; Gecko Match CSS Selectors Right-to-Left</div>
                <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                  <strong>Blink</strong> (Chromium/Chrome&apos;s rendering engine) and <strong>Gecko</strong>{' '}
                  (Firefox&apos;s rendering engine) index every CSS rule in a hash table keyed by its{' '}
                  <strong>rightmost selector</strong> (ID → Class → Tag). When styling{' '}
                  <code>&lt;button class=&quot;cta&quot;&gt;</code>, the engine only checks buckets matching{' '}
                  <code>.cta</code> and <code>button</code>, then walks upward along parent pointers—avoiding left-to-right
                  subtree scans.
                </p>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the three diagnostic commands in the code walkthrough and the engine rule box below it:
              </p>
              <ol>
                <li>
                  <strong>Lines 1–2 (<code>curl -sIL ... | grep -iE ...</code>):</strong> <code>curl</code> fetches
                  headers across redirects and <code>grep</code> (the command-line line-matching filter) extracts{' '}
                  <code>HTTP/</code>, <code>content-type</code>, and <code>x-content-type</code> so you can catch missing{' '}
                  <code>charset=utf-8</code> or <code>nosniff</code> before shipping.
                </li>
                <li>
                  <strong>Lines 4–7 (<code>getComputedStyle(el)</code>):</strong> Runs inside browser DevTools Console to
                  inspect the winner of the Cascade pipeline and verify <code>boxSizing</code> is <code>border-box</code>.
                </li>
                <li>
                  <strong>Lines 9–10 (<code>querySelectorAll</code>):</strong> Counts non-semantic{' '}
                  <code>&lt;div onclick&gt;</code> / <code>&lt;span onclick&gt;</code> elements that lack keyboard focus.
                </li>
                <li>
                  <strong>Right-to-Left Engine Matching (Box below code):</strong> For{' '}
                  <code>.sidebar .card div button.cta</code>, matching left-to-right in Blink or Gecko would inspect every{' '}
                  <code>.sidebar</code> subtree and fail 99% of the time. Indexing by rightmost <code>.cta</code> lets
                  the engine reject unrelated elements in <code>O(1)</code>!
                </li>
              </ol>
              <Callout kind="invariant" title="Rightmost Selector Performance Rule">
                A deep selector ending in universal <code>.card *</code> lands in the universal bucket and is tested on
                every element inside <code>.card</code>. Prefer concise single-class or scoped selectors (
                <code>@scope</code>) so hash buckets stay tiny.
              </Callout>
            </>
          ),
          terms: ['Right-to-Left Selector Matching'],
        },
      ],
    },
  ],
};
