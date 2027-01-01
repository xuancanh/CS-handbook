import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  SequenceDiagram,
} from '@/primitives';
import { CoreWebVitalsLab } from './labs/CoreWebVitalsLab';

function CwvTriadSvg() {
  const vitals = [
    {
      name: 'LCP',
      full: 'Largest Contentful Paint',
      aspect: 'Loading Performance',
      good: '≤ 2.5 s',
      poor: '> 4.0 s',
      noteLine1: 'Time until largest visible hero',
      noteLine2: 'image or text block paints',
      tone: 'accent' as const,
    },
    {
      name: 'INP',
      full: 'Interaction to Next Paint',
      aspect: 'Interactivity (replaced FID)',
      good: '≤ 200 ms',
      poor: '> 500 ms',
      noteLine1: 'Worst-case tap/click/key latency',
      noteLine2: 'measured through Next Paint',
      tone: 'purple' as const,
    },
    {
      name: 'CLS',
      full: 'Cumulative Layout Shift',
      aspect: 'Visual Stability',
      good: '≤ 0.10',
      poor: '> 0.25',
      noteLine1: 'Max 5 s session-window sum of',
      noteLine2: 'unexpected layout jumps',
      tone: 'ok' as const,
    },
  ];

  const palette = {
    accent: { fill: 'var(--accent-soft)', stroke: 'var(--accent)', text: 'var(--accent)' },
    purple: { fill: 'var(--purple-soft)', stroke: 'var(--purple)', text: 'var(--purple)' },
    ok: { fill: 'var(--ok-soft)', stroke: 'var(--ok)', text: 'var(--ok)' },
  };

  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Core Web Vitals triad: LCP (Largest Contentful Paint) good <= 2.5s, INP (Interaction to Next Paint) good <= 200ms, CLS (Cumulative Layout Shift) good <= 0.10 evaluated at the 75th percentile (p75)"
    >
      <rect x="12" y="10" width="796" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="33" fontSize="11.8" fontWeight="700" fill="var(--text)">
        Core Web Vitals (CWV) — Field Evaluation at the 75th Percentile (p75) Across Mobile &amp; Desktop
      </text>

      {vitals.map((v, idx) => {
        const x = 28 + idx * 258;
        const p = palette[v.tone];
        return (
          <g key={v.name} transform={`translate(${x}, 48)`}>
            <rect x="0" y="0" width="244" height="130" rx="8" fill={p.fill} stroke={p.stroke} strokeWidth="1.6" />
            <text x="14" y="23" fontSize="13.5" fontWeight="700" fontFamily="var(--font-mono)" fill={p.text}>
              {v.name}
            </text>
            <text x="230" y="22" textAnchor="end" fontSize="9.2" fontWeight="650" fill="var(--text-muted)">
              {v.aspect}
            </text>
            <text x="14" y="40" fontSize="10" fontWeight="600" fill="var(--text)">
              {v.full}
            </text>

            {/* Threshold bar */}
            <rect x="14" y="52" width="70" height="22" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
            <text x="49" y="67" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
              {v.good}
            </text>

            <rect x="88" y="52" width="68" height="22" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
            <text x="122" y="67" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
              Needs Imp
            </text>

            <rect x="160" y="52" width="70" height="22" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
            <text x="195" y="67" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
              {v.poor}
            </text>

            <text x="14" y="96" fontSize="9.2" fill="var(--text-secondary)">
              {v.noteLine1}
            </text>
            <text x="14" y="111" fontSize="9.2" fill="var(--text-secondary)">
              {v.noteLine2}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function LcpSubpartsSvg() {
  const parts = [
    { name: '1. TTFB', share: '~40%', w: 196, desc: 'DNS+TCP+TLS+Server', tone: 'accent' as const },
    { name: '2. Load Delay', share: '~10%', w: 164, desc: 'TTFB → img fetch start', tone: 'warn' as const },
    { name: '3. Load Duration', share: '~40%', w: 212, desc: 'Image bytes download', tone: 'teal' as const },
    { name: '4. Render Delay', share: '~10%', w: 162, desc: 'Img ready → Paint', tone: 'danger' as const },
  ];

  const palette = {
    accent: { fill: 'var(--accent-soft)', stroke: 'var(--accent)', text: 'var(--accent)' },
    warn: { fill: 'var(--warn-soft)', stroke: 'var(--warn)', text: 'var(--warn)' },
    teal: { fill: 'var(--teal-soft)', stroke: 'var(--teal)', text: 'var(--teal)' },
    danger: { fill: 'var(--danger-soft)', stroke: 'var(--danger)', text: 'var(--danger)' },
  };

  let curX = 28;
  return (
    <svg
      viewBox="0 0 820 144"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Breakdown of Largest Contentful Paint into 4 sequential sub-parts: TTFB, Resource Load Delay, Resource Load Duration, and Element Render Delay"
    >
      <rect x="12" y="10" width="796" height="124" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        LCP (Largest Contentful Paint) Waterfall Decomposition: 4 Additive Sub-Parts (Target Sum ≤ 2.5 s)
      </text>

      {parts.map((pt) => {
        const x = curX;
        curX += pt.w + 10;
        const p = palette[pt.tone];
        return (
          <g key={pt.name}>
            <rect x={x} y="46" width={pt.w} height="52" rx="7" fill={p.fill} stroke={p.stroke} strokeWidth="1.6" />
            <text x={x + pt.w / 2} y="65" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill={p.text}>
              {pt.name} ({pt.share})
            </text>
            <text x={x + pt.w / 2} y="84" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
              {pt.desc}
            </text>
          </g>
        );
      })}

      <text x="410" y="120" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        t = 0 (navigationStart) ─────────────────────────────────────────────────────────────────────→ LCP Painted
      </text>
    </svg>
  );
}

function InpLifecycleSvg() {
  return (
    <svg
      viewBox="0 0 820 144"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Interaction to Next Paint 3-phase lifecycle: Input Delay, Processing Duration, and Presentation Delay, showing why legacy First Input Delay only captured Input Delay"
    >
      <rect x="12" y="10" width="796" height="124" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        INP (Interaction to Next Paint) = Input Delay + Processing Time + Presentation Delay (Legacy FID Measured Only Phase 1)
      </text>

      {/* Phase 1 */}
      <rect x="28" y="48" width="236" height="52" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="146" y="67" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        1. Input Delay (Legacy FID)
      </text>
      <text x="146" y="85" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Tap queued behind active Long Task
      </text>

      {/* Phase 2 */}
      <rect x="276" y="48" width="256" height="52" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="404" y="67" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        2. Processing Duration
      </text>
      <text x="404" y="85" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        pointerdown / keyup / click JS handlers
      </text>

      {/* Phase 3 */}
      <rect x="544" y="48" width="246" height="52" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="667" y="67" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        3. Presentation Delay
      </text>
      <text x="667" y="85" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        rAF → Style → Layout → Paint → GPU Frame
      </text>

      <text x="410" y="120" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        User tap (startTime) ──────────────────────────→ processingStart ──────────────────────────→ processingEnd ───→ Next Paint!
      </text>
    </svg>
  );
}

export const coreWebVitalsAndInstrumentationTopic: Topic = {
  id: 'core-web-vitals-and-instrumentation',
  number: '4.2',
  title: 'Core Web Vitals (LCP, INP, CLS) & Telemetry',
  summary:
    'Master the three Core Web Vitals—LCP (Largest Contentful Paint), INP (Interaction to Next Paint), and CLS (Cumulative Layout Shift)—instrument them with PerformanceObserver (buffered: true), attribute stalls with Long Animation Frames (LoAF), dispatch reliable RUM beacons without breaking bfcache, and test scenarios in the CoreWebVitalsLab.',
  status: 'ready',
  sections: [
    {
      id: 'core-web-vitals-definitions',
      number: '4.2.1',
      title: 'Core Web Vitals: LCP, INP & CLS Thresholds and Mechanics',
      depth: 'mechanism',
      summary:
        'Connect rendering and Event Loop mechanics to the three user-centric Core Web Vitals evaluated at the 75th percentile (p75) in field telemetry.',
      prerequisites: ['Section 4.1.1 (Event Loop)', 'Section 4.1.2 (VSync Budgets & Long Tasks)'],
      terms: [
        'Core Web Vitals (CWV)',
        'Largest Contentful Paint (LCP)',
        'Interaction to Next Paint (INP)',
        'Cumulative Layout Shift (CLS)',
        'Session Window (CLS)',
      ],
      slides: [
        {
          id: 'cwv-triad-thresholds',
          title: 'The Three Core Web Vitals: LCP, INP & CLS (p75 Targets)',
          subtitle:
            'How Google’s CrUX (Chrome User Experience Report) evaluates Loading, Interactivity, and Visual Stability at the 75th percentile (p75)',
          tag: 'Mechanism · CWV Triad',
          fragments: 3,
          takeaway:
            'A page passes Core Web Vitals (CWV) when its 75th percentile (p75) hits LCP ≤ 2.5 s, INP ≤ 200 ms (replacing FID — First Input Delay — in March 2024), and CLS ≤ 0.10.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CwvTriadSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. LCP — Largest Contentful Paint
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Measures when the largest viewport image, <code>&lt;video&gt;</code> poster, or text block paints.
                      Replaces naive <code>DOMContentLoaded</code> (HTML parsed) and <code>load</code> (all subresources
                      fetched) events that miss visual readiness.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. INP — Interaction to Next Paint
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Replaced <strong>FID (First Input Delay)</strong> in March 2024. Observes <em>all</em> taps,
                      clicks, and keys across the session, reporting the worst—or <strong>p98</strong> (98th percentile,
                      dropping 1 outlier per 50 interactions)—frame latency. Lab runs use{' '}
                      <strong>TBT (Total Blocking Time)</strong> (sum of task durations &gt; 50 ms) as an INP proxy.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. CLS — Cumulative Layout Shift
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Quantifies unexpected viewport jumps (e.g., ads or unsized images pushing buttons away mid-tap)
                      across the entire page lifetime, measured in field{' '}
                      <strong>Real User Monitoring (RUM)</strong> at <strong>p75</strong> (75th percentile—3 of 4
                      visits).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the three SVG threshold cards above and the three Fragment panels below them:
              </p>
              <ol>
                <li>
                  <strong>Reading the SVG Cards (Green / Amber / Red Bars):</strong> Every metric has a{' '}
                  <em>Good</em> bar (left, green), a <em>Needs Improvement</em> middle band (amber), and a{' '}
                  <em>Poor</em> bar (right, red). Google evaluates <strong>p75</strong> (the 75th percentile across real
                  mobile and desktop visits) because averages mask slow devices while p99 is noisy.
                </li>
                <li>
                  <strong>Panel 1 (LCP vs. Legacy Load Events):</strong> <code>DOMContentLoaded</code> fires as soon as
                  HTML finishes parsing, and <code>load</code> waits for every footer pixel—neither tells you when the
                  hero content actually became visible.
                </li>
                <li>
                  <strong>Panels 2 &amp; 3 (INP, TBT, p98 &amp; Field RUM):</strong> Because synthetic lab tools like
                  Lighthouse only run a single cold page load without real user clicks, they substitute{' '}
                  <strong>TBT (Total Blocking Time)</strong> for INP. True full-session <code>INP</code> (using{' '}
                  <strong>p98</strong> on 50+ interaction sessions) and post-load <code>CLS</code> can only be captured
                  via <strong>RUM (Real User Monitoring)</strong> from real browsers.
                </li>
              </ol>
              <Callout kind="invariant" title="Field Data (CrUX / RUM) vs. Lab Data (Lighthouse)">
                A clean Lighthouse 100 score in the lab does not guarantee passing CWV in the field: slow 3G/4G networks,
                cached third-party scripts, and long SPA interactions only surface in CrUX and RUM telemetry.
              </Callout>
            </>
          ),
          terms: [
            'Core Web Vitals (CWV)',
            'Largest Contentful Paint (LCP)',
            'Interaction to Next Paint (INP)',
            'Cumulative Layout Shift (CLS)',
          ],
          references: [
            {
              label: 'Web Vitals: Essential Metrics for a Healthy Site',
              authors: 'Walton, P., Pollard, B., & Chrome Web Vitals Team',
              venue: 'web.dev/articles/vitals',
              year: 2024,
            },
          ],
        },
        {
          id: 'lcp-subparts-and-optimization',
          title: 'Decomposing LCP (Largest Contentful Paint) Into 4 Sub-Parts',
          subtitle:
            'Diagnosing TTFB (Time to First Byte), CDN/TLS/HTTP latency, Resource Load Delay, Download Duration, and Render Delay',
          tag: 'Mechanism · LCP Waterfall',
          fragments: 2,
          takeaway:
            'Every millisecond of LCP equals TTFB + Resource Load Delay + Resource Load Duration + Element Render Delay; optimizing the wrong sub-part wastes effort.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <LcpSubpartsSvg />
              <Derivation
                title="Exact LCP Sub-Part Identity & Target Budget Allocation (2,500 ms Budget)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Additive Sub-Part Decomposition',
                    tex: '\\text{LCP} = \\underbrace{\\text{TTFB}}_{\\sim 40\\%} + \\underbrace{\\text{Resource Load Delay}}_{\\sim 10\\%} + \\underbrace{\\text{Resource Load Duration}}_{\\sim 40\\%} + \\underbrace{\\text{Element Render Delay}}_{\\sim 10\\%}',
                    note: 'TTFB covers Domain Name System (DNS) lookup, Transmission Control Protocol (TCP) handshake, Transport Layer Security (TLS) negotiation, and HTTP server/CDN (Content Delivery Network) response time; text-only LCP has zero Load Delay/Duration.',
                  },
                  {
                    label: 'Eliminating Resource Load Delay (Discoverability)',
                    tex: '\\text{Load Delay} = t_{\\text{img startTime}} - \\text{TTFB} \\;\\xrightarrow{\\text{HTML } <img> \\text{ + fetchpriority="high"}}\\; \\approx 0\\text{ ms}',
                    note: 'If the hero image is hidden in CSS background-image or injected after JS hydration, Load Delay balloons! Put it directly in HTML with fetchpriority="high" and NEVER loading="lazy".',
                  },
                  {
                    label: 'Eliminating Element Render Delay (Main-Thread Blocking)',
                    tex: '\\text{Render Delay} = t_{\\text{LCP}} - t_{\\text{img responseEnd}} \\;\\xrightarrow{\\text{non-blocking CSS/JS}}\\;',
                    note: 'Even an already-downloaded image cannot paint if render-blocking stylesheets or a synchronous JS Long Task blocks the main thread!',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      1. Two Classic Load-Delay Traps
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      (a) Putting <code>loading="lazy"</code> on the above-the-fold hero image delays fetch until Layout
                      completes. (b) Client-rendered <strong>Single-Page Applications (SPAs)</strong> wait for JS bundle
                      download + execution before requesting the LCP image—use <strong>SSR (Server-Side Rendering)</strong>{' '}
                      or <code>&lt;link rel="preload"&gt;</code>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Cutting TTFB &amp; Load Duration
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Serve cacheable HTML at edge CDNs (or stream SSR shells + <code>103 Early Hints</code>—an HTTP
                      pre-response letting browsers preload assets while HTML builds), and compress hero images with
                      modern codecs (<strong>AVIF</strong> / <strong>WebP</strong>) plus responsive{' '}
                      <code>srcset</code> (width-matched image candidate URLs).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the 4-stage SVG waterfall, the 3 <code>Derivation</code> formulas, and the 2 optimization
                panels:
              </p>
              <ul>
                <li>
                  <strong>1. TTFB (<code>navEntry.responseStart</code>):</strong> Sum of DNS lookup, TCP + TLS
                  handshakes, and server/CDN generation from <code>navigationStart = 0</code>. Edge caching and{' '}
                  <code>103 Early Hints</code> cut idle wait here.
                </li>
                <li>
                  <strong>2. Resource Load Delay (<code>lcpResourceEntry.startTime - navEntry.responseStart</code>):</strong>{' '}
                  Time lost before the browser even discovers the hero image URL. Never lazy-load the hero image or hide
                  it behind SPA JavaScript rendering; put <code>&lt;img fetchpriority="high"&gt;</code> in HTML.
                </li>
                <li>
                  <strong>3. Resource Load Duration (<code>lcpResourceEntry.responseEnd - lcpResourceEntry.startTime</code>):</strong>{' '}
                  Actual network transfer time, minimized using AVIF/WebP compression and responsive <code>srcset</code>{' '}
                  sizing.
                </li>
                <li>
                  <strong>4. Element Render Delay (<code>lcpEntry.startTime - lcpResourceEntry.responseEnd</code>):</strong>{' '}
                  Time the downloaded image sits in memory waiting for render-blocking CSS or a main-thread JS Long Task
                  to finish.
                </li>
              </ul>
            </>
          ),
          terms: ['Largest Contentful Paint (LCP)'],
          references: [
            {
              label: 'Optimize Largest Contentful Paint (LCP Sub-Parts)',
              authors: 'Walton, P. & Pollard, B.',
              venue: 'web.dev/articles/optimize-lcp',
              year: 2024,
            },
            {
              label: 'Largest Contentful Paint W3C Specification',
              authors: 'Doychinov, Y. & Weiss, Y.',
              venue: 'W3C Web Performance Working Group',
              year: 2024,
            },
          ],
        },
        {
          id: 'inp-lifecycle-and-cls-formula',
          title: 'INP (Interaction to Next Paint) & CLS (Cumulative Layout Shift)',
          subtitle:
            'Why INP captures Input Delay + Processing + Presentation, and how CLS weights Impact × Distance across Session Windows',
          tag: 'Mechanism · INP & CLS Math',
          fragments: 2,
          takeaway:
            'INP sums Input Delay, Handler Processing, and Presentation Delay up to Next Paint (unlike FID); CLS multiplies Impact Fraction × Distance Fraction inside max-5s / 1s-gap Session Windows, ignoring shifts within 500 ms of user input.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <InpLifecycleSvg />
              <Derivation
                title="CLS (Cumulative Layout Shift) Per-Frame Score & Session Windowing"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Per-Animation-Frame Layout Shift Score',
                    tex: '\\text{ShiftScore} = \\text{Impact Fraction} \\times \\text{Distance Fraction}',
                    note: 'Impact Fraction = union of old + new bounding rects of unstable elements / viewport area. Distance Fraction = max horizontal or vertical move / max(viewport W, H).',
                  },
                  {
                    label: 'Filtering Intentional User-Initiated Shifts',
                    tex: '\\text{if } (\\text{entry.hadRecentInput} == \\text{true}) \\implies \\text{ignore shift (0 penalty)}',
                    note: 'Shifts occurring within 500 ms after a discrete user tap, click, or keypress (e.g., expanding an accordion) set hadRecentInput = true and do not penalize CLS.',
                  },
                  {
                    label: 'Session Window Aggregation (Max 5 s Span, ≤ 1 s Gap)',
                    tex: '\\text{CLS} = \\max_{w \\in \\text{Windows}} \\sum_{e \\in w} \\text{ShiftScore}(e)',
                    note: 'Consecutive unexpected shifts within 1 s merge into one window (capped at 5 s total); CLS reports the single worst burst window so long-lived Single-Page Applications (SPAs) are not unfairly penalized.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      1. Why INP Exposed Hidden Lag That FID Missed
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Legacy <strong>FID</strong> only measured Phase 1 (Input Delay) on the <em>very first</em> input.
                      A heavy React state update taking <code>180 ms</code> in <code>onClick</code> plus{' '}
                      <code>80 ms</code> of forced Layout produced <code>FID = 5 ms</code> (Good!) yet{' '}
                      <code>INP = 265 ms</code> (Needs Improvement!).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Preventing Layout Shifts Architecturally
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Reserve space via HTML <code>width</code>/<code>height</code> + CSS <code>aspect-ratio</code> on
                      images/ads, animate exclusively with compositor-only <code>transform</code> / <code>opacity</code>{' '}
                      (never <code>top</code>/<code>height</code>), and match fallback font glyph widths to the webfont
                      using the CSS <code>size-adjust</code> descriptor.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace both metrics across the top SVG timeline, the 3-step CLS <code>Derivation</code>, and the two
                panels below:
              </p>
              <ol>
                <li>
                  <strong>INP Lifecycle SVG (3 Phases):</strong> When a user taps (<code>startTime</code>), Phase 1
                  (<strong>Input Delay</strong>) waits for any active main-thread Long Task; Phase 2 (
                  <strong>Processing Duration</strong>, <code>processingStart</code> to <code>processingEnd</code>) runs
                  JS event callbacks; Phase 3 (<strong>Presentation Delay</strong>) runs <code>rAF</code>, Style,
                  Layout, Paint, and the GPU commit until the user actually sees the <strong>Next Paint</strong>. On
                  high-interaction sessions (&ge; 50 interactions), Chrome reports ~<code>p98</code> (dropping 1 outlier
                  per 50 interactions).
                </li>
                <li>
                  <strong>CLS Derivation (Steps 1–3):</strong> Each unstable frame computes{' '}
                  <code>Impact Fraction &times; Distance Fraction</code>, ignores shifts with{' '}
                  <code>hadRecentInput === true</code> (within <code>500 ms</code> of a discrete tap/click/key—note
                  scrolling or dragging does <em>not</em> grant this grace window), and sums shifts inside windows with{' '}
                  <code>&le; 1 s</code> gaps up to <code>5 s</code> long so long-lived <strong>SPAs</strong> are
                  judged by their worst burst.
                </li>
                <li>
                  <strong>Panels 1 &amp; 2:</strong> Panel 1 shows why <code>FID = 5 ms</code> hid <code>260 ms</code>{' '}
                  of handler + layout jank; Panel 2 shows how reserving aspect ratios, using compositor animations, and
                  matching fallback fonts with CSS <code>size-adjust</code> prevent shifts altogether.
                </li>
              </ol>
            </>
          ),
          terms: ['Interaction to Next Paint (INP)', 'Cumulative Layout Shift (CLS)', 'Session Window (CLS)'],
          references: [
            {
              label: 'Event Timing API Specification',
              authors: 'Panicker, S. & Nicolás Peña Moreno',
              venue: 'W3C Web Performance Working Group',
              year: 2024,
            },
            {
              label: 'Layout Instability API Specification',
              authors: 'Skobes, S. & W3C Web Performance WG',
              venue: 'W3C Web Performance Working Group',
              year: 2024,
            },
          ],
        },
        {
          id: 'check-cwv-diagnosis',
          title: 'Diagnostic Check: LCP Sub-Parts & INP vs. FID',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.2.1',
          fragments: 0,
          takeaway:
            'When TTFB and image download finish early yet LCP stays > 3 s, Element Render Delay (main-thread JS/CSS blocking) is the bottleneck.',
          visual: (
            <CheckQuestion
              scenario="A hero <img> uses fetchpriority='high' in server HTML. Telemetry shows TTFB = 220 ms, Resource Load Delay = 15 ms, and the image finishes downloading at t = 650 ms. Yet LCP fires at t = 3,400 ms."
              prompt="Which LCP sub-part explains the 2,750 ms gap—and what typically causes it?"
              options={[
                {
                  id: 'a',
                  label: 'Element Render Delay — a render-blocking script or huge JS hydration Long Task blocked paint',
                  detail: 'The image bytes arrived at 650 ms, but the main thread could not paint until t = 3,400 ms.',
                },
                {
                  id: 'b',
                  label: 'Resource Load Delay — the browser waited 2,750 ms before discovering the <img> tag',
                  detail: 'Adding <link rel="preload"> will shift the download earlier.',
                },
                {
                  id: 'c',
                  label: 'TTFB — TLS handshake and origin server rendering took 2,750 ms',
                  detail: 'Moving static HTML to a CDN edge cache will eliminate the delay.',
                },
                {
                  id: 'd',
                  label: 'CLS Session Window — layout shifts delayed the final LCP candidate until 3,400 ms',
                  detail: 'Setting width and height attributes reduces Element Render Delay.',
                },
              ]}
              correctId="a"
              explanation="TTFB (220 ms), Load Delay (15 ms), and Load Duration (650 - 235 = 415 ms) already completed by t = 650 ms! The remaining 3,400 - 650 = 2,750 ms is Element Render Delay—meaning the main thread was blocked by render-blocking CSS/synchronous <script> or a multi-second JS Long Task before the browser could run Layout & Paint for the hero image."
            />
          ),
          notes: (
            <>
              <p>
                Notice why preloading or CDN caching (Options B &amp; C) would have almost zero effect here: the bytes
                were already sitting in memory by <code>650 ms</code>! Always decompose LCP into its 4 sub-parts before
                choosing an optimization.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'performance-observer-rum-sota',
      number: '4.2.2',
      title: 'PerformanceObserver, RUM Beacons, LoAF & Interactive Lab',
      depth: 'internals',
      summary:
        'Instrument Core Web Vitals via PerformanceObserver (buffered: true), pinpoint slow INP scripts using Long Animation Frames (LoAF), dispatch RUM beacons safely on visibilitychange without breaking bfcache, and test scenarios in CoreWebVitalsLab.',
      prerequisites: ['Section 4.2.1 (LCP, INP & CLS Mechanics)'],
      terms: [
        'PerformanceObserver',
        'Real User Monitoring (RUM)',
        'Long Animation Frames (LoAF)',
        'bfcache (Back/Forward Cache)',
        'navigator.sendBeacon()',
      ],
      slides: [
        {
          id: 'performance-observer-architecture',
          title: 'Browser Telemetry Architecture: PerformanceObserver & buffered: true',
          subtitle:
            'How Real User Monitoring (RUM) subscribers read Blink’s Performance Timeline without polling or missing pre-script entries',
          tag: 'Internals · PerformanceObserver',
          fragments: 2,
          takeaway:
            'Passing buffered: true to PerformanceObserver replays entries emitted before your JS loaded; LCP emits updating candidates until first input/hide, while INP and CLS aggregate across the full page lifecycle.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <SequenceDiagram
                title="PerformanceObserver Subscription → Finalization → RUM Beacon Pipeline"
                actors={[
                  { id: 'blink', label: 'Blink Engine', sublabel: 'Chromium DOM/Render Ring Buffer' },
                  { id: 'obs', label: 'PerformanceObserver', sublabel: 'RUM SDK in Page' },
                  { id: 'beacon', label: 'RUM Endpoint', sublabel: 'navigator.sendBeacon' },
                ]}
                steps={[
                  {
                    from: 'blink',
                    to: 'blink',
                    label: 'Buffer early paint & layout-shift entries',
                    detail:
                      'Before analytics JS executes, the Blink Engine (Chromium’s rendering and DOM engine) records largest-contentful-paint candidates and early layout-shift entries in its internal fixed-capacity Ring Buffer (circular timeline memory).',
                  },
                  {
                    from: 'obs',
                    to: 'blink',
                    label: "observe({ type: 'largest-contentful-paint', buffered: true })",
                    cost: 'Zero missed entries',
                    detail:
                      'Setting buffered: true flushes historical Ring Buffer entries immediately upon registration and streams future candidates asynchronously via microtask/idle batches.',
                  },
                  {
                    from: 'blink',
                    to: 'obs',
                    label: 'Emit updating LCP, Event Timing (INP) & LayoutShift entries',
                    kind: 'return',
                    detail:
                      'LCP stops updating once the user taps/scrolls or page hides. Event Timing reports duration (8 ms granularity); LayoutShift includes hadRecentInput.',
                  },
                  {
                    from: 'obs',
                    to: 'beacon',
                    label: "on visibilitychange ('hidden') → navigator.sendBeacon()",
                    cost: 'Non-blocking HTTP POST',
                    detail:
                      'When the tab hides or navigates away, sendBeacon() queues a background HTTP POST (Hypertext Transfer Protocol POST request) without delaying navigation or destroying bfcache!',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Why LCP Emits Multiple Candidates
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      First a heading text block paints (<code>LCP candidate #1</code>), then a larger hero{' '}
                      <code>&lt;img&gt;</code> decodes (<code>LCP candidate #2</code>). Your RUM accumulator keeps the{' '}
                      <em>latest</em> candidate—unless the user interacted first, which freezes LCP!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. durationThreshold &amp; Soft Navigations
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      For <code>event</code> entries (INP), set <code>durationThreshold: 16</code> (default is{' '}
                      <code>104 ms</code>) so fast interactions are also visible. Note: standard CWV measures hard
                      navigations; Soft Navigation heuristics for client-side SPA routes remain experimental.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the 4-step <code>SequenceDiagram</code> and the two panels below it:
              </p>
              <ol>
                <li>
                  <strong>Steps 1–2 (Blink Ring Buffer &amp; <code>buffered: true</code>):</strong> Because third-party
                  or async RUM scripts often load after the hero image already painted, the <strong>Blink Engine</strong>{' '}
                  (Chromium’s C++ DOM and rendering engine) saves early entries in a fixed-capacity{' '}
                  <strong>Ring Buffer</strong> (circular memory queue). Calling <code>observe(..., &#123; buffered: true &#125;)</code>{' '}
                  replays those pre-script entries immediately without polling{' '}
                  <code>performance.getEntriesByType()</code> on a timer.
                </li>
                <li>
                  <strong>Step 3 + Panels 1 &amp; 2 (Streaming Updates &amp; Thresholds):</strong> Blink pushes new LCP
                  candidates whenever a larger element renders—until the first user tap freezes LCP. Meanwhile,{' '}
                  <code>durationThreshold: 16</code> lets <code>event</code> observers inspect fast 16 ms frames instead
                  of only <code>&gt; 104 ms</code> events.
                </li>
                <li>
                  <strong>Step 4 (Background Flush):</strong> On <code>visibilitychange</code> to{' '}
                  <code>'hidden'</code>, <code>navigator.sendBeacon()</code> dispatches a non-blocking{' '}
                  <strong>HTTP POST</strong> in the background so navigation never stalls.
                </li>
              </ol>
            </>
          ),
          terms: ['PerformanceObserver', 'Real User Monitoring (RUM)', 'navigator.sendBeacon()'],
          references: [
            {
              label: 'Performance Timeline Level 2 (PerformanceObserver & buffered)',
              authors: 'Grigorik, I. & W3C Web Performance WG',
              venue: 'W3C Recommendation',
              year: 2024,
            },
            {
              label: 'web-vitals JavaScript Library (Reference CWV Implementation)',
              authors: 'Walton, P. & Pollard, B.',
              venue: 'github.com/GoogleChrome/web-vitals',
              year: 2024,
            },
          ],
        },
        {
          id: 'rum-beacon-and-loaf-internals',
          title: 'Production RUM: LoAF Attribution & bfcache-Safe Beacons',
          subtitle:
            'Why Long Animation Frames (LoAF) replace opaque Long Tasks—and why unload listeners destroy Back/Forward Cache (bfcache)',
          tag: 'Internals · LoAF & bfcache',
          fragments: 2,
          takeaway:
            'Long Animation Frames (LoAF) attribute > 50 ms frame stalls to exact script URLs, functions, and Style/Layout costs, while visibilitychange + sendBeacon() preserve instant bfcache restores.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    1. LoAF (Long Animation Frames) Script Attribution
                  </div>
                  <pre style={{ margin: '0 0 0.5rem', padding: '0.5rem', background: 'var(--bg-code)', borderRadius: 6, fontSize: '0.73rem', overflowX: 'auto' }}>
                    <code>{`new PerformanceObserver((list) => {
  for (const loaf of list.getEntries()) {
    // Frame > 50ms: exposes exact culprit scripts!
    for (const s of loaf.scripts) {
      if (s.duration > 20) {
        report({ url: s.sourceURL, fn: s.sourceFunctionName,
                 invoker: s.invokerType, ms: s.duration });
      }
    }
  }
}).observe({ type: 'long-animation-frame', buffered: true });`}</code>
                  </pre>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    Legacy <code>longtask</code> only gave <code>duration</code> + vague <code>containerId</code>.{' '}
                    <strong>LoAF</strong> measures the entire rendering frame (JS + rAF + Style + Layout) and pinpoints{' '}
                    <code>sourceURL</code>, <code>sourceCharPosition</code>, and <code>forcedStyleAndLayoutDuration</code>!
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    2. Reliable Beacon Flush Without Killing bfcache
                  </div>
                  <pre style={{ margin: '0 0 0.5rem', padding: '0.5rem', background: 'var(--bg-code)', borderRadius: 6, fontSize: '0.73rem', overflowX: 'auto' }}>
                    <code>{`const flushRum = () => {
  if (document.visibilityState === 'hidden') {
    navigator.sendBeacon('/rum', JSON.stringify(metrics));
  }
};
document.addEventListener('visibilitychange', flushRum);
// NEVER attach 'unload' — it disqualifies bfcache!`}</code>
                  </pre>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    Listening to legacy <code>unload</code> disables <strong>bfcache (Back/Forward Cache)</strong>—turning
                    instant <code>0 ms</code> back-button restores into cold reloads—and often fails to fire on mobile
                    tab switches. Use <code>visibilitychange</code> (<code>hidden</code>) + <code>pagehide</code> (
                    <code>persisted</code>-aware) with <code>sendBeacon()</code> or{' '}
                    <code>fetch(..., &#123; keepalive: true &#125;)</code> (a Fetch flag letting the request finish
                    after unload), keeping payloads under the <strong>64 KiB</strong> (kibibyte = 1,024 bytes) cap!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through both production instrumentation panels side by side:
              </p>
              <ol>
                <li>
                  <strong>Left Panel (LoAF Code &amp; Script Attribution):</strong> The <code>PerformanceObserver</code>{' '}
                  iterates each <code>long-animation-frame</code> entry (&gt; 50 ms) and inspects its{' '}
                  <code>loaf.scripts</code> array. Filtering for <code>s.duration &gt; 20</code> surfaces the exact{' '}
                  <code>sourceURL</code>, function name, <code>invokerType</code>, and{' '}
                  <code>forcedStyleAndLayoutDuration</code>. Correlating overlapping LoAF intervals (
                  <code>loaf.startTime &lt;= event.processingEnd</code> and{' '}
                  <code>loaf.startTime + loaf.duration &gt;= event.startTime</code>) with slow <code>INP</code> entries
                  explains <em>why</em> p75 INP regressed after a deploy.
                </li>
                <li>
                  <strong>Right Panel (bfcache-Safe Beacons):</strong> Listening to <code>visibilitychange</code> when{' '}
                  <code>document.visibilityState === 'hidden'</code> sends metrics reliably on mobile tab switches and
                  keeps <strong>bfcache</strong> intact (whereas <code>unload</code> disqualifies bfcache). Both{' '}
                  <code>navigator.sendBeacon()</code> and <code>fetch(..., &#123; keepalive: true &#125;)</code> allow
                  the HTTP request to outlive the closing tab.
                </li>
              </ol>
              <Callout kind="pitfall" title="SendBeacon Payload Cap (64 KiB) & Page Lifecycle">
                <code>navigator.sendBeacon()</code> and <code>keepalive: true</code> share a strict ~64 KiB (1 KiB =
                1,024 bytes) per-page in-flight quota and silently return <code>false</code> / fail if exceeded. Keep RUM
                beacons compact (&lt; 4 KiB JSON) and flush per <code>visibilitychange</code> transition rather than
                buffering giant trace arrays.
              </Callout>
            </>
          ),
          terms: ['Long Animation Frames (LoAF)', 'bfcache (Back/Forward Cache)', 'navigator.sendBeacon()'],
          references: [
            {
              label: 'Long Animation Frames API (LoAF)',
              authors: 'Abou-Zahra, S., Weiss, Y., & Arieli, N.',
              venue: 'W3C Web Performance Working Group / web.dev',
              year: 2024,
            },
            {
              label: 'Back/forward cache (bfcache) & Page Lifecycle API',
              authors: 'Walton, P. & Chrome Aurora Team',
              venue: 'web.dev/articles/bfcache',
              year: 2024,
            },
          ],
        },
        {
          id: 'core-web-vitals-lab',
          title: 'Interactive Lab: Event Loop, Frame Budgets & Core Web Vitals',
          subtitle:
            'Predict → Observe → Explain (POE): predict at Step 0, then step through Microtask starvation, INP Long Tasks, 120 Hz scheduler.yield(), and CLS Session Windows',
          tag: 'Interactive Lab · Predict → Observe → Explain (POE)',
          fragments: 0,
          takeaway:
            'Microtasks drain before rAF, Long Tasks inflate INP Input Delay, scheduler.yield() keeps 120 Hz frames responsive, and CLS sums non-input shifts inside 5 s / 1 s Session Windows.',
          visual: <CoreWebVitalsLab />,
          notes: (
            <>
              <p>
                Work through all four scenarios using <strong>Predict → Observe → Explain (POE)</strong>:
              </p>
              <ol>
                <li>
                  <strong>Microtask Flood vs. rAF:</strong> Watch 60 ms of queued microtasks delay <code>rAF</code> past
                  four <code>16.67 ms</code> VSync boundaries.
                </li>
                <li>
                  <strong>Long Task &amp; INP:</strong> Contrast legacy <code>FID = 165 ms</code> against{' '}
                  <code>INP = 202 ms</code> (Needs Improvement) when a 185 ms V8 Hydration (attaching JS listeners/state
                  to server HTML) + GC task blocks a user tap.
                </li>
                <li>
                  <strong>scheduler.yield() (120 Hz):</strong> Observe 6 ms slices yielding inside an{' '}
                  <code>8.33 ms</code> budget so the user tap paints in <code>14.3 ms</code> while Chunk 3 resumes ahead
                  of queued background analytics.
                </li>
                <li>
                  <strong>CLS Session Windowing:</strong> See why two shifts 600 ms apart sum to <code>0.30</code> (Poor)
                  while Shift #3 (<code>0.25</code>) is excluded by <code>hadRecentInput === true</code>.
                </li>
              </ol>
            </>
          ),
          terms: ['Browser Event Loop', 'VSync Frame Budget', 'Interaction to Next Paint (INP)', 'Cumulative Layout Shift (CLS)'],
        },
        {
          id: 'check-rum-loaf-bfcache',
          title: 'Diagnostic Check: PerformanceObserver, LoAF & bfcache Beacons',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.2.2',
          fragments: 0,
          takeaway:
            'Reliable CWV RUM pairs buffered: true observers, LoAF script attribution, and visibilitychange + sendBeacon() without unload listeners.',
          visual: (
            <CheckQuestion
              scenario="A team adds an unload listener calling fetch('/rum') (without keepalive) and registers new PerformanceObserver(cb).observe({ type: 'largest-contentful-paint' }) (without buffered: true) inside an async bundle loaded at t = 900 ms."
              prompt="Which combination of failures will this RUM instrumentation exhibit in production?"
              options={[
                {
                  id: 'a',
                  label: 'LoAF entries stop emitting and CLS counts hadRecentInput shifts twice',
                  detail: 'Omitting buffered: true causes CLS to disable input-exclusion filtering.',
                },
                {
                  id: 'b',
                  label: 'The fetch call blocks VSync at 120 Hz and forces V8 TurboFan deoptimization',
                  detail: 'unload handlers convert async fetch requests into synchronous blocking XHR.',
                },
                {
                  id: 'c',
                  label: 'Early LCP entries before 900 ms are missed, unload breaks bfcache, and non-keepalive fetch drops on navigation',
                  detail: 'Needs buffered: true, visibilitychange/pagehide, and sendBeacon() (or keepalive: true).',
                },
                {
                  id: 'd',
                  label: 'PerformanceObserver throws a SyntaxError because LCP requires durationThreshold: 16',
                  detail: 'largest-contentful-paint observers cannot start without an explicit threshold.',
                },
              ]}
              correctId="c"
              explanation="Three classic production RUM bugs occur at once: (1) Without buffered: true, entries emitted before t = 900 ms (often the true hero LCP) are never delivered to the observer; (2) Attaching an unload listener disqualifies the page from Back/Forward Cache (bfcache) and often never fires on mobile tab closes; (3) Plain fetch() is aborted by the browser when the document unloads unless keepalive: true or navigator.sendBeacon() is used."
            />
          ),
          notes: (
            <>
              <p>
                Verify bfcache eligibility in Chrome DevTools → <em>Application → Back/forward cache</em>, and inspect
                <code>LoAF</code> attribution alongside <code>PerformanceObserver</code> entries before shipping RUM
                SDK changes.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
