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
                Notice also the <strong>User Preference &amp; Device Token Cache</strong> sizing: 100M users × 2 devices
                × ~250 B = ~50 GB across a sharded Redis/Dynamo cluster, serving preference/token lookups in &lt; 2 ms
                without hitting PostgreSQL on every fan-out!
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
                For <strong>template rendering &amp; localization</strong>, keep templates versioned in a fast in-memory
                CDN/S3 cache inside the worker so rendering 100k pushes/sec never queries a template SQL table.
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
                Notice why <strong>TTL shedding</strong> (<code>if now &gt; event.expires_at: drop_and_metric()</code>) is
                a massive reliability lever during push storms: dropping expired flash-sale or breaking-news notifications
                after 5 minutes both protects user trust and drains backlog instantaneously so fresh alerts recover.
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
                Notice how cleanly <strong>async non-blocking I/O</strong> (Go goroutines / Rust Tokio / Node libuv)
                pairs with HTTP/2 multiplexing in notification workers: 4,800 concurrent APNs/FCM streams consume under
                200 MB of total RAM across a small stateless fleet!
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
                Walk through all 4 presets starting at Step 0 (Predict), and toggle between broken and hardened modes in
                Step 2 to confirm every quantitative metric.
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
                Congratulations on completing all <strong>10 chapters</strong> of the System Design track—from the 7-Step
                Design Framework, Tail-Latency Math, Schema Evolution &amp; Caching, Async Workflows, Shuffle-Sharded
                Cells, and Multi-Tenant SaaS Gateways &amp; AI TPM Metering through all <strong>11 End-to-End Staff/Principal
                Flagship Case Studies</strong>!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
