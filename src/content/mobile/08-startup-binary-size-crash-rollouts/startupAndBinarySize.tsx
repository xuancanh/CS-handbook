import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MetricChart,
  SequenceDiagram,
} from '@/primitives';

function ColdStartTimelineSvg() {
  return (
    <svg
      viewBox="0 0 780 210"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Comparison timeline of iOS dyld4 cold start phases and Android Zygote/ART cold start phases up to TTID and TTFD"
    >
      {/* iOS */}
      <rect x="18" y="18" width="744" height="78" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="34" y="40" fontSize="11.5" fontWeight="700" fill="var(--accent)">iOS Cold Launch (dyld4 → First Frame)</text>
      <rect x="34" y="50" width="128" height="32" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="98" y="70" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">dyld4 closure</text>
      <rect x="166" y="50" width="112" height="32" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="222" y="70" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--purple)">+load / inits</text>
      <rect x="282" y="50" width="136" height="32" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="350" y="70" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--warn)">didFinishLaunch</text>
      <rect x="422" y="50" width="124" height="32" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="484" y="70" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">CA commit (TTID)</text>
      <rect x="550" y="50" width="196" height="32" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="648" y="70" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--teal)">Async data ready (TTFD)</text>

      {/* Android */}
      <rect x="18" y="114" width="744" height="78" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="34" y="136" fontSize="11.5" fontWeight="700" fill="var(--ok)">Android Cold Launch (Zygote → Choreographer Frame)</text>
      <rect x="34" y="146" width="106" height="32" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="87" y="166" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">Zygote fork</text>
      <rect x="144" y="146" width="146" height="32" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="217" y="166" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--purple)">ART + DEX profile</text>
      <rect x="294" y="146" width="132" height="32" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="360" y="166" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--warn)">Providers/App.on</text>
      <rect x="430" y="146" width="124" height="32" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="492" y="166" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">First draw (TTID)</text>
      <rect x="558" y="146" width="188" height="32" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="652" y="166" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--teal)">reportFullyDrawn (TTFD)</text>
    </svg>
  );
}

function BinaryAnatomySvg() {
  return (
    <svg
      viewBox="0 0 780 185"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Side-by-side internal anatomy of an iOS .ipa archive and an Android App Bundle .aab producing split APKs"
    >
      {/* IPA */}
      <rect x="20" y="20" width="356" height="145" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="198" y="46" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--accent)">iOS .ipa (App Store Thinning)</text>
      <rect x="38" y="58" width="154" height="40" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="115" y="76" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text)">Mach-O Executable</text>
      <text x="115" y="90" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">arm64 · FairPlay enc</text>
      <rect x="204" y="58" width="154" height="40" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="281" y="76" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text)">Assets.car</text>
      <text x="281" y="90" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">@2x/@3x sliced GPU</text>
      <rect x="38" y="108" width="320" height="40" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="198" y="126" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text)">Frameworks/*.framework + Info.plist + lproj</text>
      <text x="198" y="140" textAnchor="middle" fontSize="9" fill="var(--text-muted)">Dynamic libs slow dyld launch — prefer static linking!</text>

      {/* AAB / Split APK */}
      <rect x="404" y="20" width="356" height="145" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="582" y="46" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ok)">Android .aab → Split APKs</text>
      <rect x="422" y="58" width="154" height="40" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="499" y="76" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text)">classes*.dex</text>
      <text x="499" y="90" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">R8 shrunk bytecode</text>
      <rect x="588" y="58" width="154" height="40" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="665" y="76" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text)">lib/arm64-v8a/*.so</text>
      <text x="665" y="90" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">ABI-split native libs</text>
      <rect x="422" y="108" width="320" height="40" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="582" y="126" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text)">resources.arsc + res/ + assets/ + baseline.prof</text>
      <text x="582" y="140" textAnchor="middle" fontSize="9" fill="var(--text-muted)">Play strips unused languages, DPIs, and x86 ABIs</text>
    </svg>
  );
}

export const startupAndBinarySizeTopic: Topic = {
  id: 'startup-and-binary-size',
  number: '8.1',
  title: 'Cold Starts, Baseline Profiles & Binary Sizing',
  summary:
    'Cold vs. warm vs. hot start taxonomy, iOS dyld4 launch closures and static initializer budgets, Android ART/R8/Baseline Profiles, and shrinking .ipa / .aab payloads.',
  status: 'ready',
  sections: [
    {
      id: 'startup-primer',
      number: '8.1.1',
      title: 'Cold, Warm & Hot Starts: Measuring TTID & TTFD',
      depth: 'concept',
      summary:
        'Vocabulary primer, dual iOS/Android cold-start timeline SVG, worked latency budget sum, and platform vitals thresholds.',
      terms: ['Cold Start', 'Warm Start', 'TTID', 'TTFD', 'dyld4', 'Zygote', 'ART'],
      slides: [
        {
          id: 'start-primer',
          title: 'First Impressions Happen in the First 500 Milliseconds',
          subtitle: 'Every tap on your home-screen icon races the OS watchdog and human impatience',
          tag: 'Primer',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-3">
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>Cold Start</div>
                  <p style={{ fontSize: '0.8rem', margin: 0 }}>Process is NOT in RAM. OS forks a fresh process, loads binaries, runs initializers, and draws frame 1.</p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>Warm Start</div>
                  <p style={{ fontSize: '0.8rem', margin: 0 }}>Process exists, or activity/UI hierarchy was evicted and must be recreated without reloading dynamic libs.</p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Hot Start</div>
                  <p style={{ fontSize: '0.8rem', margin: 0 }}>App is already suspended in memory; OS simply brings its window back to the foreground (&lt; 100 ms).</p>
                </div>
              </div>
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Measurement Vocabulary Primer</div>
                  <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.5rem' }}>
                    <div style={{ fontSize: '0.81rem' }}><strong>TTID (Time to Initial Display):</strong> Icon tap → very first rendered frame (even a skeleton/spinner).</div>
                    <div style={{ fontSize: '0.81rem' }}><strong>TTFD (Time to Full Display):</strong> Icon tap → screen is hydrated with usable content and interactive.</div>
                    <div style={{ fontSize: '0.81rem' }}><strong>dyld4 (iOS):</strong> Apple&apos;s dynamic linker that maps Mach-O binaries and resolves symbols before <code>main()</code> runs.</div>
                    <div style={{ fontSize: '0.81rem' }}><strong>Zygote &amp; ART (Android):</strong> Pre-warmed template process forked for every app; ART executes/AOT-compiles DEX bytecode.</div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              <strong>Two startup metrics, two distinct jobs:</strong> <code>TTID</code> measures how fast your app visually responds (avoiding a dead white screen). <code>TTFD</code> captures whether a local-first cache or fast skeleton-to-data pipeline actually makes the app <em>useful</em> quickly!
            </p>
          ),
        },
        {
          id: 'start-timeline-svg',
          title: 'Dual Cold-Launch Pipeline: iOS vs. Android',
          subtitle: 'Notice how pre-main() / pre-Activity work silently eats half the budget',
          tag: 'Diagram',
          visual: <ColdStartTimelineSvg />,
          notes: (
            <p>
              Most teams only put a stopwatch inside <code>didFinishLaunching</code> or <code>MainActivity.onCreate()</code> — completely missing the huge <strong>pre-main()</strong> (dyld4 + <code>+load</code>) and <strong>ContentProvider</strong> phases that run <em>before</em> your app code even starts!
            </p>
          ),
        },
        {
          id: 'start-worked-budget',
          title: 'Worked Example: How a Fast App Drifts to 1,420 ms',
          subtitle: 'Death by a thousand 150 ms SDK initializers on the main thread',
          tag: 'Worked Example',
          visual: (
            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="panel-box-title">Unoptimized Android Cold Launch (Mid-Range Phone)</div>
              <table className="state-trace-table">
                <thead>
                  <tr>
                    <th>Phase</th>
                    <th>Time (ms)</th>
                    <th>Why So Slow?</th>
                    <th>Staff Fix</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>Zygote fork</td><td className="mono">65 ms</td><td>Fixed OS baseline</td><td>Cannot skip</td></tr>
                  <tr className="state-trace-row fault"><td>ART bytecode interpret</td><td className="mono">340 ms</td><td>No Baseline Profile shipped</td><td>Add Baseline Profile (→ ~50 ms)</td></tr>
                  <tr className="state-trace-row fault"><td>6 eager ContentProviders</td><td className="mono">290 ms</td><td>Analytics, Ads, Crash, DI init sync</td><td>App Startup / lazy background</td></tr>
                  <tr><td>Splash + XML layout inflate</td><td className="mono">285 ms</td><td>Deep nested view hierarchy</td><td>Flatten / Compose + R8</td></tr>
                  <tr><td>Local DB open (PBKDF2!)</td><td className="mono">210 ms</td><td>Passphrase KDF instead of raw key</td><td>Keystore raw 32 B key (→ 2 ms)</td></tr>
                  <tr><td>First frame raster</td><td className="mono">230 ms</td><td>Unoptimized assets/fonts</td><td>Subset fonts &amp; preload</td></tr>
                  <tr className="state-trace-row changed"><td><strong>Total TTID</strong></td><td className="mono" style={{ color: 'var(--danger)', fontWeight: 700 }}><strong>1,420 ms</strong></td><td><strong>Nearly 3× budget!</strong></td><td><strong>Fixable → ~380 ms!</strong></td></tr>
                </tbody>
              </table>
            </div>
          ),
          notes: (
            <p>
              Every single third-party SDK loves putting auto-init hooks into <code>ContentProvider</code> (Android) or <code>+load</code> (iOS). Left unchecked for a year, those invisible hooks silently triple cold-start latency.
            </p>
          ),
        },
        {
          id: 'start-vitals-chart',
          title: 'Industry & Store Vitals Startup Targets',
          tag: 'Benchmarks',
          visual: (
            <MetricChart
              title="Cold-Start Latency Thresholds (ms, lower is better)"
              defaultScale="linear"
              items={[
                { label: 'Best-in-class target (TTID)', sublabel: 'Instant-feeling consumer app', value: 400, displayValue: '400 ms', tone: 'ok' },
                { label: 'Ideal mobile cold-start budget', sublabel: 'Internal SLO p50', value: 500, displayValue: '500 ms', tone: 'ok' },
                { label: 'Play Vitals "Excessive Cold Start"', sublabel: 'Warning threshold triggers ranking risk', value: 5000, displayValue: '5,000 ms', tone: 'danger' },
                { label: 'iOS Launch Watchdog (0x8badf00d)', sublabel: 'OS hard-kills foreground launch!', value: 20000, displayValue: '20,000 ms', tone: 'danger' },
              ]}
              footnote="Google Play also defines Warm start excessive ≥ 2,000 ms and Hot start excessive ≥ 1,500 ms."
            />
          ),
          notes: (
            <p>
              Keep cold start <strong>p50 ≤ 500 ms</strong> and <strong>p90 ≤ 1,200 ms</strong> on representative mid-range hardware (not just the newest flagship phone in your office!).
            </p>
          ),
        },
        {
          id: 'start-check-1',
          title: 'Retrieval Check: TTID vs. TTFD',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Which metric captures the time from app icon tap until the screen displays real usable content rather than an empty loading skeleton?"
              options={[
                { id: 'a', label: 'Time to Initial Display (TTID)' },
                { id: 'b', label: 'Mach-O dyld4 rebase latency' },
                { id: 'c', label: 'Time to Full Display (TTFD)' },
                { id: 'd', label: 'RRC inactivity tail duration' },
              ]}
              correctId="c"
              explanation="TTID fires on the very first rendered frame (often a splash or skeleton). TTFD fires only once your app calls reportFullyDrawn() (Android) or marks content-ready telemetry (iOS) after local cache/network data hydrates."
            />
          ),
          notes: (
            <p>
              Tracking <em>both</em> prevents gaming the metric: hiding a slow database query behind a quick fake spinner improves TTID while leaving TTFD terrible!
            </p>
          ),
        },
      ],
    },
    {
      id: 'ios-dyld4',
      number: '8.1.2',
      title: 'iOS dyld4 Launch Closures & Static Initializer Budgets',
      depth: 'mechanism',
      summary:
        'How dyld4 precomputes launch closures, why dynamic frameworks explode rebase/bind work, and auditing +load and Swift metadata.',
      terms: ['dyld4', 'Launch Closure', 'Mach-O', 'Rebase / Bind', '+load', 'Static Linking'],
      slides: [
        {
          id: 'dyld4-sequence',
          title: 'Inside iOS Pre-main(): dyld4 Launch Sequence',
          subtitle: 'Every extra dynamic .framework adds disk page-ins and symbol fixups',
          tag: 'Sequence',
          visual: (
            <SequenceDiagram
              title="What Happens Before main() Executes on iOS"
              actors={[
                { id: 'xnu', label: 'XNU Kernel', sublabel: 'execve' },
                { id: 'dyld', label: 'dyld4', sublabel: 'Launch Closure' },
                { id: 'objc', label: 'Obj-C / Swift', sublabel: 'Runtime' },
                { id: 'main', label: 'App main()', sublabel: 'Your code' },
              ]}
              steps={[
                { from: 'xnu', to: 'dyld', label: 'Map main Mach-O & jump to dyld4', detail: 'Applies ASLR random load slide for security.', cost: '10 ms' },
                { from: 'dyld', to: 'dyld', label: 'Open cached Launch Closure (dyld4)', detail: 'Precomputed dependency graph & symbol offsets skip slow recursive string hashing.', cost: '25 ms' },
                { from: 'dyld', to: 'dyld', label: 'Load dylibs + chain-fixup Rebases/Binds', detail: 'Cost scales with count of non-system dynamic frameworks (keep <= ~6 if possible!).', cost: '30–250 ms' },
                { from: 'dyld', to: 'objc', label: 'Register Obj-C classes & run +load / __mod_init_func', detail: 'Every +load method runs eagerly on main thread BEFORE main()!', kind: 'fault' },
                { from: 'objc', to: 'main', label: 'Enter UIApplicationMain / SwiftUI App', detail: 'Your startup timer finally begins — after pre-main() already finished.', kind: 'return' },
              ]}
            />
          ),
          notes: (
            <p>
              <strong>Quick iOS win:</strong> Measure pre-main() directly in Xcode by setting environment variable <code>DYLD_PRINT_STATISTICS=1</code> (or Instruments <strong>App Launch</strong> template). Converting 25 small internal dynamic frameworks into <strong>static libraries / mergeable libraries</strong> routinely shaves 150–400 ms off cold start!
            </p>
          ),
        },
        {
          id: 'dyld4-callout',
          title: 'Prewarming & Static Link Hygiene',
          tag: 'Production',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Callout kind="production" title="Apple's App Prewarming Caveat">
                On modern iOS, the OS sometimes <strong>prewarms</strong> your process (maps Mach-O and dyld4) hours before the user taps the icon! Make sure your launch telemetry ignores prewarmed launches (check <code>ActivePrewarm</code> env var) or your cold-start p50 will look mysteriously like 3 hours!
              </Callout>
              <Callout kind="pitfall" title="Obj-C +load & C++ Static Constructors">
                Avoid <code>+load</code> and global C++ objects with constructors (<code>__DATA,__mod_init_func</code>). Replace them with lazy initialization (<code>static let</code> / <code>dispatch_once</code>) triggered only when the feature is first visited.
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Also look into Xcode 15+ <strong>Mergeable Libraries</strong>: they give you dynamic linking speed during Debug builds and static linking performance inside Release builds!
            </p>
          ),
        },
      ],
    },
    {
      id: 'android-art-r8-baseline',
      number: '8.1.3',
      title: 'Android ART, R8 Shrinking & Baseline Profiles',
      depth: 'internals',
      summary:
        'Why fresh Android installs lag without Baseline Profiles, how R8 shrinks/optimizes DEX bytecode, and generating profiles with Macrobenchmark.',
      terms: ['ART', 'Baseline Profile', 'Cloud Profile', 'R8', 'DEX Layout', 'Macrobenchmark'],
      slides: [
        {
          id: 'art-baseline-walkthrough',
          title: 'Generating & Verifying Android Baseline Profiles',
          subtitle: 'Shipping AOT-compiled startup hot paths straight inside your Play Store bundle',
          tag: 'Code',
          visual: (
            <CodeWalkthrough
              title="Baseline Profile Compilation & Startup Benchmark CLI"
              filename="baseline_profile.sh"
              language="bash"
              code={`# 1. Generate baseline-prof.txt using Gradle Baseline Profile plugin
./gradlew :app:generateReleaseBaselineProfile

# 2. Force ART to compile using the bundled profile (simulating Play install)
adb shell cmd package compile -m speed-profile -f com.example.app

# 3. Contrast worst-case uncompiled cold start (verify-only)
adb shell cmd package compile -m verify -f com.example.app

# 4. Measure cold start TTID directly from ActivityManager
adb shell am start-activity -W -S -n com.example.app/.MainActivity`}
              steps={[
                { title: 'Capture Hot Paths', lines: [1, 2], explanation: 'Runs your critical user journeys (launch, scroll feed, open search) in Macrobenchmark to record every hot class/method into baseline-prof.txt.', tag: 'GENERATE' },
                { title: 'Speed-Profile AOT', lines: [4, 5], explanation: 'AOT-compiles ONLY the hot startup methods (~5–15% of code) into an .odex file — big speedup with tiny disk cost!', tag: 'COMPILE' },
                { title: 'Verify Worst Case', lines: [7, 8], explanation: 'Shows what users experience on a brand-new install without a profile: ART must interpret and JIT-compile on the UI thread.', tag: 'BASELINE' },
                { title: 'Measure TotalTime (TTID)', lines: [10, 11], explanation: 'am start -W -S force-stops the process and prints WaitTime/TotalTime directly from the OS window manager.', tag: 'MEASURE' },
              ]}
            />
          ),
          notes: (
            <p>
              <strong>Why Baseline Profiles matter so much (especially with Jetpack Compose):</strong> Compose ships unbundled in your APK (unlike legacy OS-precompiled Views). On first launch without a Baseline Profile, ART has to interpret and JIT-compile thousands of Compose lambda functions live! Google reports <strong>20–40% faster cold starts</strong> and far smoother first scrolls immediately upon enabling Baseline Profiles.
            </p>
          ),
        },
        {
          id: 'r8-notes',
          title: 'How R8 Shrinking Complements Baseline Profiles',
          tag: 'Internals',
          visual: (
            <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">R8 Three-Phase Pipeline</div>
                <p style={{ fontSize: '0.82rem', margin: 0, lineHeight: 1.55 }}>
                  1. <strong>Tree Shaking:</strong> Removes unused classes/methods from dependencies.<br />
                  2. <strong>Optimization:</strong> Inlines small getters, folds constants, merges classes, devirtualizes interfaces.<br />
                  3. <strong>Obfuscation:</strong> Renames <code>CheckoutController</code> → <code>a.b.c</code> (requires uploading <code>mapping.txt</code>!).
                </p>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">DEX Layout Optimization</div>
                <p style={{ fontSize: '0.82rem', margin: 0, lineHeight: 1.55 }}>
                  Modern AGP + R8 place all startup classes listed in your Baseline Profile contiguously inside <code>classes.dex</code>. Fewer flash page faults = faster cold launch, especially on budget eMMC/UFS 2.2 Android storage!
                </p>
              </div>
            </div>
          ),
          notes: (
            <p>
              Never ship release Android builds with <code>isMinifyEnabled = false</code>. R8 routinely shrinks DEX size by 30–50% while noticeably accelerating startup and runtime memory usage!
            </p>
          ),
        },
      ],
    },
    {
      id: 'binary-sizing',
      number: '8.1.4',
      title: 'Binary Sizing: Inside .ipa & .apk/.aab Bundles',
      depth: 'sota',
      summary:
        'Anatomy of iOS App Thinning and Android App Bundles, why download size drives install conversion, and quick wins.',
      terms: ['IPA', 'AAB', 'Split APK', 'App Thinning', 'Assets.car', 'Download Size'],
      slides: [
        {
          id: 'binary-anatomy-svg',
          title: 'Inside Your Shipped .ipa vs. .aab Bundle',
          subtitle: 'What the app stores slice per device before bytes hit cellular radio',
          tag: 'Anatomy',
          visual: <BinaryAnatomySvg />,
          notes: (
            <p>
              Remember the huge difference between <strong>upload archive size</strong> (universal fat binary with x86_64 + arm64 + all DPIs + all languages) and <strong>device download size</strong> (sliced by App Store Thinning / Play Split APKs, compressed). Measure <em>real sliced download size</em> via <code>bundletool</code> or App Store Connect App Thinning reports!
            </p>
          ),
        },
        {
          id: 'binary-size-derivation',
          title: 'Top Binary Size Multipliers & Conversion Impact',
          subtitle: 'Every extra 10 MB of download size measurably depresses emerging-market installs',
          tag: 'Bounds',
          visual: (
            <Derivation
              title="Typical Download-Size Breakdown of a 42 MB App"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Total compressed download size',
                  tex: 'S_{\\text{dl}} = S_{\\text{code}} + S_{\\text{native}} + S_{\\text{assets}} + S_{\\text{fonts}}',
                  note: 'Code = Mach-O/DEX; native = .so/frameworks; assets = images/Lottie/video; fonts = bundled TTF/OTF.',
                },
                {
                  label: 'Example bloat (unoptimized)',
                  tex: 'S_{\\text{dl}} = 14\\text{ (code)} + 12\\text{ (.so/dylib)} + 11\\text{ (PNGs)} + 5\\text{ (fonts)} = 42\\text{ MB}',
                  note: 'Common culprits: uncompressed PNGs, unused CJK font weights, duplicate arch slices, unshrunk SDKs.',
                },
                {
                  label: 'After WebP/AVIF + font subsetting + R8/dead-code strip',
                  tex: 'S_{\\text{dl}} \\approx 9 + 7 + 3 + 1 = 20\\text{ MB}\\quad (-52\\%!)',
                  note: 'Cut install time in half on 3G/4G and dodge cellular "download later on Wi-Fi" prompts.',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Add a <strong>CI binary-size budget check</strong> on every pull request (fail or comment if sliced download size jumps &gt; 500 KB) — binary bloat is almost always accidental (one 4 MB hero PNG or unused ML/PDF SDK dropped in a PR).
            </p>
          ),
        },
        {
          id: 'binary-check',
          title: 'Retrieval Check: Binary Size & Baseline Profiles',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="An Android app ships a Baseline Profile in its .aab. How does it speed up the very first cold launch on a newly installed device?"
              options={[
                { id: 'a', label: 'It removes the need for Zygote to fork a Linux process' },
                { id: 'b', label: 'Play Store / ART precompiles only the hot startup methods ahead-of-time during install instead of interpreting them on launch' },
                { id: 'c', label: 'It compresses PNG assets into JPEG automatically on the GPU' },
                { id: 'd', label: 'It skips TLS certificate validation on the first API request' },
              ]}
              correctId="b"
              explanation="Baseline Profiles tell ART/dex2oat which classes and methods are hot during launch and critical scrolls so they are AOT-compiled (speed-profile) at install time and laid out contiguously in DEX."
            />
          ),
          notes: (
            <p>
              Best of all, Baseline Profiles keep improving via Google Play&apos;s <strong>Cloud Profiles</strong> as real-world users aggregate even fresher usage data!
            </p>
          ),
        },
      ],
    },
  ],
};
