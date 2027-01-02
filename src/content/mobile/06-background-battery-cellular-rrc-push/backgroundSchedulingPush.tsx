import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';

function DozeVsIosSvg() {
  return (
    <svg
      viewBox="0 0 780 230"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Comparison timeline of Android Doze maintenance windows versus iOS background suspension and opportunistic BGTaskScheduler execution"
    >
      {/* Android Row */}
      <rect x="20" y="20" width="740" height="86" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="36" y="42" fontSize="12" fontWeight="700" fill="var(--ok)">Android Doze Mode (Screen Off + Stationary + Unplugged)</text>
      <rect x="36" y="54" width="120" height="36" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="96" y="76" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--accent)">Active / Idle</text>
      <rect x="162" y="54" width="135" height="36" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="229" y="76" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--danger)">Doze Sleep (1h)</text>
      <rect x="303" y="54" width="52" height="36" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="329" y="76" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">Win</text>
      <rect x="361" y="54" width="210" height="36" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="466" y="76" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--danger)">Deeper Doze (2h → 4h → 6h)</text>
      <rect x="577" y="54" width="52" height="36" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="603" y="76" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">Win</text>
      <rect x="635" y="54" width="110" height="36" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="690" y="76" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--danger)">Doze Sleep...</text>

      {/* iOS Row */}
      <rect x="20" y="124" width="740" height="86" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="36" y="146" fontSize="12" fontWeight="700" fill="var(--purple)">iOS App Suspension &amp; BGTaskScheduler (DAS Heuristic Engine)</text>
      <rect x="36" y="158" width="110" height="36" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="91" y="180" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--accent)">Foreground</text>
      <rect x="152" y="158" width="70" height="36" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="187" y="180" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--warn)">~30s grace</text>
      <rect x="228" y="158" width="215" height="36" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="335" y="180" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--purple)">Suspended (CPU frozen)</text>
      <rect x="449" y="158" width="90" height="36" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="494" y="180" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--teal)">BGTask ~30s</text>
      <rect x="545" y="158" width="200" height="36" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="645" y="180" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--purple)">Suspended / Jetsam kill OK</text>
    </svg>
  );
}

export const backgroundSchedulingPushTopic: Topic = {
  id: 'background-scheduling-push',
  number: '6.2',
  title: 'Background Execution, OS Governors & Push Budgets',
  summary:
    'How Android Doze, App Standby Buckets, and WorkManager compare with iOS suspension and BGTaskScheduler, how APNs/FCM share one persistent socket, and Staff battery triage with Perfetto and dumpsys.',
  status: 'ready',
  sections: [
    {
      id: 'os-power-governors',
      number: '6.2.1',
      title: 'OS Power Governors: Android Doze vs. iOS Suspension',
      depth: 'concept',
      summary:
        'Why modern mobile OSes aggressively freeze apps in the background and how Standby Buckets / DAS allocate execution.',
      terms: ['Doze Mode', 'Maintenance Window', 'App Standby Buckets', 'iOS Suspension', 'Jetsam'],
      slides: [
        {
          id: 'governor-primer',
          title: 'The Core Rule: Your App Does Not Own the Background',
          subtitle: 'Both Android and iOS trade app autonomy for predictable all-day battery life',
          tag: 'Primer',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Why OSes Coalesce Every App Together</div>
                <p style={{ fontSize: '0.84rem', margin: 0, lineHeight: 1.55 }}>
                  Imagine 80 installed apps each running their own 15-minute sync timer independently. On average, the cellular radio wakes up every <strong>11 seconds</strong> — killing the battery before lunch! Both Android and iOS act as a <strong>central traffic cop</strong> that holds all apps asleep and opens brief shared windows where everyone syncs on <em>one</em> radio ramp + tail.
                </p>
              </div>
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">OS Governor Vocabulary Primer</div>
                  <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.5rem' }}>
                    <div style={{ fontSize: '0.81rem' }}><strong>Doze Mode (Android):</strong> Progressive deep sleep when screen is off, unplugged, and stationary; defers jobs, alarms, and network.</div>
                    <div style={{ fontSize: '0.81rem' }}><strong>Maintenance Window:</strong> Brief burst where Doze lets all deferred background work run together over one modem wakeup.</div>
                    <div style={{ fontSize: '0.81rem' }}><strong>App Standby Buckets:</strong> Android throttles jobs based on how often you open an app (<em>Active → Working Set → Frequent → Rare → Restricted</em>).</div>
                    <div style={{ fontSize: '0.81rem' }}><strong>Suspension &amp; Jetsam (iOS):</strong> Background apps are frozen in RAM (~30s grace). If memory pressure spikes, Jetsam kills suspended apps with no warning.</div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Treat background execution as a <em>best-effort privilege</em> granted by the OS — never a guaranteed daemon. Always persist critical state locally before moving to the background so sudden termination loses zero user data.
            </p>
          ),
        },
        {
          id: 'doze-vs-ios-diagram',
          title: 'Side-by-Side: Android Doze vs. iOS BGTaskScheduler',
          subtitle: 'Notice the lengthening sleep gaps on Android and heuristic windows on iOS',
          tag: 'Diagram',
          visual: <DozeVsIosSvg />,
          notes: (
            <p>
              On iOS, Apple&apos;s internal <strong>DAS (Duet Activity Scheduler)</strong> predicts when the user typically unlocks the phone, checks battery level, thermal state, Low Power Mode, and charging status before ever launching your <code>BGAppRefreshTask</code>. It is completely normal for a task with <code>earliestBeginDate = +15 min</code> to run 3 hours later or only while plugged in overnight.
            </p>
          ),
        },
        {
          id: 'standby-bucket-trace',
          title: 'Android App Standby Bucket Throttling',
          subtitle: 'How user engagement directly shrinks your background job quota',
          tag: 'Trace',
          visual: (
            <StateTrace
              title="App Standby Bucket Progression (Unopened App)"
              columns={['Policy Field', 'Current Budget', 'Change']}
              steps={[
                { label: 'Active', summary: 'User opened app recently or app has active foreground service.', state: { 'Bucket': 'ACTIVE', 'Jobs / Day': 'Unlimited (subject to Doze)', 'Alarm Min Interval': 'Normal', 'Network': 'Unrestricted' }, status: 'ok' },
                { label: 'Working Set', summary: 'Used daily but not currently foreground.', state: { 'Bucket': 'WORKING_SET', 'Jobs / Day': 'Up to ~12 (2h spacing)', 'Alarm Min Interval': '2 h', 'Network': 'Deferred slightly' }, status: 'normal' },
                { label: 'Rare', summary: 'Not opened for several days.', state: { 'Bucket': 'RARE', 'Jobs / Day': 'Once per 24 h', 'Alarm Min Interval': '24 h', 'Network': 'Heavily throttled' }, status: 'normal' },
                { label: 'Restricted', summary: 'Severe battery drain detected or unused for weeks.', state: { 'Bucket': 'RESTRICTED', 'Jobs / Day': '1 batch/day (10 min cap)', 'Alarm Min Interval': '1× per day', 'Network': 'Blocked except push' }, status: 'fault' },
              ]}
            />
          ),
          notes: (
            <p>
              If users report &ldquo;your reminders or offline sync stop working after a week of not opening the app,&rdquo; Android&apos;s <code>RARE</code> / <code>RESTRICTED</code> buckets (or OEM killers on Xiaomi/Samsung/Huawei devices) are usually the culprit.
            </p>
          ),
        },
      ],
    },
    {
      id: 'workmanager-bgtask',
      number: '6.2.2',
      title: 'WorkManager vs. BGTaskScheduler Mechanics',
      depth: 'mechanism',
      summary:
        'Constraint-driven scheduling, exponential backoff, out-of-process downloads via NSURLSession, and exact-time anti-patterns.',
      terms: ['WorkManager', 'BGAppRefreshTask', 'BGProcessingTask', 'NSURLSession', 'Expedited Job'],
      slides: [
        {
          id: 'scheduler-comparison',
          title: 'Mapping Background Use Cases to the Right OS API',
          subtitle: 'Picking the wrong API causes silent cancellation or App Store / Play Store rejection',
          tag: 'Comparison',
          visual: (
            <div className="panel-box" style={{ overflowX: 'auto' }}>
              <table className="state-trace-table">
                <thead>
                  <tr>
                    <th>Use Case</th>
                    <th>Android API</th>
                    <th>iOS API</th>
                    <th>Typical Runtime</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Short periodic feed sync</td>
                    <td><code>WorkManager</code> (Periodic, min 15m)</td>
                    <td><code>BGAppRefreshTask</code></td>
                    <td>~30 s window</td>
                  </tr>
                  <tr>
                    <td>Heavy DB cleanup / ML index</td>
                    <td><code>WorkManager</code> (charging + idle)</td>
                    <td><code>BGProcessingTask</code> (power/net)</td>
                    <td>Several minutes (plugged in)</td>
                  </tr>
                  <tr>
                    <td>Large file upload / download</td>
                    <td><code>WorkManager</code> / User-Initiated Data Transfer</td>
                    <td>Background <code>URLSession</code> (out-of-proc)</td>
                    <td>Managed by OS daemon</td>
                  </tr>
                  <tr>
                    <td>Finish saving on exit</td>
                    <td><code>WorkManager</code> expedited job</td>
                    <td><code>beginBackgroundTask</code></td>
                    <td>~30 s grace</td>
                  </tr>
                  <tr>
                    <td>Real-time alarm / call</td>
                    <td><code>AlarmManager</code> exact + FCM high</td>
                    <td>PushKit VoIP / <code>UNNotification</code></td>
                    <td>Immediate wakeup</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ),
          notes: (
            <p>
              <strong>Pro tip on iOS large uploads:</strong> Never run a 200 MB video upload inside a standard <code>BGProcessingTask</code> or foreground <code>URLSession</code>. Hand it to a <strong>background <code>URLSession</code></strong>: the OS transfers the bytes in a separate system daemon (<code>nsurlsessiond</code>) even while your app is suspended or killed, and wakes you once finished!
            </p>
          ),
        },
        {
          id: 'scheduler-backoff-py',
          title: 'Exponential Backoff & Constraint-Aware Retry Logic',
          subtitle: 'Simulating safe jittered retry scheduling for offline outbox workers',
          tag: 'Code',
          visual: (
            <CodeWalkthrough
              title="Jittered Exponential Backoff for WorkManager / BGTask"
              filename="sync_backoff.py"
              language="python"
              code={`import random

def next_retry_delay_s(attempt: int, base_s: float = 30.0, cap_s: float = 3600.0) -> float:
    # Grow exponentially: 30s, 60s, 120s, 240s, ... capped at 1 hour
    exp_ceiling = min(cap_s, base_s * (2 ** attempt))
    # Full jitter spreads retries across the window to prevent storms
    return random.uniform(0.5 * exp_ceiling, exp_ceiling)

for i in range(6):
    print(f"attempt={i} -> wait ~{next_retry_delay_s(i):.0f}s")`}
              steps={[
                { title: 'Base & Cap Bounds', lines: [3, 5], explanation: 'WorkManager enforces a minimum backoff of 10s (recommended 30s). Capping at 3,600s keeps retrying softly during prolonged outages.', tag: 'BOUNDS' },
                { title: 'Jitter Anti-Storm', lines: [6, 7], explanation: 'When a backend outage recovers, randomized jitter prevents 1M phones from slamming the API in the exact same second and re-killing it.', tag: 'STABILITY' },
                { title: 'Retry Budget Curve', lines: [9, 10], explanation: 'Across 6 failed attempts the worker sleeps ~30s → 1m → 2m → 4m → 8m → 16m, saving cellular battery during dead zones.', tag: 'BATTERY' },
              ]}
            />
          ),
          notes: (
            <p>
              Also attach <strong>OS-level constraints</strong> (<code>NetworkType.CONNECTED</code>, optional <code>UNMETERED</code> / <code>requiresCharging</code>) rather than polling &ldquo;is Wi-Fi up yet?&rdquo; inside your own worker code. Let the OS hold the job dormant until hardware confirms the constraint holds!
            </p>
          ),
        },
        {
          id: 'scheduler-check',
          title: 'Retrieval Check: Choosing Background APIs',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="You need to reliably upload a 150 MB user video on iOS even after the user locks their phone and swipes away or the OS suspends your app. Which mechanism fits best?"
              options={[
                { id: 'a', label: 'A repeating Timer firing every 5 seconds inside ViewController' },
                { id: 'b', label: 'A busy-wait spin loop inside beginBackgroundTask' },
                { id: 'c', label: 'Silent APNs push messages sent every 30 seconds to keep the app awake' },
                { id: 'd', label: 'A background URLSession configuration managed by the OS nsurlsessiond daemon' },
              ]}
              correctId="d"
              explanation="Background URLSession delegates the socket transfer out-of-process to nsurlsessiond, which handles Wi-Fi/5G transitions, retries, and wakes your app on completion without burning app CPU."
            />
          ),
          notes: (
            <p>
              Note one subtlety: if the user <em>force-quits</em> the app from the iOS App Switcher, iOS pauses background tasks and stops delivering silent pushes until the user relaunches it — whereas background <code>URLSession</code> transfers are suspended too (user-initiated explicit kill signals intent to stop).
            </p>
          ),
        },
      ],
    },
    {
      id: 'apns-fcm-push',
      number: '6.2.3',
      title: 'APNs & FCM Push Architecture & Wakeup Budgets',
      depth: 'internals',
      summary:
        'Why 80 apps share one persistent encrypted push socket, silent vs. alert push priority rules, throttling budgets, and E2EE notification service extensions.',
      terms: ['APNs', 'FCM', 'Silent Push', 'apns-priority', 'High Priority FCM', 'Notification Service Extension'],
      slides: [
        {
          id: 'push-primer',
          title: 'Why Push Beats Polling: One Shared Modem Socket',
          subtitle: 'Every app piggybacks on a single OS-managed TCP/QUIC connection to Apple or Google',
          tag: 'Primer',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">The Shared Push Multiplexer</div>
                <p style={{ fontSize: '0.84rem', margin: 0, lineHeight: 1.55 }}>
                  Keeping 50 separate app WebSockets alive overnight destroys battery because each socket has its own keepalive ping. Instead, the OS holds <strong>one single persistent connection</strong> to <strong>APNs</strong> (Apple) or <strong>FCM</strong> (Google). Every app&apos;s server sends notifications through that gateway — zero idle polling!
                </p>
              </div>
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Push Delivery Vocabulary</div>
                  <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.5rem' }}>
                    <div style={{ fontSize: '0.81rem' }}><strong>Device Token:</strong> Opaque rotating address issued by APNs/FCM identifying one app install on one device.</div>
                    <div style={{ fontSize: '0.81rem' }}><strong>Alert Push (priority 10):</strong> User-visible banner/sound; wakes device promptly (even in Doze on FCM <em>high</em>).</div>
                    <div style={{ fontSize: '0.81rem' }}><strong>Silent / Background Push (priority 5):</strong> <code>content-available: 1</code>; wakes app invisibly to fetch deltas — strictly throttled!</div>
                    <div style={{ fontSize: '0.81rem' }}><strong>Collapse ID / Key:</strong> Deduplicates queued updates (e.g. 12 &ldquo;new price&rdquo; pushes collapse to 1 latest payload while offline).</div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Both Apple and Google actively police push abuse: sending <strong>high-priority FCM</strong> pushes that fail to display a visible notification causes Android to automatically <em>deprioritize</em> your app&apos;s quota! Similarly, Apple documents that silent pushes are capped at roughly <strong>2–3 per hour</strong> and skipped completely in Low Power Mode.
            </p>
          ),
        },
        {
          id: 'push-sequence',
          title: 'End-to-End Push Delivery & Service Extension Decryption',
          subtitle: 'How E2EE apps decrypt messages safely without keeping the main app running',
          tag: 'Sequence',
          visual: (
            <SequenceDiagram
              title="APNs / FCM Push Pipeline (with Notification Service Extension)"
              actors={[
                { id: 'be', label: 'App Server', sublabel: 'HTTP/2 + JWT' },
                { id: 'gw', label: 'APNs / FCM', sublabel: 'Gateway' },
                { id: 'os', label: 'OS Pushd', sublabel: '1 shared socket' },
                { id: 'ext', label: 'Service Ext', sublabel: '~30s sandbox' },
              ]}
              steps={[
                { from: 'be', to: 'gw', label: 'POST /3/device/<token> (encrypted blob, collapse-id)', detail: 'Server sends end-to-end encrypted ciphertext + apns-priority=10 + mutable-content=1.', cost: '35 ms' },
                { from: 'gw', to: 'os', label: 'Deliver over persistent multiplexed TLS link', detail: 'Coalesced with other apps if device radio is sleeping; respects collapse-id.', cost: '50–800 ms' },
                { from: 'os', to: 'ext', label: 'Spawn lightweight NotificationServiceExtension', detail: 'Main app stays cold! Extension reads ratcheted key from AfterFirstUnlock Keychain.', cost: '40 ms' },
                { from: 'ext', to: 'ext', label: 'Decrypt ciphertext & write msg to shared SQLite WAL', detail: 'Uses App Group container so opening the notification renders immediately.', cost: '8 ms' },
                { from: 'ext', to: 'os', label: 'Return rich title/body (before 30s timeout)', detail: 'If extension times out or crashes, OS displays fallback payload ("New encrypted message").', kind: 'return' },
              ]}
            />
          ),
          notes: (
            <p>
              <strong>Crucial engineering invariant:</strong> Push delivery is <strong>at-most-once best-effort</strong>, NOT a guaranteed message bus! Users can revoke notification permission, tokens rotate, and collapse keys drop intermediate events. Always treat push as a <em>&ldquo;wake up and pull your monotonic delta cursor&rdquo;</em> nudge rather than the authoritative state channel.
            </p>
          ),
        },
        {
          id: 'push-budget-check',
          title: 'Retrieval Check: Silent Push Throttling',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="A news app sends silent background pushes (apns-priority=5, content-available=1) every 3 minutes to keep headlines warm. On real user iPhones, headlines are often 4+ hours stale. Why?"
              options={[
                { id: 'a', label: 'HTTP/2 headers drop every silent push after midnight' },
                { id: 'b', label: 'iOS forbids sending JSON larger than 64 bytes over APNs' },
                { id: 'c', label: 'APNs and DAS aggressively throttle silent pushes (typically ~2–3/hr max) and defer them under low battery or Low Power Mode' },
                { id: 'd', label: 'SQLite WAL locks out the APNs system daemon during cellular handoff' },
              ]}
              correctId="c"
              explanation="Silent pushes are opportunistic and strictly budgeted (~2–3 per hour, never guaranteed). Exceeding the budget causes iOS to coalesce and drop pushes silently. Use visible pushes only for user-relevant alerts, and pull delta feeds on foreground open + opportunistic BGAppRefreshTask."
            />
          ),
          notes: (
            <p>
              When designing real-time feeds, combine three layers: (1) foreground delta pull on app resume, (2) WebSocket/gRPC stream <em>only while the app is open on screen</em>, and (3) rate-limited push nudges when closed.
            </p>
          ),
        },
      ],
    },
    {
      id: 'battery-triage-sota',
      number: '6.2.4',
      title: 'Staff Battery Triage: dumpsys, Perfetto & 2025–2026 Limits',
      depth: 'sota',
      summary:
        'Hands-on diagnostic commands to catch runaway wake locks, unbatched network jobs, and excessive alarms before release.',
      terms: ['dumpsys batterystats', 'Perfetto', 'MetricKit', 'Wake Lock', 'BGContinuedProcessingTask'],
      slides: [
        {
          id: 'battery-cli-walkthrough',
          title: 'Diagnosing Battery Regressions Locally with adb',
          subtitle: 'Exact commands to simulate Doze, force buckets, and inspect radio wakeup attribution',
          tag: 'Code',
          visual: (
            <CodeWalkthrough
              title="Android Doze, Standby & Battery Stats CLI"
              filename="battery_triage.sh"
              language="bash"
              code={`# 1. Reset counters before running a 10-min repro scenario
adb shell dumpsys batterystats --reset

# 2. Force device into Doze (unplug simulation)
adb shell dumpsys battery unplug
adb shell dumpsys deviceidle force-idle

# 3. Test your app under the strictest Standby Bucket
adb shell am set-standby-bucket com.example.app restricted

# 4. Inspect wake locks, alarms & cellular radio time
adb shell dumpsys batterystats com.example.app | head -n 60

# 5. Restore normal state after testing
adb shell dumpsys deviceidle unforce
adb shell dumpsys battery reset`}
              steps={[
                { title: 'Clean Baseline', lines: [1, 2], explanation: 'Resetting stats isolates your test run so overnight idle drain does not pollute measurements.', tag: 'SETUP' },
                { title: 'Simulate Doze', lines: [4, 6], explanation: 'USB debugging keeps the battery charging, which disables Doze! Unplugging virtually + force-idle reveals real overnight failures.', tag: 'REPRO' },
                { title: 'Test Restricted Bucket', lines: [8, 9], explanation: 'Reproduces what happens to users who haven\'t opened your app in weeks.', tag: 'EDGE CASE' },
                { title: 'Attribution Report', lines: [11, 12], explanation: 'Check Mobile Radio Active time, Partial Wakelocks, and Alarm Wakeups per hour — then capture a full Perfetto trace for stack attribution.', tag: 'DIAGNOSE' },
                { title: 'Clean Restore', lines: [14, 16], explanation: 'Always unforce idle and reset battery state so subsequent UI tests behave normally.', tag: 'CLEANUP' },
              ]}
            />
          ),
          notes: (
            <p>
              On iOS, pair Xcode <strong>Energy Organizer / MetricKit</strong> (<code>MXMetricPayload</code>) with real-device Instruments Energy Log traces. Track <code>cellularCondition</code>, <code>cpuTime</code> while backgrounded, and background exit counts (<code>backgroundTaskAssertionTimeoutCount</code>) across every release train!
            </p>
          ),
        },
        {
          id: 'battery-sota-callouts',
          title: 'Modern Platform Trends (2024–2026)',
          tag: 'SOTA 2026',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Callout kind="research" title="Android 15–16 & iOS 26 Background Tightenings">
                Android strictly caps foreground-service <code>dataSync</code> runtime (6 hours in a 24h window) and encourages <code>JobScheduler</code> User-Initiated Data Transfers for visible uploads. iOS introduces progress-tracked continued processing tasks (<code>BGContinuedProcessingTask</code>) so heavy user-initiated exports run safely with transparent system UI instead of silent background hacks.
              </Callout>
              <Callout kind="invariant" title="Release-Gate Battery SLOs">
                Healthy production targets: <strong>&lt; 1% background battery/hr</strong> on cellular, <strong>&lt; 5 network wakeups/hr</strong> while backgrounded, <strong>0 leaked partial wake locks &gt; 60s</strong>, and <strong>&lt; 0.1% watchdog kills</strong>.
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Catching one runaway 10-second polling bug before shipping a 100% rollout routinely saves millions of user phone-battery hours and protects your app from automated OS &ldquo;High Background Battery Usage&rdquo; warning prompts!
            </p>
          ),
        },
      ],
    },
  ],
};
