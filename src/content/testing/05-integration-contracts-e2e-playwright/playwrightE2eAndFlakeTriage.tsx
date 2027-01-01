import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';
import { ContractAndE2eFlakeLab } from './labs/ContractAndE2eFlakeLab';

function SleepVsHydrationSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Timeline comparing fixed sleep(500) racing Server-Side Rendering hydration and a toast overlay versus Playwright Actionability auto-waiting until t=745ms"
    >
      <rect x="10" y="10" width="800" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Browser Timeline Under Continuous Integration (CI) Central Processing Unit (CPU) Jitter
      </text>

      {/* Axis */}
      <line x1="48" y1="88" x2="776" y2="88" stroke="var(--border-strong)" strokeWidth="2" />

      {/* Events */}
      {[
        { x: 64, t: 't=0ms', lbl: 'SSR HTML', sub: 'DOM visible', tone: 'accent' },
        { x: 280, t: 't=500ms', lbl: 'sleep(500) FIRES', sub: 'Click dropped!', tone: 'danger' },
        { x: 468, t: 't=680ms', lbl: 'JS Hydrated', sub: 'Handlers bound', tone: 'warn' },
        { x: 604, t: 't=740ms', lbl: 'Toast Unmounts', sub: 'Hit-test clear', tone: 'teal' },
        { x: 730, t: 't=745ms', lbl: 'Actionable!', sub: 'Auto-wait clicks', tone: 'ok' },
      ].map((ev) => {
        const col =
          ev.tone === 'danger'
            ? 'var(--danger)'
            : ev.tone === 'warn'
            ? 'var(--warn)'
            : ev.tone === 'teal'
            ? 'var(--teal)'
            : ev.tone === 'ok'
            ? 'var(--ok)'
            : 'var(--accent)';
        const fill =
          ev.tone === 'danger'
            ? 'var(--danger-soft)'
            : ev.tone === 'warn'
            ? 'var(--warn-soft)'
            : ev.tone === 'teal'
            ? 'var(--teal-soft)'
            : ev.tone === 'ok'
            ? 'var(--ok-soft)'
            : 'var(--accent-soft)';
        return (
          <g key={ev.t}>
            <circle cx={ev.x} cy="88" r="5.5" fill={col} />
            <text x={ev.x} y="66" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill={col}>
              {ev.t}
            </text>
            <rect x={ev.x - 56} y="102" width="112" height="44" rx="6" fill={fill} stroke={col} strokeWidth="1.4" />
            <text x={ev.x} y="120" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--text)">
              {ev.lbl}
            </text>
            <text x={ev.x} y="136" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {ev.sub}
            </text>
          </g>
        );
      })}

      <text x="410" y="172" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Local laptop hydrates in ~180ms (sleep(500) hides bug); busy CI runner hydrates in ~680ms -&gt; flaky failure!
      </text>
    </svg>
  );
}

function PlaywrightActionabilitySvg() {
  const checks = [
    { n: '1', name: 'Attached', desc: 'In DOM' },
    { n: '2', name: 'Visible', desc: 'Non-zero box' },
    { n: '3', name: 'Stable', desc: '2 rAF frames' },
    { n: '4', name: 'Receives', desc: 'Hit-test OK' },
    { n: '5', name: 'Enabled', desc: 'Not disabled' },
    { n: '6', name: 'Editable', desc: 'Not readonly' },
  ];

  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Playwright architecture showing out-of-process Chrome DevTools Protocol transport, millisecond isolated BrowserContexts, and the 6-point Actionability check pipeline"
    >
      <defs>
        <marker id="pw-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="10" y="10" width="800" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Playwright Internals: Chrome DevTools Protocol (CDP), BrowserContext &amp; 6-Point Actionability
      </text>

      {/* Top row: Runner -> CDP -> BrowserContexts */}
      <rect x="26" y="46" width="166" height="46" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="109" y="65" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        Out-of-Process Test
      </text>
      <text x="109" y="81" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Python / Node Client
      </text>

      <line x1="192" y1="69" x2="240" y2="69" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#pw-arr)" />
      <text x="216" y="60" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        CDP WebSocket
      </text>

      <rect x="246" y="46" width="248" height="46" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="370" y="65" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Isolated BrowserContext (~5–15 ms)
      </text>
      <text x="370" y="81" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Private Cookies · localStorage · IndexedDB
      </text>

      <rect x="508" y="46" width="286" height="46" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="651" y="65" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--purple)">
        Single Shared Browser Process
      </text>
      <text x="651" y="81" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Zero ~500 ms cold browser launch per test
      </text>

      {/* Bottom row: 6-point actionability pipeline */}
      <text x="26" y="114" fontSize="10" fontWeight="700" fill="var(--text)">
        Actionability Polling Loop (runs inside browser on every locator.click() / fill()):
      </text>

      {checks.map((c, idx) => {
        const x = 26 + idx * 129;
        return (
          <g key={c.name} transform={`translate(${x}, 124)`}>
            <rect x="0" y="0" width="114" height="54" rx="7" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.4" />
            <text x="57" y="19" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
              {c.n}. {c.name}
            </text>
            <text x="57" y="38" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
              {c.desc}
            </text>
            {idx < checks.length - 1 && (
              <line x1="114" y1="27" x2="125" y2="27" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#pw-arr)" />
            )}
          </g>
        );
      })}
    </svg>
  );
}

function HarInterceptionSvg() {
  return (
    <svg
      viewBox="0 0 820 192"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Playwright network routing splitting first-party API requests to an ephemeral Testcontainers backend while intercepting third-party Stripe and analytics traffic via deterministic HAR replay"
    >
      <defs>
        <marker id="har-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="har-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="10" y="10" width="800" height="172" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Hybrid E2E Network Boundary: Ephemeral First-Party API vs. HTTP Archive (HAR) Replay
      </text>

      <rect x="28" y="66" width="154" height="68" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="105" y="92" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        Browser Page
      </text>
      <text x="105" y="110" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Fetch / XHR calls
      </text>

      <line x1="182" y1="100" x2="232" y2="100" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#har-arr)" />

      <rect x="238" y="54" width="212" height="92" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="344" y="76" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Playwright page.route()
      </text>
      <text x="344" y="96" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--ok)">
        /api/v1/** -&gt; route.continue_()
      </text>
      <text x="344" y="114" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--purple)">
        stripe.com/** -&gt; route_from_har()
      </text>
      <text x="344" y="132" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Zero external internet dependency
      </text>

      {/* Split arrows */}
      <line x1="450" y1="78" x2="508" y2="68" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#har-arr-ok)" />
      <line x1="450" y1="122" x2="508" y2="132" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#har-arr)" />

      <rect x="514" y="44" width="276" height="54" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="652" y="65" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Ephemeral First-Party Backend
      </text>
      <text x="652" y="83" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Real DB + Migrations (Testcontainers)
      </text>

      <rect x="514" y="108" width="276" height="54" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="652" y="129" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--purple)">
        HAR Fixture / Fault Injection (503)
      </text>
      <text x="652" y="147" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Deterministic third-party gateway/CDN
      </text>
    </svg>
  );
}

function TraceViewerAnatomySvg() {
  const panes = [
    {
      title: '1. Timeline Filmstrip',
      body: 'Frame-by-frame screenshots at t=0..900ms; highlights exact moment toast overlay appears.',
      tone: 'accent',
    },
    {
      title: '2. Actionability Log',
      body: 'Reports exact wait blocker: "waiting for #pay-btn; <div class=toast> intercepts pointer events".',
      tone: 'warn',
    },
    {
      title: '3. Time-Travel DOM',
      body: 'Interactive Before / Action / After Document Object Model (DOM) snapshots—inspect computed styles.',
      tone: 'ok',
    },
    {
      title: '4. Network & Console',
      body: 'HTTP status waterfall + uncaught exceptions—catches foreign DELETE /cart or 500 API payloads.',
      tone: 'danger',
    },
  ] as const;

  return (
    <svg
      viewBox="0 0 820 176"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Four synchronized forensic panes in Playwright Trace Viewer: Timeline Filmstrip, Actionability Log, Time-Travel DOM, and Network Waterfall"
    >
      <rect x="10" y="10" width="800" height="156" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Playwright Trace Viewer Forensics (trace.zip captured via trace: &apos;on-first-retry&apos;)
      </text>

      {panes.map((p, idx) => {
        const x = 24 + idx * 195;
        const fill =
          p.tone === 'warn'
            ? 'var(--warn-soft)'
            : p.tone === 'ok'
            ? 'var(--ok-soft)'
            : p.tone === 'danger'
            ? 'var(--danger-soft)'
            : 'var(--accent-soft)';
        const stroke =
          p.tone === 'warn'
            ? 'var(--warn)'
            : p.tone === 'ok'
            ? 'var(--ok)'
            : p.tone === 'danger'
            ? 'var(--danger)'
            : 'var(--accent)';
        return (
          <g key={p.title} transform={`translate(${x}, 46)`}>
            <rect x="0" y="0" width="184" height="104" rx="8" fill={fill} stroke={stroke} strokeWidth="1.5" />
            <text x="92" y="22" textAnchor="middle" fontSize="9.8" fontWeight="700" fill={stroke}>
              {p.title}
            </text>
            <foreignObject x="10" y="30" width="164" height="68">
              <div style={{ fontSize: '10px', lineHeight: 1.35, color: 'var(--text-secondary)', fontFamily: 'var(--font-sans)' }}>
                {p.body}
              </div>
            </foreignObject>
          </g>
        );
      })}
    </svg>
  );
}

export const playwrightE2eAndFlakeTriageTopic: Topic = {
  id: 'playwright-e2e-and-flake-triage',
  number: '3.2',
  title: 'Resilient Browser End-to-End (E2E), Network Mocking & Flake Triage',
  summary:
    'Eliminate non-deterministic browser races via Playwright Actionability, web-first auto-waiting assertions, and millisecond BrowserContext isolation; combine HTTP Archive (HAR) edge mocking with Trace Viewer forensics, Aria Snapshots, and Staff flake-rate SLOs.',
  status: 'ready',
  sections: [
    {
      id: 'e2e-flake-anatomy-and-actionability',
      number: '3.2.1',
      title: 'Anatomy of End-to-End (E2E) Flake & Playwright Actionability Internals',
      depth: 'internals',
      summary:
        'Diagnose why fixed sleeps, hydration races, and shared test accounts create compounding suite flakiness; derive the exponential flake survival bound; and trace Playwright Chrome DevTools Protocol (CDP) BrowserContexts and 6-point Actionability.',
      prerequisites: ['Topic 3.1 (Ephemeral Integration & Contracts)'],
      terms: [
        'End-to-End (E2E) Flake',
        'Server-Side Rendering (SSR) Hydration Race',
        'Chrome DevTools Protocol (CDP)',
        'BrowserContext Isolation',
        'Actionability Checks',
      ],
      slides: [
        {
          id: 'e2e-flake-anatomy-basics',
          title: 'Anatomy of Browser End-to-End (E2E) Flakiness',
          subtitle:
            'Why fixed waitForTimeout(500) sleeps, Server-Side Rendering (SSR) hydration gaps, and shared accounts break Continuous Integration (CI)',
          tag: 'Basics · Worked Example',
          fragments: 2,
          takeaway:
            'Fixed sleeps fail under CI CPU jitter, unhydrated SSR DOM drops clicks silently, and shared test users turn parallel workers into cross-test race conditions.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <SleepVsHydrationSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Four Root Causes of Browser E2E Flake</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Fixed Wall-Clock Sleeps:</strong> <code>sleep(500)</code> passes on an idle developer
                        laptop (180 ms render) and flakes on a contended CI container (680 ms render).
                      </li>
                      <li>
                        <strong>SSR Hydration Races:</strong> Server-Side Rendering paints HTML buttons at{' '}
                        <code>t=0 ms</code> before JavaScript (JS) bundles bind click handlers.
                      </li>
                      <li>
                        <strong>Shared Account Collisions:</strong> Parallel workers logged in as one{' '}
                        <code>qa-demo</code> user mutate or clear each other&apos;s carts mid-test.
                      </li>
                      <li>
                        <strong>Animation &amp; Overlay Shifts:</strong> Toast banners or layout shifts move buttons
                        between coordinate lookup and mouse-up.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Why Blind Retries Mask Production Bugs
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Configuring <code>retries: 3</code> without investigating traces sweeps genuine concurrency races
                      under the rug: if a button drops clicks 15% of the time in CI, three retries pass{' '}
                      <code>1 - 0.15^3 = 99.66%</code> of builds—shipping the broken checkout interaction directly to
                      real mobile users while multiplying CI runtime on true regressions!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the horizontal timeline in <code>SleepVsHydrationSvg</code> from left to right: at{' '}
                <code>t=0 ms</code>, Server-Side Rendering (SSR) paints visible HTML buttons before JavaScript event
                listeners finish attaching (<em>hydration</em>). On a fast developer laptop, hydration finishes by{' '}
                <code>180 ms</code>, so a hardcoded <code>sleep(500)</code> passes. On a busy CI runner, hydration takes
                until <code>t=680 ms</code> and a toast banner overlaps the button until <code>t=740 ms</code>—causing{' '}
                <code>sleep(500)</code> to fire into a dead, covered DOM element! Reliable browser tests never guess with
                wall-clock timers; they wait on observable Document Object Model (DOM) state and hit-test readiness.
              </p>
              <Callout kind="pitfall" title="Never Use click({ force: true }) to Silence Actionability">
                Forcing a click bypasses Playwright&apos;s visibility and hit-test checks—making your test click right
                through a modal overlay or disabled spinner that would block a real human user.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'An Empirical Analysis of Flaky Tests',
              authors: 'Luo, Q., Hariri, F., Eloussi, L., & Marinov, D.',
              venue: 'FSE 2014 (ACM)',
              year: 2014,
            },
            {
              label: 'Flaky Tests at Google and How We Mitigate Them',
              authors: 'Micco, J.',
              venue: 'Google Testing Blog',
              year: 2016,
            },
          ],
        },
        {
          id: 'flake-compounding-derivation',
          title: 'Formal Model: Compounding Suite Flake & Retry Economics',
          subtitle:
            'Why even a 1% per-test flake rate destroys Pull Request (PR) trust across 50 End-to-End (E2E) tests—and the target Service Level Objective (SLO)',
          tag: 'Formal Theory · Bounds',
          fragments: 0,
          takeaway:
            'Independent test flake probabilities compound exponentially across a suite: P(green) = (1 - p)^k ~ e^{-kp}; keeping a 100-test E2E suite >= 98% reliable requires per-test flake <= 0.02%.',
          visual: (
            <Derivation
              title="Probabilistic Suite Flake Compounding & SLO Bound"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Per-Test Clean Pass Probability',
                  tex: 'P(\\text{test}_i\\text{ passes}) = 1 - p_i',
                  note: 'Suppose each E2E test i fails spuriously on a clean commit with independent flake probability p_i (for example, p = 0.01 = 1%).',
                },
                {
                  label: 'Compounding Suite Survival Probability',
                  tex: 'P(\\text{suite green}) = \\prod_{i=1}^{k} (1 - p_i) = (1 - p)^k \\approx e^{-kp}',
                  note: 'Because CI rejects a PR if any single test fails, reliability decays exponentially in suite size k.',
                },
                {
                  label: 'Worked E2E Numbers (p = 1%, k = 50)',
                  tex: 'P(\\text{green}) = (0.99)^{50} \\approx 0.605 \\quad (39.5\\%\\text{ false-red builds!})',
                  note: 'Even at a seemingly harmless 1% per-test flake rate, almost 2 out of every 5 PR builds fail falsely—causing engineers to re-run CI blindly.',
                },
                {
                  label: 'Inverting for Target Suite SLO (>= 98% Clean)',
                  tex: 'p \\le -\\frac{\\ln(S_{\\text{target}})}{k} = -\\frac{\\ln(0.98)}{100} \\approx 2.02 \\times 10^{-4}\\;(0.02\\%)',
                  note: 'To keep a 100-test E2E suite at >= 98% clean PR signal without masking bugs behind retries, average per-test flake must stay below 2 in 10,000 runs.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Follow the four steps of the Derivation above from top to bottom. If each individual End-to-End (E2E)
                test has only a <code>1%</code> flake rate (<code>p = 0.01</code>), a suite of{' '}
                <code>k = 50</code> tests passes cleanly only{' '}
                <MathFormula tex="0.99^{50} \approx 60.5\%" /> of the time—meaning nearly 4 out of 10 pull requests fail
                falsely! Inverting the bound for a 98% reliable 100-test suite shows per-test flakiness must stay below{' '}
                <code>0.02%</code> (2 in 10,000 runs), which explains why Staff engineers keep the browser E2E layer
                small and enforce strict determinism on every spec.
              </p>
            </>
          ),
          references: [
            {
              label: 'The State of Continuous Integration Testing @ Google',
              authors: 'Micco, J.',
              venue: 'ICST 2017 (IEEE)',
              year: 2017,
            },
            {
              label: 'Software Engineering at Google — Ch. 11 (Flaky Tests)',
              authors: 'Winters, T., Manshreck, T., & Wright, H.',
              venue: "O'Reilly Media",
              year: 2020,
            },
          ],
        },
        {
          id: 'playwright-actionability-internals',
          title: 'Inside Playwright: CDP Transport, BrowserContext & 6-Point Actionability',
          subtitle:
            'How Chrome DevTools Protocol (CDP) Remote Procedure Calls (RPCs), isolated BrowserContexts, 2-frame requestAnimationFrame (rAF) stability, and web-first assertions work',
          tag: 'Mechanisms · Internals',
          fragments: 2,
          takeaway:
            'Playwright multiplexes isolated BrowserContexts (~5-15 ms) over one browser process via CDP WebSockets and runs a 6-point Actionability + web-first retry loop on every interaction.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <PlaywrightActionabilitySvg />
              <Fragment index={1} focusMode="highlight">
                <CodeWalkthrough
                  title="Isolated BrowserContext + Web-First Auto-Waiting Assertions (Python)"
                  filename="test_checkout_e2e.py"
                  language="python"
                  code={`import re
from playwright.sync_api import Browser, expect

def test_isolated_checkout(browser: Browser, seeded_user_token: str):
    # 1. Millisecond hermetic isolation: clean cookies & storage
    context = browser.new_context(storage_state=None)
    page = context.new_page()
    page.set_extra_http_headers({"Authorization": f"Bearer {seeded_user_token}"})

    page.goto("http://127.0.0.1:4173/cart")
    # 2. Auto-waiting 6-point Actionability click (no sleep!)
    pay_btn = page.get_by_role("button", name="Pay $45.00")
    pay_btn.click()

    # 3. Web-first assertion polls DOM until timeout vs. racy .is_visible()
    receipt = page.get_by_test_id("order-receipt")
    expect(receipt).to_be_visible(timeout=5000)
    expect(receipt).to_have_text(re.compile(r"Confirmed #ord-"))
    context.close()`}
                  steps={[
                    {
                      title: 'Ephemeral BrowserContext & Per-Test Auth Token',
                      lines: [6, 7, 8],
                      tag: 'Isolation',
                      explanation:
                        'browser.new_context() creates an incognito-like profile in ~5–15 ms inside the existing browser process, pairing clean cookies/localStorage with a test-scoped user token.',
                    },
                    {
                      title: '6-Point Actionability Click',
                      lines: [12, 13],
                      tag: 'No Sleeps',
                      explanation:
                        'Before dispatching mouse down/up over CDP, Playwright verifies Attached, Visible, Stable across 2 requestAnimationFrame (rAF) frames, Receives Events (elementFromPoint hit-test), and Enabled.',
                    },
                    {
                      title: 'Web-First Auto-Retrying Assertions',
                      lines: [16, 17, 18],
                      tag: 'Anti-Flake',
                      explanation:
                        'expect(receipt).to_be_visible() re-evaluates inside the browser until true or timeout. Writing assert receipt.is_visible() evaluates a single boolean snapshot at t0 and flakes immediately!',
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Web-First Assertions (Auto-Retry)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <code>expect(locator).to_have_text(...)</code> and <code>to_be_visible()</code> keep polling the
                      live DOM tree across network and render ticks—succeeding the instant the state settles.
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Anti-Pattern: Instant Snapshot Booleans
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <code>assert page.locator(&quot;.receipt&quot;).is_visible()</code> or{' '}
                      <code>await loc.text_content()</code> checks once synchronously—failing any time the backend
                      takes 20 ms longer than expected.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace <code>PlaywrightActionabilitySvg</code> top to bottom. In the top row, one shared browser OS
                process hosts isolated <code>BrowserContext</code> sandboxes (created in ~5–15 ms each with private
                cookies and storage) controlled over a persistent <strong>Chrome DevTools Protocol (CDP)</strong>{' '}
                WebSocket—avoiding slow 500 ms cold browser restarts and HTTP polling overhead.
              </p>
              <p>
                In the bottom row, every <code>locator.click()</code> automatically runs a 6-step polling loop inside
                the browser: checking that the element is Attached, Visible, Stable across two animation frames (
                <code>rAF</code>), Receives pointer events (not covered by a modal/toast), Enabled, and Editable before
                dispatching the click—paired with auto-retrying web-first assertions like{' '}
                <code>expect(receipt).to_be_visible()</code>.
              </p>
            </>
          ),
          references: [
            {
              label: 'Playwright Documentation — Actionability & Auto-Waiting',
              authors: 'Microsoft Playwright Team',
              venue: 'playwright.dev/docs/actionability',
            },
            {
              label: 'Playwright Documentation — BrowserContexts & Isolation',
              authors: 'Microsoft Playwright Team',
              venue: 'playwright.dev/docs/browser-contexts',
            },
          ],
        },
        {
          id: 'check-playwright-actionability',
          title: 'Diagnostic Check: Actionability & Web-First Assertions',
          subtitle: 'Predict -> Observe -> Explain',
          tag: 'Retrieval Check · Section 3.2.1',
          fragments: 0,
          takeaway:
            'Always pair Playwright web-first auto-retrying assertions (expect(locator).to_be_visible()) with standard Actionability clicks rather than instant boolean checks or click(force=True).',
          visual: (
            <CheckQuestion
              scenario="An E2E test clicks `Submit Order`, which triggers a `POST /orders` request taking 400–900 ms before rendering `<div data-testid='toast'>Order Saved</div>`. A developer wrote: `page.get_by_role('button', name='Submit Order').click(force=True)` followed by `assert page.get_by_test_id('toast').is_visible()`."
              prompt="Why does this test flake ~35% of the time in CI, and how should it be fixed?"
              options={[
                {
                  id: 'a',
                  label: '`is_visible()` is a one-shot boolean snapshot that checks before `POST /orders` finishes, and `click(force=True)` skips hit-test/enabled checks; replace with `click()` + `expect(locator).to_be_visible()`',
                  detail: 'Web-first `expect()` polls until the DOM updates, while regular `click()` honors 6-point Actionability.',
                },
                {
                  id: 'b',
                  label: 'Playwright `BrowserContext` clears the DOM after 500 ms unless `retries: 5` is configured',
                  detail: 'BrowserContext never clears DOM nodes on a timer; the test script evaluated is_visible() prematurely.',
                },
                {
                  id: 'c',
                  label: 'Replace `expect()` with `page.wait_for_timeout(1000)` before `is_visible()` so CI always finishes in under 1 s',
                  detail: 'Fixed sleeps break as soon as CI latency spikes past 1000 ms and slow down fast runs.',
                },
                {
                  id: 'd',
                  label: 'Share a single global `BrowserContext` across all parallel test workers to cache the toast component',
                  detail: 'Sharing BrowserContext leaks cookies and state across tests, introducing cross-worker flakes.',
                },
              ]}
              correctId="a"
              explanation="Calling `.is_visible()` returns an immediate boolean at the exact millisecond after click—long before the 400–900 ms `POST /orders` round-trip updates the DOM. Furthermore, `click(force=True)` bypasses Playwright's Actionability checks (visible, stable, receives events, enabled). Removing `force=True` and using web-first `expect(page.get_by_test_id('toast')).to_be_visible()` makes the assertion deterministic."
            />
          ),
          notes: (
            <p>
              Code review heuristic: grep your E2E repository for <code>waitForTimeout</code>, <code>sleep</code>,{' '}
              <code>force: true</code>, and raw <code>.isVisible()</code> inside assertions—each one is a high-probability
              flake factory.
            </p>
          ),
        },
      ],
    },
    {
      id: 'network-mocking-trace-and-flake-slos',
      number: '3.2.2',
      title: 'Network Mocking, Trace Viewer Forensics & Staff Flake SLOs',
      depth: 'sota',
      summary:
        'Combine Playwright page.route() and HTTP Archive (HAR) replay for deterministic edge E2E runs, triage root causes via Trace Viewer DOM snapshots and network waterfalls, adopt 2024-2026 Aria Snapshots and page.clock, and govern suites with flake-rate SLOs.',
      prerequisites: ['Section 3.2.1 (Actionability & Flake Bounds)'],
      terms: [
        'HTTP Archive (HAR) Replay',
        'Playwright Trace Viewer',
        'Playwright Clock API (page.clock)',
        'ARIA Snapshots',
        'Flake-Rate SLO & Quarantine SLA',
      ],
      slides: [
        {
          id: 'network-interception-har-replay',
          title: 'Edge Network Interception, HAR Replay & Hydration Probes',
          subtitle:
            'Splitting live ephemeral Application Programming Interface (API) traffic from deterministic HTTP Archive (HAR) third-party Content Delivery Network (CDN) & payment stubs',
          tag: 'Mechanisms · Trade-Offs',
          fragments: 2,
          takeaway:
            'Hit your real ephemeral backend for core first-party flows while using page.route() and HAR replay for uncontrollable third-party gateways and 503 error-path verification.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <HarInterceptionSvg />
              <Fragment index={1} focusMode="highlight">
                <CodeWalkthrough
                  title="Network Interception, HAR Replay & Race-Free Response Waiting"
                  filename="test_network_edge.py"
                  language="python"
                  code={`from playwright.sync_api import Page, Route, expect

def test_payment_retry_on_gateway_503(page: Page):
    # 1. Replay deterministic third-party Stripe assets from HAR
    page.route_from_har("tests/fixtures/stripe.har", url="**/v1/tokens*", update=False)

    # 2. Inject controlled 503 fault on first-party checkout retry boundary
    attempts = {"count": 0}
    def handle_charge(route: Route):
        attempts["count"] += 1
        if attempts["count"] == 1:
            route.fulfill(status=503, json={"error": "gateway_timeout"})
        else:
            route.continue_()  # Let second attempt hit real Testcontainers API

    page.route("**/api/v1/charges", handle_charge)
    page.goto("http://127.0.0.1:4173/checkout")

    # 3. Attach response listener BEFORE click so fast responses cannot race!
    with page.expect_response("**/api/v1/charges") as resp_info:
        page.get_by_role("button", name="Confirm Order").click()
    assert resp_info.value.status == 503
    expect(page.get_by_role("alert")).to_contain_text("Temporary timeout — retry")`}
                  steps={[
                    {
                      title: 'Deterministic Third-Party HAR Replay',
                      lines: [4, 5],
                      tag: 'Hermetic Edge',
                      explanation:
                        'route_from_har(..., update=False) serves recorded XMLHttpRequest (XHR)/Fetch fixtures locally, shielding E2E tests from third-party rate limits and internet outages.',
                    },
                    {
                      title: 'Fault Injection + Passthrough Fallback',
                      lines: [8, 9, 10, 11, 12, 13, 14, 16],
                      tag: '503 Verification',
                      explanation:
                        'Simulating a 503 gateway timeout on attempt 1 tests frontend retry UX deterministically, then route.continue_() forwards attempt 2 to the real ephemeral backend.',
                    },
                    {
                      title: 'Attach expect_response Before Click',
                      lines: [19, 20, 21, 22, 23],
                      tag: 'Zero Listener Race',
                      explanation:
                        'Registering expect_response inside a context manager before triggering click() prevents the classic race where a fast local API responds before a post-click listener attaches.',
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="lab-grid-3">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Pure Live Staging</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      External sandbox outages (Stripe/Twilio test mode) break your CI builds despite zero code defects.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">2. Hybrid Ephemeral + HAR</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <strong>Best Balance:</strong> First-party routes hit real Testcontainers DB; external third-party
                      APIs replay from HAR fixtures.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">3. Pure Frontend HAR Mock</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Sub-second UI tests, <strong>but</strong> stale HARs drift silently from backend schemas unless
                      validated against Pact or OpenAPI specs!
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Follow the traffic split in <code>HarInterceptionSvg</code>: the browser page sends all network
                requests through Playwright&apos;s <code>page.route()</code> interceptor. First-party API calls (
                <code>/api/v1/**</code>) pass through via <code>route.continue_()</code> to your local ephemeral
                Testcontainers backend so real database queries and serialization run end-to-end, while third-party
                dependencies (like Stripe or analytics CDNs) replay deterministically from a recorded{' '}
                <strong>HTTP Archive (HAR)</strong> file—shielding CI from external rate limits and outages. Pair any
                first-party HAR mocks with OpenAPI or Pact contract validation (Topic 3.1) so stale recordings never
                mask schema drift.
              </p>
            </>
          ),
          references: [
            {
              label: 'Playwright Documentation — Mock APIs & HAR Recording',
              authors: 'Microsoft Playwright Team',
              venue: 'playwright.dev/docs/mock',
            },
          ],
        },
        {
          id: 'trace-viewer-forensics',
          title: 'Playwright Trace Viewer Forensics & Root-Cause Triage',
          subtitle:
            'Reconstructing Document Object Model (DOM) time-travel snapshots, Actionability logs, and network waterfalls from trace.zip',
          tag: 'Internals · Diagnostics',
          fragments: 1,
          takeaway:
            'Capture trace: "on-first-retry" so green runs pay zero artifact overhead while every failing spec yields complete Before/Action/After DOM snapshots and network waterfalls.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <TraceViewerAnatomySvg />
              <Fragment index={1} focusMode="highlight">
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">60-Second Trace Forensics Playbook</div>
                    <ol style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Read the Actionability Call Log:</strong> Look for{' '}
                        <code>&lt;div class=&quot;toast&quot;&gt; intercepts pointer events</code> or{' '}
                        <code>element is not stable</code> to spot overlays/animations immediately.
                      </li>
                      <li>
                        <strong>Scrub Before / Action / After DOM:</strong> Verify whether the button existed in an
                        unhydrated state or detached mid-re-render.
                      </li>
                      <li>
                        <strong>Inspect the Network Waterfall:</strong> Spot unexpected <code>409 Conflict</code> or{' '}
                        <code>DELETE /cart</code> requests from parallel worker collisions, or slow <code>&gt;3s</code>{' '}
                        unindexed queries.
                      </li>
                    </ol>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Zero-Overhead Artifact Policy</div>
                    <p style={{ margin: '0 0 0.4rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Recording traces on every passing test bloats CI storage by gigabytes per day. Configure:
                    </p>
                    <pre
                      style={{
                        margin: 0,
                        padding: '0.45rem',
                        background: 'var(--bg-code)',
                        borderRadius: 6,
                        fontSize: '0.73rem',
                      }}
                    >
                      <code>{`use: { trace: 'on-first-retry',
       screenshot: 'only-on-failure',
       video: 'retain-on-failure' }`}</code>
                    </pre>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk across the four synchronized panes of <code>TraceViewerAnatomySvg</code> when debugging a failing CI
                artifact with <code>npx playwright show-trace trace.zip</code>: (1) scrub the{' '}
                <strong>Timeline Filmstrip</strong> to see visually when overlays or spinners appear, (2) read the{' '}
                <strong>Actionability Log</strong> to see the exact CSS element blocking pointer hit-tests, (3) inspect
                interactive <strong>Before / Action / After DOM</strong> snapshots, and (4) check the{' '}
                <strong>Network &amp; Console</strong> waterfall for unexpected <code>409</code>/<code>500</code> errors
                from parallel worker collisions. Recording traces with <code>trace: &apos;on-first-retry&apos;</code>{' '}
                keeps green CI builds overhead-free while capturing full forensics on every failure.
              </p>
            </>
          ),
          references: [
            {
              label: 'Playwright Documentation — Trace Viewer',
              authors: 'Microsoft Playwright Team',
              venue: 'playwright.dev/docs/trace-viewer',
            },
          ],
        },
        {
          id: 'sota-2026-and-staff-flake-slos',
          title: '2024–2026 State of the Art & Staff Flake-Rate SLOs',
          subtitle:
            'Playwright Clock API, Accessible Rich Internet Applications (ARIA) Snapshots, WebDriver Bidirectional Protocol (BiDi), Cascading Style Sheets (CSS)-resilient locators, and Quarantine Service Level Agreements (SLAs)',
          tag: 'SOTA · Staff Production',
          fragments: 2,
          takeaway:
            'Adopt 2024-2026 page.clock virtual time, semantic ARIA Snapshots, and sharded Blob reports while governing CI reliability via a <0.5% flake-rate Service Level Objective (SLO) and timed Quarantine SLA.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  <strong>2024–2026 Modern E2E Stack + Governance:</strong> Replace brittle CSS selectors and real-time
                  countdown waits with semantic accessibility assertions and virtualized browser clocks, backed by
                  Command-Line Interface (CLI) stress-reproduction and automated quarantine budgets.
                </div>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      1. 2024–2026 SOTA Browser Capabilities
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Playwright Clock API (<code>page.clock</code>, 2024):</strong> Virtualizes{' '}
                        <code>Date</code>, <code>setTimeout</code>, and <code>requestAnimationFrame</code> inside the
                        page—fast-forwarding 30-minute token expiry or debounce timers in 1 ms!
                      </li>
                      <li>
                        <strong>ARIA Snapshots (<code>toMatchAriaSnapshot</code>, 2024):</strong> Asserts semantic
                        accessibility tree structure (<code>heading</code>, <code>button &quot;Pay&quot;</code>)
                        instead of fragile CSS classes.
                      </li>
                      <li>
                        <strong>W3C WebDriver BiDi:</strong> Standardizes low-latency bidirectional event streaming
                        across Chromium, Firefox, and WebKit engines.
                      </li>
                      <li>
                        <strong>Sharded Blob Reports (<code>--shard=1/8</code>):</strong> Merges parallel worker
                        artifacts via <code>npx playwright merge-reports --reporter=html ./blob-reports</code>.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Staff CLI Triage &amp; Flake-Rate SLO Governance</div>
                    <pre
                      style={{
                        margin: '0 0 0.45rem',
                        padding: '0.5rem',
                        background: 'var(--bg-code)',
                        borderRadius: 6,
                        fontSize: '0.72rem',
                        overflowX: 'auto',
                      }}
                    >
                      <code>{`# Stress-reproduce suspected E2E race locally (20x in parallel):
npx playwright test checkout.spec.ts --repeat-each=20 --trace=retain-on-failure

# Open Trace Viewer forensics UI from CI artifact:
npx playwright show-trace test-results/checkout-retry1/trace.zip

# Merge sharded CI blob artifacts into one unified report:
npx playwright merge-reports --reporter=html ./all-blob-reports`}</code>
                    </pre>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>Quarantine State Machine:</strong> Track per-test 7-day flake rate{' '}
                      <code>f = mixed_runs / total_runs</code> with a suite <strong>SLO &lt; 0.5%</strong>. When a
                      test crosses threshold, auto-quarantine (non-blocking) + auto-file an owner ticket with a{' '}
                      <strong>7-day SLA</strong>: fix root cause or delete! Never allow an unowned permanent quarantine
                      graveyard.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Staff engineering leadership treats flaky tests as <strong>production-grade reliability incidents</strong>{' '}
                against internal developer velocity. Publishing a weekly flake-rate dashboard alongside an enforced
                7-day Quarantine SLA prevents test debt from silently eroding CI trust.
              </p>
              <Callout kind="research" title="Semantic Locators + ARIA Snapshots = Refactor-Safe UI Tests">
                Querying by <code>getByRole(&apos;button&apos;, {'{ name: "Pay" }'})</code> and{' '}
                <code>toMatchAriaSnapshot()</code> enforces web accessibility invariants while making E2E specs immune
                to Tailwind or CSS-module class renames.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Playwright Release Notes (v1.45 Clock API, v1.49 ARIA Snapshots, Sharded Blob Reports)',
              authors: 'Microsoft Playwright Team',
              venue: 'playwright.dev/docs/release-notes',
              year: 2024,
            },
            {
              label: 'WebDriver BiDi — W3C Editor’s Draft Specification',
              authors: 'W3C Browser Testing and Tools Working Group',
              venue: 'w3c.github.io/webdriver-bidi',
            },
          ],
        },
        {
          id: 'lab-contract-and-e2e-flake',
          title: 'Interactive Lab: Contract Gates, Ephemeral DBs & Playwright Flake Diagnostics',
          subtitle:
            'Step-0 Predict–Observe–Explain (POE) across Pact schema drift, Testcontainers PostgreSQL, Playwright Actionability, and BrowserContext isolation',
          tag: 'Interactive Lab · POE',
          fragments: 0,
          takeaway:
            'Pact Broker verification catches schema drift asynchronously, Testcontainers catches real SQL constraints, Playwright Actionability eliminates sleep races, and isolated BrowserContexts prevent parallel worker collisions.',
          visual: <ContractAndE2eFlakeLab />,
          notes: (
            <p>
              Work through all four presets starting at <strong>Step 0</strong>: read the system setup and commit to a
              prediction before advancing, then toggle the hardened remediation switch on each preset to verify how
              modern contract and browser primitives close each failure mode.
            </p>
          ),
        },
        {
          id: 'check-e2e-flake-slo',
          title: 'Diagnostic Check: Trace Forensics & Staff Flake Governance',
          subtitle: 'Predict -> Observe -> Explain',
          tag: 'Retrieval Check · Section 3.2.2',
          fragments: 0,
          takeaway:
            'Diagnose flakes via Playwright Trace Viewer + --repeat-each stress runs, eliminate shared accounts and sleeps, and govern persistent offenders with a timed Quarantine SLA.',
          visual: (
            <CheckQuestion
              scenario="A 120-test Playwright suite runs across 4 parallel CI workers and has degraded to a 28% false-red PR failure rate. Inspection of `trace.zip` artifacts reveals two recurring signatures: (1) `409 EmptyCartError` on `/checkout` after another worker issued `DELETE /cart` for the same `qa-demo@acme.test` account, and (2) `toast intercepts pointer events` on a `sleep(500)` + `click({ force: true })` spec."
              prompt="Which Staff engineering remediation plan fixes both root causes and prevents future suite decay?"
              options={[
                {
                  id: 'a',
                  label: 'Bump Playwright `retries` from 1 to 5 across CI and permanently quarantine any failing test with no owner or deadline',
                  detail: 'Retries mask real concurrency bugs and waste CI compute; unowned quarantines rot silently.',
                },
                {
                  id: 'b',
                  label: 'Disable parallel CI workers (`workers: 1`) and increase all `waitForTimeout` calls to `5000 ms`',
                  detail: 'Serializing 120 E2E tests destroys CI latency, and 5s sleeps still flake under Garbage Collection (GC)/CPU spikes.',
                },
                {
                  id: 'c',
                  label: 'Give each test an isolated `BrowserContext` + unique ephemeral user/tenant, replace `waitForTimeout` + `force: true` with Actionability + web-first `expect()`, verify via `--repeat-each=20`, and enforce a <0.5% flake SLO with a 7-day Quarantine SLA',
                  detail: 'Eliminates both cross-worker state collision and timing races while establishing measurable flake governance.',
                },
                {
                  id: 'd',
                  label: 'Replace the entire Playwright suite with unit mocks of the React components and delete all backend integration checks',
                  detail: 'Abandons real browser DOM/hydration verification and leaves end-to-end regressions untested.',
                },
              ]}
              correctId="c"
              explanation="The Trace Viewer waterfall directly pinpointed two classic defects: shared-account cross-worker state pollution (`DELETE /cart` from another worker) and a fixed-sleep/force-click hydration race. Isolating each test with its own `BrowserContext` and ephemeral user eliminates worker interference, removing `waitForTimeout`/`force: true` restores Playwright Actionability, `--repeat-each=20` confirms determinism, and a <0.5% flake SLO + 7-day Quarantine SLA keeps the suite healthy long-term."
            />
          ),
          notes: (
            <p>
              Combining <strong>Testcontainers</strong> + <strong>Pact/OpenAPI contracts</strong> +{' '}
              <strong>hermetic Playwright E2E</strong> completes the modern verification architecture: fast unit cores,
              high-fidelity ephemeral integration tests, asynchronous contract gates, and slim, flake-free browser
              journeys.
            </p>
          ),
        },
      ],
    },
  ],
};
