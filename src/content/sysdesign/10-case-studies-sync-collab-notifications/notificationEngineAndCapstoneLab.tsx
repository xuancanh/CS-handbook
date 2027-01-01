import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MetricChart,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';
import { SyncCollabNotificationsLab } from './labs/SyncCollabNotificationsLab';

function NotificationEngineSvg() {
  return (
    <svg
      viewBox="0 0 840 250"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="100M-DAU Notification Engine with idempotent dedup, user preferences, priority Kafka lanes, and APNs/FCM/SMS circuit breakers"
    >
      <defs>
        <marker id="ntf-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="12" y="12" width="816" height="226" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <rect x="12" y="12" width="816" height="32" rx="10" fill="var(--accent-soft)" />
      <text x="420" y="33" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        Case Study 3 (100M-DAU Notification Engine): Priority Lane Isolation &amp; Provider Breakers
      </text>

      {/* Producers */}
      <rect x="24" y="64" width="128" height="148" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="88" y="88" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Event Sources
      </text>
      <text x="88" y="112" textAnchor="middle" fontSize="7.6" fill="var(--ok)">
        Auth / Fraud (OTP)
      </text>
      <text x="88" y="136" textAnchor="middle" fontSize="7.6" fill="var(--accent)">
        Order / Chat Alerts
      </text>
      <text x="88" y="160" textAnchor="middle" fontSize="7.6" fill="var(--warn)">
        10M Promo Campaigns
      </text>
      <text x="88" y="188" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">
        Carry idemp_key + TTL
      </text>

      <line x1="152" y1="138" x2="180" y2="138" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ntf-arr)" />

      {/* Notification Router */}
      <rect x="186" y="58" width="176" height="160" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="274" y="80" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Notification Router
      </text>
      <text x="274" y="102" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        1. Redis Dedup (SETNX)
      </text>
      <text x="274" y="122" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        2. User Opt-Out &amp; Quiet Hrs
      </text>
      <text x="274" y="142" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        3. Freq Cap (3 promos/24h)
      </text>
      <text x="274" y="162" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        4. Token Lookup + Template
      </text>
      <text x="274" y="188" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--teal)">
        Bypass caps on P0_OTP!
      </text>

      <line x1="362" y1="90" x2="396" y2="82" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#ntf-arr)" />
      <line x1="362" y1="138" x2="396" y2="138" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ntf-arr)" />
      <line x1="362" y1="186" x2="396" y2="194" stroke="var(--warn)" strokeWidth="1.8" markerEnd="url(#ntf-arr)" />

      {/* Priority Topics */}
      <rect x="402" y="58" width="174" height="44" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="489" y="77" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        P0_OTP (Fast Lane)
      </text>
      <text x="489" y="93" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        Dedicated workers · &lt; 1 s
      </text>

      <rect x="402" y="114" width="174" height="44" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="489" y="133" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        P1_TRANSACTIONAL
      </text>
      <text x="489" y="149" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        Receipts / Mentions
      </text>

      <rect x="402" y="170" width="174" height="44" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="489" y="189" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        P2_MARKETING
      </text>
      <text x="489" y="205" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        Shed / rate-paced first
      </text>

      <line x1="576" y1="80" x2="612" y2="112" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#ntf-arr)" />
      <line x1="576" y1="136" x2="612" y2="136" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ntf-arr)" />
      <line x1="576" y1="192" x2="612" y2="162" stroke="var(--warn)" strokeWidth="1.8" markerEnd="url(#ntf-arr)" />

      {/* Provider Adapters */}
      <rect x="618" y="64" width="194" height="148" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="715" y="88" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Channel Adapters
      </text>
      <text x="715" y="110" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
        APNs / FCM (HTTP/2 Pool)
      </text>
      <text x="715" y="130" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
        SMS (Twilio -&gt; Backup)
      </text>
      <text x="715" y="150" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
        Email (SES / Postmark)
      </text>
      <text x="715" y="174" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--danger)">
        Circuit Breaker + 410 Prune
      </text>
      <text x="715" y="192" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">
        Drop if now &gt; expires_at
      </text>
    </svg>
  );
}

export const notificationEngineAndCapstoneLabTopic: Topic = {
  id: 'notification-engine-and-capstone-lab',
  number: '10.2',
  title: 'Case Study 3: 100M-DAU Notification Engine, Storm Containment & Capstone Lab',
  summary:
    'Worked Staff/Principal blueprint for a 100M-DAU multi-channel Notification Engine: isolated P0/P1/P2 priority queues, idempotent deduplication, Redis user frequency caps, provider circuit breakers, APNs/FCM HTTP/2 backpressure and 410 token pruning, bandwidth/dedup savings sizing, and the interactive SyncCollabNotificationsLab.',
  status: 'ready',
  sections: [
    {
      id: 'notification-engine-priority-and-caps',
      number: '10.2.1',
      title: 'Case Study 3: 100M-DAU Notification Engine & Priority Isolation',
      depth: 'concept',
      prerequisites: [
        'Chapter 5 (Partitioned Event Logs, DLQs & Backpressure)',
        'Section 6.1.2 (Priority Load Shedding & Full Jitter)',
        'Section 3.2.1 (Idempotency Keys)',
      ],
      summary:
        'Capacity sizing for 500M daily notifications across Push, SMS, and Email; isolating P0 OTPs from 10M marketing promos; idempotent deduplication; user frequency capping; and multi-provider failover.',
      terms: [
        'Priority Queue Isolation',
        'Frequency Capping',
        'Provider Circuit Breaker',
        'Idempotent Notification Dedup',
      ],
      slides: [
        {
          id: 'notification-motivating-primer',
          title: 'Why Shared Queues Starve OTPs: Notification Engine Vocabulary',
          subtitle:
            'Why a 10M promo blast stalls 2FA login codes by 400 seconds, a worked P0 vs. P2 cap trace, and plain-English notification terms',
          tag: 'Case Study 3 · Motivating Primer',
          fragments: 1,
          takeaway:
            'Isolate critical P0 OTPs from 10M marketing campaigns in dedicated queues, deduplicate retries at ingress with SETNX, and enforce frequency caps strictly on marketing traffic.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.75rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Motivating Problem: 400 s OTP Starvation &amp; Double Texts
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                    Marketing launches a <strong>10M promo</strong> push/email blast at 25,000 sends/sec into a shared
                    FIFO queue. Every 2FA login <strong>OTP</strong> arriving behind that wall faces a{' '}
                    <strong>400-second</strong> wait—expiring before users can sign in. Worse, retrying timed-out
                    upstream API calls without deduplication double-texts or triple-emails customers.
                  </p>
                </div>

                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Small-Number Priority Lane &amp; Frequency-Cap Trace
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                    A login triggers <code>P0_OTP</code>: router checks <code>SETNX</code> dedup, skips promo caps, and
                    dispatches to a dedicated fast lane (<strong>&lt; 1 s</strong>). Simultaneously, promo #4 for user
                    #88 enters <code>P2_MARKETING</code>; Redis <code>ZCARD</code> sees 3 promos already sent in 24h
                    and drops promo #4 cleanly before queueing.
                  </p>
                </div>
              </div>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">Zero-Lookup Notification &amp; Delivery Vocabulary</div>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                      gap: '0.45rem 0.9rem',
                      fontSize: '0.78rem',
                      lineHeight: 1.5,
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <strong>OTP (One-Time Password):</strong> Time-sensitive login/2FA security code that breaks user
                      authentication if delayed past a few seconds.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>APNs (Apple Push Notification service):</strong> Apple&apos;s push gateway delivering mobile
                      alerts to iOS/macOS devices over persistent HTTP/2.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>FCM (Firebase Cloud Messaging):</strong> Google&apos;s cloud push gateway delivering Android
                      and web notifications over HTTP/2.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>HoL (Head-of-Line Blocking):</strong> Queue stall where millions of low-priority batch
                      jobs at the front of a shared queue block urgent jobs behind them.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>Idempotency Key / SETNX:</strong> Caller-supplied event ID checked atomically in Redis (Set
                      if Not Exists) so network retries never send duplicate alerts.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>Frequency Cap:</strong> Per-user daily quota (e.g., max 3 marketing promos per 24h)
                      enforced via Redis sliding windows to prevent notification fatigue.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>DAU (Daily Active Users):</strong> Unique users active in 24 hours (100M DAU driving
                      ~500M daily multi-channel alerts).
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>SLO (Service Level Objective):</strong> Reliability target such as <code>P0_OTP</code> P99
                      delivery under 2 seconds.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>Twilio / Amazon SES:</strong> Third-party SMS (Twilio) and transactional Email (Amazon
                      Simple Email Service) delivery vendors requiring circuit-breaker failover.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>410 Gone:</strong> Permanent push status (APNs <code>410 Unregistered</code>) meaning the
                      user uninstalled the app and the device token must be pruned.
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Begin with why naive notification services collapse during marketing blasts. When 10M promo messages
                enter the same FIFO queue as 2FA login <strong>OTPs</strong> at a 25k/s drain rate,{' '}
                <strong>HoL (Head-of-Line Blocking)</strong> builds a <code>10M / 25k = 400-second</code> queue wall in
                front of every security alert—failing user logins and breaching the <strong>SLO</strong>. Meanwhile,
                blind upstream retries without an <strong>Idempotency Key / SETNX</strong> guard double-text users.
              </p>
              <p>
                Walk through the small-number trace: the router first checks Redis <code>SETNX</code> to absorb
                duplicate caller retries, bypasses promo rules for <code>P0_OTP</code> so security codes deliver in
                under 1 second over dedicated worker pools to <strong>APNs</strong>, <strong>FCM</strong>, or{' '}
                <strong>Twilio / Amazon SES</strong>, and checks Redis <code>ZCARD</code> on <code>P2_MARKETING</code>{' '}
                to drop a 4th daily promo before it wastes queue capacity. Dead tokens returning{' '}
                <strong>410 Gone</strong> are pruned immediately so 100M-<strong>DAU</strong> fan-outs stay clean.
              </p>
            </>
          ),
        },
        {
          id: 'notification-sizing-and-priority-lanes',
          title: 'Notification Sizing, Priority Lanes & Marketing Starvation Prevention',
          subtitle:
            '100M DAU emitting 500M alerts/day (150k/s burst) across APNs, FCM, SMS, and Email—and why P0 OTPs must never share a queue with P2 Marketing',
          tag: 'Case Study 3 · Basics & Architecture',
          fragments: 1,
          takeaway:
            'Physically separate P0_OTP, P1_TRANSACTIONAL, and P2_MARKETING into distinct Kafka topics and worker pools so a 10M marketing blast never delays 2FA logins.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <NotificationEngineSvg />

              <Fragment index={1} focusMode="highlight">
                <Callout kind="invariant" title="Notification Sizing & Priority Isolation Rule">
                  At <code>500M notifications/day</code> (~5.8k/s avg, <code>100k–150k/s</code> breaking-news burst),
                  a single 10M marketing campaign dumps 170× average volume in seconds. Only{' '}
                  <strong>physically isolated topics and worker pools</strong> protect <code>P0_OTP</code> (&lt; 2 s
                  SLO) from Head-of-Line queue starvation.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through all four pipeline stages of <strong>NotificationEngineSvg</strong> from left to right. In
                Stage 1 (<em>Event Sources</em>), Auth/Fraud services emit critical OTPs, Commerce/Chat services emit
                order and mention alerts, and Marketing triggers 10M promo campaigns—all carrying an{' '}
                <code>idemp_key</code> and expiration <code>TTL</code>. In Stage 2 (<em>Notification Router</em>), the
                router runs four fast gates backed by a ~50 GB sharded Redis/Dynamo preference &amp; device-token cache
                (100M users × 2 devices × ~250 B, served in &lt; 2 ms without hitting PostgreSQL): (1) <code>SETNX</code>{' '}
                dedup, (2) user opt-out and timezone quiet hours, (3) 3 promos/24h frequency cap, and (4) device token
                lookup + template expansion—explicitly bypassing caps on <code>P0_OTP</code>.
              </p>
              <p>
                In Stage 3 (<em>Priority Topics</em>), traffic splits across three physically isolated Kafka topics and
                worker fleets: <code>P0_OTP</code> fast lane (&lt; 1 s), <code>P1_TRANSACTIONAL</code> for receipts and
                mentions, and <code>P2_MARKETING</code>, which is rate-paced or load-shed first. In Stage 4 (
                <em>Channel Adapters</em>), stateless workers dispatch via persistent APNs/FCM HTTP/2 pools, Twilio SMS
                with automatic backup failover, and SES/Postmark email—guarded by circuit breakers, 410 token pruning,
                and <code>now &gt; expires_at</code> TTL drops so 100k–150k/s bursts never starve P0 logins.
              </p>
            </>
          ),
        },
        {
          id: 'notification-dedup-freq-caps-and-failover',
          title: 'Idempotent Dedup, Frequency Capping & Multi-Provider Failover',
          subtitle:
            'Preventing duplicate 2FA codes, enforcing per-user promo caps & quiet hours, and failing over SMS/Email providers automatically on HTTP 429/503',
          tag: 'Case Study 3 · Core Mechanisms',
          fragments: 1,
          takeaway:
            'Deduplicate at ingress using SETNX notif:dedup:{event_id}, enforce Redis sliding-window frequency caps on P2 marketing only, and pair provider circuit breakers with automatic backup vendors.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SequenceDiagram
                title="Notification Dispatch: Dedup, Frequency Cap & Provider Failover"
                actors={[
                  { id: 'svc', label: 'Caller Service', sublabel: 'Auth / Promo' },
                  { id: 'rtr', label: 'Notif Router', sublabel: 'Redis + Prefs' },
                  { id: 'q', label: 'P0 / P2 Topic', sublabel: 'Kafka Lanes' },
                  { id: 'wrk', label: 'Channel Worker', sublabel: 'Circuit Breaker' },
                ]}
                steps={[
                  {
                    from: 'svc',
                    to: 'rtr',
                    label: '1. POST /notify (idempotency_key, priority, ttl_sec)',
                    detail: 'Router runs Redis SET notif:dedup:{key} 1 NX EX 86400; duplicate retries return 202 Accepted without re-sending.',
                    cost: '0.5 ms',
                  },
                  {
                    from: 'rtr',
                    to: 'rtr',
                    label: '2. Opt-Out, Quiet Hours & Sliding-Window Freq Cap',
                    detail: 'For P2_MARKETING, checks user timezone quiet hours and Redis ZCARD(freq:{uid}) < 3/24h. P0_OTP skips freq caps!',
                    cost: '1.0 ms',
                  },
                  {
                    from: 'rtr',
                    to: 'q',
                    label: '3. Enqueue into Isolated P0_OTP or P2_MARKETING',
                    detail: 'Never mixes P0 OTPs with batch campaigns; attaches expires_at deadline timestamp.',
                    cost: '2 ms',
                  },
                  {
                    from: 'q',
                    to: 'wrk',
                    label: '4. Primary Provider Trips Breaker (HTTP 429/503)',
                    detail: 'Worker inspects expires_at, trips Twilio SMS breaker open, and routes P0_OTP to backup SMS provider (MessageBird/Vonage).',
                    cost: 'Zero OTP drop',
                    kind: 'fault',
                  },
                ]}
              />

              <div className="panel-box" style={{ padding: '0.55rem 0.8rem' }}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.35rem 0.85rem',
                    fontSize: '0.75rem',
                    lineHeight: 1.45,
                    color: 'var(--text-secondary)',
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <strong>SET ... NX EX 86400:</strong> Atomic Redis command writing the key only if absent (
                    <code>NX</code>) and auto-expiring it after 86,400 seconds (24 hours) via <code>EX</code>.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>ZCARD:</strong> Redis Sorted-Set element count returning how many promo timestamps remain
                    inside a user&apos;s sliding 24-hour window.
                  </div>
                  <div style={{ minWidth: 0, gridColumn: '1 / -1' }}>
                    <strong>HTTP 429 / 503:</strong> Upstream vendor errors signaling rate throttling (<code>429 Too Many Requests</code>)
                    or vendor outage (<code>503 Service Unavailable</code>), triggering automatic backup failover.
                  </div>
                </div>
              </div>

              <Fragment index={1} focusMode="highlight">
                <Callout kind="pitfall" title="Never Apply Frequency Caps or Quiet Hours to P0 Security Alerts">
                  If a user received 3 marketing promos today and then triggers a bank fraud alert or 2FA login at 2:00 AM,
                  suppressing <code>P0_OTP</code> under a global frequency cap locks the user out of their own account!
                  Scope frequency caps and quiet hours strictly to <code>P2_MARKETING</code>.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through all four beats of the <strong>Notification Dispatch</strong> sequence diagram. In Step 1, a
                caller posts <code>/notify</code> with an <code>idempotency_key</code>, priority, and{' '}
                <code>ttl_sec</code>; the router runs Redis <code>SET notif:dedup:{'{key}'} 1 NX EX 86400</code> so
                duplicate caller retries return <code>202 Accepted</code> in 0.5 ms without ever double-sending. In Step
                2, the router checks user opt-outs, timezone quiet hours, and Redis <code>ZCARD(freq:{'{uid}'}) &lt; 3/24h</code>{' '}
                for <code>P2_MARKETING</code>—while explicitly exempting <code>P0_OTP</code>.
              </p>
              <p>
                In Step 3, the router attaches an <code>expires_at</code> deadline and publishes to isolated{' '}
                <code>P0_OTP</code> or <code>P2_MARKETING</code> Kafka topics. In Step 4, when the primary SMS vendor
                returns <code>HTTP 429/503</code>, the channel worker confirms <code>now &lt; expires_at</code>, trips
                the Twilio circuit breaker open, and automatically fails over <code>P0_OTP</code> to a backup vendor
                (MessageBird/Vonage) with zero OTP drops. Notice the P0 exemption callout and keep localized notification
                templates cached in worker memory/CDN so rendering 100k pushes/s never touches SQL.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'push-storm-backpressure-sizing-and-lab',
      number: '10.2.2',
      title: 'Push Storm Backpressure (APNs/FCM), Sizing Math & Capstone Lab',
      depth: 'sota',
      prerequisites: [
        'Section 10.2.1 (Notification Priority Lanes & Breakers)',
        'Section 10.1.2 (FastCDC Deduplication)',
        'Section 10.1.3 (CRDT Compaction)',
      ],
      summary:
        'Containing push retry-storm cascades under APNs/FCM HTTP/2 backpressure and 410 Unregistered token floods, quantitative bandwidth/dedup & storm sizing, the interactive SyncCollabNotificationsLab, and Chapter 10 Capstone synthesis check.',
      terms: [
        'APNs / FCM Backpressure',
        'HTTP/2 Stream Concurrency',
        '410 Unregistered Pruning',
        'TTL Expiry Shedding',
      ],
      slides: [
        {
          id: 'apns-fcm-backpressure-and-retry-storms',
          title: '2024–2026 SOTA: APNs / FCM HTTP/2 Backpressure & Push Retry Storms',
          subtitle:
            'Stopping retry-storm cascades, pruning 410 Gone stale tokens, pacing HTTP/2 concurrent streams with AIMD, and dropping expired alerts via TTL',
          tag: 'Failure Modes & 2024–2026 SOTA',
          fragments: 1,
          takeaway:
            'During APNs/FCM throttling, pair AIMD HTTP/2 concurrency pacing with immediate 410 Unregistered token pruning and strict expires_at TTL shedding so stale notifications never trigger retry avalanches.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <StateTrace
                title="Breaking-News Push Storm: Cascading Retry Failure vs. Containment"
                columns={['Push Pipeline Stage', 'Unprotected Retry Storm', 'Hardened Containment']}
                steps={[
                  {
                    label: '1. Initial Blast',
                    status: 'normal',
                    summary: '50M breaking-news pushes dispatch over persistent HTTP/2 multiplexed APNs/FCM connections.',
                    state: {
                      'Target Rate': '120k pushes/s',
                      'HTTP/2 Streams': '100 concurrent/conn',
                      'Dead Token Rate': '18% (uninstalled apps)',
                      'Alert TTL': '5 minutes',
                    },
                  },
                  {
                    label: '2. FCM 429 Throttle',
                    status: 'fault',
                    summary: 'FCM responds 429 Too Many Requests; unprotected workers retry immediately without jitter or TTL drop.',
                    state: {
                      'Target Rate': '600k req/s (5× retry storm)',
                      'HTTP/2 Streams': 'GOAWAY / stream exhaustion',
                      'Dead Token Rate': '410s retried in DLQ loop',
                      'Alert TTL': 'Ignored -> wakes users 2 h late',
                    },
                  },
                  {
                    label: '3. Hardened Recovery',
                    status: 'ok',
                    summary: 'AIMD shrinks HTTP/2 window on 429, 410 responses immediately tombstone device tokens, and expired promos drop cleanly.',
                    state: {
                      'Target Rate': '45k/s paced (AIMD)',
                      'HTTP/2 Streams': 'Healthy multiplexed reuse',
                      'Dead Token Rate': 'Pruned on first 410 Gone',
                      'Alert TTL': 'Shed cleanly at now > expires_at',
                    },
                  },
                ]}
              />

              <div className="panel-box" style={{ padding: '0.55rem 0.8rem' }}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.35rem 0.85rem',
                    fontSize: '0.75rem',
                    lineHeight: 1.45,
                    color: 'var(--text-secondary)',
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <strong>HTTP/2 multiplexed:</strong> Sharing a single long-lived TLS connection across ~100
                    concurrent push streams to avoid TLS handshake floods.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>FCM 429 &amp; GOAWAY:</strong> Gateway overload responses—<code>429</code> throttles a
                    request; <code>GOAWAY</code> shuts down an HTTP/2 socket that exceeded stream limits.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>DLQ (Dead-Letter Queue):</strong> Fallback queue for failed jobs—permanent{' '}
                    <code>410 Gone / Unregistered</code> uninstalled-app errors must prune the token, never enter DLQ
                    retries.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>AIMD (Additive Increase / Multiplicative Decrease):</strong> Pacing controller that halves
                    concurrency immediately on <code>429</code> and ramps up slowly on <code>200 OK</code>.
                  </div>
                  <div style={{ minWidth: 0, gridColumn: '1 / -1' }}>
                    <strong>SETTINGS_MAX_CONCURRENT_STREAMS:</strong> Server-advertised HTTP/2 cap limiting how many
                    simultaneous in-flight requests a worker may multiplex onto one connection.
                  </div>
                </div>
              </div>

              <Fragment index={1} focusMode="highlight">
                <Callout kind="production" title="HTTP/2 Connection Hygiene for APNs & FCM">
                  Both <strong>Apple Push Notification service (APNs)</strong> and{' '}
                  <strong>Firebase Cloud Messaging (FCM HTTP v1)</strong> use long-lived HTTP/2 connections with explicit
                  server <code>SETTINGS_MAX_CONCURRENT_STREAMS</code> limits. Never open a new TLS socket per push,
                  honor <code>Retry-After</code> headers on <code>429</code>, and delete tokens on APNs{' '}
                  <code>410 Unregistered</code> / FCM <code>UNREGISTERED</code> synchronously via async tombstone events!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through all three stages of the <strong>Breaking-News Push Storm</strong> in{' '}
                <strong>StateTrace</strong>. In Stage 1 (<em>Initial Blast</em>), workers dispatch 120k pushes/s over{' '}
                <strong>HTTP/2 multiplexed</strong> connections at 100 concurrent streams per socket, while 18% of
                stored tokens belong to uninstalled apps and alerts carry a 5-minute TTL. In Stage 2 (
                <em>FCM 429 Throttle</em>), <strong>FCM 429</strong> throttling triggers unjittered immediate retries:
                load explodes 5× to 600k req/s, servers emit HTTP/2 <strong>GOAWAY</strong> frames from stream
                exhaustion, permanent <strong>410 Gone / Unregistered</strong> tokens loop inside the{' '}
                <strong>DLQ</strong>, and ignored TTLs wake users with breaking news two hours late.
              </p>
              <p>
                In Stage 3 (<em>Hardened Recovery</em>), <strong>AIMD</strong> concurrency pacing throttles outbound
                rate cleanly down to 45k/s, healthy multiplexed connections respect{' '}
                <code>SETTINGS_MAX_CONCURRENT_STREAMS</code> and <code>Retry-After</code> headers, first-sighting{' '}
                <code>410</code> responses emit async tombstone events to prune dead tokens permanently, and{' '}
                <code>if now &gt; expires_at</code> TTL shedding drains expired backlog instantaneously so fresh
                notifications recover.
              </p>
            </>
          ),
        },
        {
          id: 'sync-dedup-and-notification-sizing',
          title: 'Production Sizing: Dedup Bandwidth Savings & Notification Storm Math',
          subtitle:
            'Quantifying FastCDC WAN savings on daily edits and computing required worker concurrency for 100M-DAU fan-out',
          tag: 'Production Sizing Math',
          fragments: 0,
          takeaway:
            'FastCDC slashes daily sync WAN traffic by > 95% on large modified files, while Little’s Law bounds exact HTTP/2 worker concurrency needed to drain 100M-DAU notification bursts.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Bandwidth Savings & Notification Worker Concurrency Sizing"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. FastCDC vs. Fixed Chunking Daily WAN Bandwidth',
                    tex: String.raw`\text{BW}_{\text{fixed}} = 50\text{M} \times 20\text{ MB} = 1\text{ PB/day}, \quad \text{BW}_{\text{FastCDC}} = 50\text{M} \times 1\text{ MB} = 50\text{ TB/day}\; (95\%\text{ saved})`,
                    note: 'Isolating header/insert edits to a single chunk avoids 950 TB/day of redundant S3 ingress and mobile egress.',
                  },
                  {
                    label: '2. Notification Burst Worker Pool via Little’s Law (L = λW)',
                    tex: String.raw`\lambda = 120{,}000\text{ pushes/s}, \quad W_{\text{APNs/FCM}} = 40\text{ ms} \implies L = 120{,}000 \times 0.04 = 4{,}800\text{ in-flight streams}`,
                    note: 'With 100 HTTP/2 streams per persistent connection, 4,800 concurrent streams require only ~48–80 async worker pods across 3 AZs (not 4,800 OS threads!).',
                  },
                ]}
              />

              <MetricChart
                title="Capstone Case Studies: End-to-End Bottleneck Relief"
                defaultScale="linear"
                items={[
                  {
                    label: 'Dropbox FastCDC vs Fixed (1-byte prepend)',
                    sublabel: '96% WAN re-upload eliminated on 100 MB archive',
                    value: 96,
                    displayValue: '4 MB vs 100 MB (25× less)',
                    tone: 'ok',
                  },
                  {
                    label: 'Yjs Snapshot Compaction + GC',
                    sublabel: '120k tombstones folded into 14 KB checkpoint',
                    value: 99,
                    displayValue: '18 ms vs 1,450 ms open',
                    tone: 'teal',
                  },
                  {
                    label: 'P0_OTP Priority Lane Isolation',
                    sublabel: 'Protected from 10M P2 marketing blast',
                    value: 98,
                    displayValue: '420 ms vs 45 s OTP P99',
                    tone: 'accent',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through both steps of the <strong>Derivation</strong> to lock down the quantitative design numbers.
                In Step 1, 50M daily edits on 20 MB archives cost <code>1 PB/day</code> under fixed-offset chunking when
                headers shift; FastCDC isolates edits to one ~1 MB chunk, dropping daily WAN traffic to{' '}
                <code>50 TB/day</code> (<strong>95% saved</strong>, avoiding 950 TB/day of redundant S3 ingress and
                mobile egress). In Step 2, applying Little&apos;s Law (<code>L = λW</code>) to a <code>120,000/s</code>{' '}
                push burst with <code>40 ms</code> APNs/FCM round-trip latency yields <code>4,800</code> concurrent
                in-flight streams—served cleanly by ~48–80 async non-blocking worker pods (Go/Rust Tokio/Node) across 3
                AZs using under 200 MB of total RAM.
              </p>
              <p>
                Now inspect all three bars in the <strong>MetricChart</strong>: (1) Dropbox FastCDC eliminates 96% of
                re-uploads on a 100 MB 1-byte prepend (<code>4 MB vs 100 MB</code>, 25× less), (2) Yjs Snapshot
                Compaction + GC shrinks 120k tombstones into a 14 KB checkpoint (<code>18 ms vs 1,450 ms</code> cold
                open), and (3) <code>P0_OTP</code> lane isolation shields 2FA logins from 10M marketing blasts (
                <code>420 ms vs 45 s</code> OTP P99).
              </p>
            </>
          ),
        },
        {
          id: 'lab-sync-collab-notifications',
          title: 'Interactive Lab: FastCDC, CRDT Compaction & 100M-DAU Notification Storms',
          subtitle:
            'Run Predict -> Observe -> Explain (POE) across FastCDC boundary shifts, CRDT tombstone GC, P0/P2 priority isolation, and APNs/FCM backpressure containment',
          tag: 'Capstone · Interactive Lab',
          fragments: 0,
          takeaway:
            'Content-defined FastCDC stops boundary-shift re-uploads, CRDT snapshot GC bounds cold-open latency, and isolated P0 lanes + 410 pruning + TTL shedding contain push storms.',
          visual: <SyncCollabNotificationsLab />,
          notes: (
            <>
              <p>
                Work through all four presets inside <strong>SyncCollabNotificationsLab</strong> following the 4-step
                Predict → Observe → Explain (POE) cycle from Step 0 through Step 3, toggling between the broken and
                hardened configurations in Step 2:
              </p>
              <p>
                (1) <strong>FastCDC Boundary Shift</strong> compares Fixed 4 MB chunking (25/25 dirty chunks, 100 MB
                upload) against FastCDC rolling Gear hashing (1/25 dirty, 4 MB upload, 96% saved) after a 1-byte prepend.
                (2) <strong>CRDT Tombstones &amp; GC</strong> contrasts an uncompacted RGA/Yjs op-log (18.4 MB, 1,450 ms
                open) against Snapshot Compaction + GC (14 KB, 18 ms open). (3) <strong>100M-DAU Priority Lanes</strong>{' '}
                contrasts a shared FIFO queue (45,000 ms OTP P99 behind 10M promos) against isolated P0/P1/P2 lanes +
                frequency caps (420 ms OTP P99). (4) <strong>APNs/FCM Backpressure</strong> contrasts blind retries
                (280k req/s storm, 9% fresh) against CB + 410 token pruning + TTL shedding (28k req/s AIMD, 99.4% fresh).
              </p>
            </>
          ),
        },
        {
          id: 'chapter-10-capstone-synthesis-check',
          title: 'Retrieval Check: Chapter 10 & Full System Design Capstone Synthesis',
          subtitle: 'Synthesize CDC deduplication, CRDT compaction, and priority notification containment',
          tag: 'Check · Chapter 10 Capstone',
          fragments: 0,
          takeaway:
            'Cloud file sync relies on FastCDC + split metadata/S3 planes; collaborative workspaces pair ephemeral presence with compacted CRDT/OT logs; and 100M-DAU notifications require P0 lane isolation, dedup, 410 pruning, and TTL shedding.',
          visual: (
            <CheckQuestion
              scenario="You are reviewing three sibling platform designs before launch: (1) a desktop cloud sync client re-uploading entire 500 MB archives on 1-byte header edits, (2) a CRDT rich-text editor taking 3 seconds to open old docs, and (3) a notification pipeline whose 2FA OTPs time out whenever marketing runs a 10M push campaign."
              prompt="Which combined remediation fixes all three bottlenecks cleanly?"
              correctId="c"
              options={[
                {
                  id: 'a',
                  label: 'Use fixed 4 KB chunks in Postgres BYTEA, persist cursor frames in the CRDT log, and increase shared Kafka partitions',
                  detail: 'Explodes DB metadata, bloats CRDT logs faster, and still leaves OTPs stuck behind 10M promos inside shared partitions.',
                },
                {
                  id: 'b',
                  label: 'Switch cloud sync to LWW overwrites, replace CRDTs with 30 s HTTP polling, and apply marketing frequency caps to OTPs',
                  detail: 'Loses concurrent offline edits, breaks live editing UX, and locks users out of 2FA logins.',
                },
                {
                  id: 'c',
                  label: 'Adopt FastCDC (1–4 MB) + SHA-256 S3 blocks, run causally-stable CRDT snapshot compaction + ephemeral cursors, and isolate P0_OTP queues with 410 pruning & TTL shedding',
                  detail: 'Restores 95%+ dedup on shifted files, bounds CRDT cold-open latency, and shields OTPs from marketing blasts and dead-token retry storms.',
                },
                {
                  id: 'd',
                  label: 'Open one fresh TLS socket per APNs notification and retry HTTP 410/429 responses infinitely without backoff',
                  detail: 'Triggers TLS handshake floods and a positive-feedback push retry storm.',
                },
              ]}
              explanation="FastCDC isolates byte shifts to a single chunk without 4 KB metadata blowup; causally-stable CRDT snapshot compaction + unpersisted cursor ephemerals keep cold opens sub-50 ms; and isolated P0_OTP topics, frequency caps on P2 only, 410 token pruning, and TTL shedding protect critical OTP SLOs."
            />
          ),
          notes: (
            <>
              <p>
                Evaluate all four options carefully: Option <strong>(c)</strong> is the only combined architecture that
                resolves all three production bottlenecks cleanly—FastCDC (1–4 MB) + SHA-256 S3 blocks localize offset-0
                shifts without 4 KB index explosion; causally-stable CRDT snapshot compaction + unpersisted cursor
                ephemerals keep cold opens sub-50 ms; and isolated <code>P0_OTP</code> queues + 410 pruning + TTL
                shedding shield 2FA logins from marketing blasts and push retry storms.
              </p>
              <p>
                Meanwhile, option <strong>(a)</strong> explodes Postgres metadata, worsens CRDT bloat, and leaves OTPs
                starving inside shared Kafka partitions; option <strong>(b)</strong> drops concurrent edits via LWW,
                breaks live editing with 30 s polling, and locks users out of 2FA via promo caps; and option{' '}
                <strong>(d)</strong> causes TLS socket exhaustion and an infinite 410/429 retry avalanche.
                Congratulations on completing all <strong>10 chapters</strong> of the System Design track!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
