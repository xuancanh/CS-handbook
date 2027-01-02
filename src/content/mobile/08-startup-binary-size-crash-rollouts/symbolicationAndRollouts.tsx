import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';
import { ColdStartBaselineRolloutLab } from './labs/ColdStartBaselineRolloutLab';

function SymbolicationFlowSvg() {
  return (
    <svg
      viewBox="0 0 780 155"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Crash symbolication flow converting a raw ASLR-shifted address using UUID-matched dSYM or ProGuard mapping.txt into exact source file and line number"
    >
      <defs>
        <marker id="symArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="20" y="28" width="175" height="96" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="107" y="54" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">Raw Crash Report</text>
      <text x="107" y="75" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">0x104a8f2c0</text>
      <text x="107" y="92" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">load: 0x104000000</text>
      <text x="107" y="109" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-faint)">UUID: A1B2-C3D4</text>

      <rect x="242" y="28" width="166" height="96" rx="10" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="325" y="54" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--warn)">Remove ASLR Slide</text>
      <text x="325" y="77" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">fault - load + vmaddr</text>
      <text x="325" y="96" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--warn)">0x100a8f2c0</text>

      <rect x="454" y="28" width="132" height="96" rx="10" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="520" y="54" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">Symbol File</text>
      <text x="520" y="75" textAnchor="middle" fontSize="10" fill="var(--text)">.dSYM (DWARF)</text>
      <text x="520" y="93" textAnchor="middle" fontSize="10" fill="var(--text)">or mapping.txt</text>
      <text x="520" y="110" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">Match exact UUID!</text>

      <rect x="630" y="28" width="130" height="96" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="695" y="54" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">Readable Frame</text>
      <text x="695" y="76" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">SyncEngine.swift</text>
      <text x="695" y="94" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ok)">line 142</text>

      <line x1="195" y1="76" x2="238" y2="76" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#symArr)" />
      <line x1="408" y1="76" x2="450" y2="76" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#symArr)" />
      <line x1="586" y1="76" x2="626" y2="76" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#symArr)" />
    </svg>
  );
}

export const symbolicationAndRolloutsTopic: Topic = {
  id: 'symbolication-and-rollouts',
  number: '8.2',
  title: 'Crash Symbolication, Watchdogs & Phased Rollouts',
  summary:
    'Turning stripped hex stack traces back into source lines via dSYM/ProGuard mapping files, distinguishing signals, OOMs, and ANRs, and protecting mobile releases with phased rollouts and kill switches.',
  status: 'ready',
  sections: [
    {
      id: 'symbolication-fundamentals',
      number: '8.2.1',
      title: 'Stripped Binaries & Crash Symbolication Fundamentals',
      depth: 'concept',
      summary:
        'Vocabulary primer, ASLR hex arithmetic worked example, and atos / retrace CLI walkthrough.',
      terms: ['dSYM', 'DWARF', 'UUID', 'ASLR', 'ProGuard / R8 mapping.txt', 'Symbolication'],
      slides: [
        {
          id: 'sym-primer',
          title: 'Why Production Crash Logs Look Like Gibberish',
          subtitle: 'Release apps strip function names and shrink identifiers to save megabytes',
          tag: 'Primer',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Stripped &amp; Obfuscated Release Crash</div>
                <pre style={{ margin: 0, fontSize: '0.78rem', fontFamily: 'var(--font-mono)', color: 'var(--danger)', lineHeight: 1.5 }}>
{`iOS:     0  MyApp   0x0000000104a8f2c0 0x104000000 + 11072192
Android: at a.b.c.d(SourceFile:14)`}
                </pre>
              </div>
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Symbolication Vocabulary Primer</div>
                  <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.5rem' }}>
                    <div style={{ fontSize: '0.81rem' }}><strong>dSYM (iOS):</strong> Companion debug-symbol bundle containing <code>DWARF</code> tables mapping machine offsets back to Swift/Obj-C names and lines.</div>
                    <div style={{ fontSize: '0.81rem' }}><strong>mapping.txt (Android):</strong> Text dictionary emitted by R8/ProGuard mapping obfuscated names like <code>a.b.c</code> back to original Kotlin classes.</div>
                    <div style={{ fontSize: '0.81rem' }}><strong>ASLR (Address Space Layout Randomization):</strong> Security feature that loads the app at a random base address on every launch.</div>
                    <div style={{ fontSize: '0.81rem' }}><strong>Build UUID:</strong> Unique hash stamped into both the app binary and its dSYM so crash tools verify an exact build match.</div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              <strong>Golden CI rule:</strong> Upload <code>.dSYM</code> archives (iOS) and <code>mapping.txt</code> / native debug symbols (Android) to Sentry/Crashlytics/Bugsnag <em>automatically on every single release build</em>. Losing a build&apos;s symbols makes crashes from that version practically unreadable forever!
            </p>
          ),
        },
        {
          id: 'sym-flow-svg',
          title: 'The Four-Step Symbolication Pipeline',
          tag: 'Diagram',
          visual: <SymbolicationFlowSvg />,
          notes: (
            <p>
              Notice step 2: because ASLR shifts the entire binary to a random memory base every time the user taps the icon, raw hex addresses differ across phones — you must subtract the runtime load address before looking up the static file address inside DWARF!
            </p>
          ),
        },
        {
          id: 'sym-worked-hex',
          title: 'Worked Example: Hand-Computing the Mach-O File Address',
          subtitle: 'Removing ASLR slide so atos finds the exact line of Swift code',
          tag: 'Worked Example',
          visual: (
            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div className="panel-box-title">Resolving Crash Frame 0x104a8f2c0</div>
              <div style={{ fontSize: '0.84rem', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <div><strong>1. Given from crash log:</strong> Fault PC = <code>0x104a8f2c0</code>, Runtime Load Addr = <code>0x104000000</code>, Mach-O static <code>__TEXT</code> vmaddr = <code>0x100000000</code>.</div>
                <div><strong>2. Compute ASLR offset (relative distance inside binary):</strong> <MathFormula tex="\text{offset} = \text{0x104a8f2c0} - \text{0x104000000} = \text{0x00a8f2c0}" /></div>
                <div><strong>3. Add static <code>__TEXT</code> base to get file address:</strong> <MathFormula tex="\text{fileAddr} = \text{0x100000000} + \text{0x00a8f2c0} = \text{0x100a8f2c0}" /></div>
                <div><strong>4. Lookup in matching UUID dSYM:</strong> Maps cleanly to <code>SyncEngine.commitDeltas() (SyncEngine.swift:142)</code>.</div>
              </div>
            </div>
          ),
          notes: (
            <p>
              Note that if your binary&apos;s UUID mismatches the dSYM by even one recompile (even from the exact same git commit!), offsets shift and symbolication returns garbage function names. Always match on UUID — never version string alone!
            </p>
          ),
        },
        {
          id: 'sym-cli-walkthrough',
          title: 'Manual Symbolication Commands (atos & R8 retrace)',
          tag: 'Code',
          visual: (
            <CodeWalkthrough
              title="Local Crash Symbolication CLI"
              filename="symbolicate.sh"
              language="bash"
              code={`# iOS: verify UUID matches before trusting output!
dwarfdump --uuid MyApp.app.dSYM

# iOS: resolve fault address against exact runtime load address
atos -arch arm64 -o MyApp.app.dSYM/Contents/Resources/DWARF/MyApp \\
     -l 0x104000000 0x104a8f2c0

# Android: deobfuscate R8/ProGuard stack trace using mapping.txt
retrace app/build/outputs/mapping/release/mapping.txt crash.txt`}
              steps={[
                { title: 'Verify Build UUID', lines: [1, 2], explanation: 'Always check UUID parity with the crash report Binary Images section first.', tag: 'VERIFY' },
                { title: 'Symbolicate with atos', lines: [4, 6], explanation: '-l passes the runtime load address so atos handles ASLR slide subtraction automatically.', tag: 'IOS' },
                { title: 'Deobfuscate with retrace', lines: [8, 9], explanation: 'R8 ships retrace in the Android command-line tools to invert class/method renaming and restore inline frames.', tag: 'ANDROID' },
              ]}
            />
          ),
          notes: (
            <p>
              For Android apps containing C/C++ (NDK, RN JSI, Flutter, KMP), also upload unstripped <code>.so</code> symbols for <code>ndk-stack</code> / <code>llvm-symbolizer</code> so native crashes symbolicate cleanly too!
            </p>
          ),
        },
        {
          id: 'sym-check-1',
          title: 'Retrieval Check: ASLR & UUID',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Why can a crash log from v4.2.0 NOT be reliably symbolicated using a dSYM freshly rebuilt from the exact same v4.2.0 git tag?"
              options={[
                { id: 'a', label: 'Non-deterministic build paths, timestamps, or linker layout shift offsets and produce a different Build UUID' },
                { id: 'b', label: 'dSYM files expire after 24 hours inside Xcode' },
                { id: 'c', label: 'Git tags strip Swift error messages at push time' },
                { id: 'd', label: 'Android R8 mapping files overwrite iOS dSYMs' },
              ]}
              correctId="a"
              explanation="Even tiny compiler/linker differences shift instruction addresses and generate a new Mach-O UUID. Always archive and upload the exact dSYM/mapping.txt emitted by the CI job that produced the shipped binary."
            />
          ),
          notes: (
            <p>
              Treat symbols as immutable release artifacts stored alongside the build in CI object storage with matching version + build number + UUID tags.
            </p>
          ),
        },
      ],
    },
    {
      id: 'signals-watchdogs-anrs',
      number: '8.2.2',
      title: 'Crash Signal Handlers, Watchdogs & ANRs',
      depth: 'mechanism',
      summary:
        'Why standard exception handlers miss OOMs and watchdog kills, Android ANR timeouts, and async-signal-safe crash reporting rules.',
      terms: ['SIGSEGV', 'Mach Exception', '0x8badf00d', 'Jetsam OOM', 'ANR', 'ApplicationExitInfo'],
      slides: [
        {
          id: 'crash-taxonomy-table',
          title: 'Taxonomy of Mobile App Terminations',
          subtitle: 'Half of real-world "crashes" never throw a Swift or Kotlin exception!',
          tag: 'Taxonomy',
          visual: (
            <div className="panel-box" style={{ overflowX: 'auto' }}>
              <table className="state-trace-table">
                <thead>
                  <tr>
                    <th>Termination Type</th>
                    <th>Platform Code</th>
                    <th>Caught by In-Process Handler?</th>
                    <th>Root Cause</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Uncaught Exception / Signal</td>
                    <td className="mono">SIGSEGV / SIGABRT</td>
                    <td style={{ color: 'var(--ok)' }}>Yes (write minidump!)</td>
                    <td>Null deref, force-unwrap, corrupted C++ ptr</td>
                  </tr>
                  <tr>
                    <td>Watchdog Timeout</td>
                    <td className="mono">0x8badf00d (iOS)</td>
                    <td style={{ color: 'var(--danger)' }}>No (OS SIGKILL)</td>
                    <td>Main thread blocked ~20s on launch/resume</td>
                  </tr>
                  <tr>
                    <td>Memory Limit Kill (OOM)</td>
                    <td className="mono">Jetsam / LMKD</td>
                    <td style={{ color: 'var(--danger)' }}>No (OS SIGKILL)</td>
                    <td>Decoded bitmap/video/cache bloat exceeds RAM cap</td>
                  </tr>
                  <tr>
                    <td>Application Not Responding</td>
                    <td className="mono">ANR (Android)</td>
                    <td style={{ color: 'var(--warn)' }}>Via exit API / watchdog</td>
                    <td>Main thread stuck ≥ 5s on input or ≥ 10s broadcast</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ),
          notes: (
            <p>
              <strong>Crucial blind spot:</strong> If you only track <code>SIGSEGV</code>/uncaught exceptions, your crash-free rate can read 99.95% while users get silently killed by iOS Jetsam OOMs! Always ingest <strong>OS-provided exit telemetry</strong>: Android <code>ApplicationExitInfo</code> (API 30+) and iOS <strong>MetricKit</strong> (<code>MXDiagnosticPayload</code>).
            </p>
          ),
        },
        {
          id: 'async-signal-safety',
          title: 'Async-Signal-Safe Rule Inside Crash Handlers',
          tag: 'Pitfall',
          visual: (
            <Callout kind="pitfall" title="Never Allocate Memory or Acquire Locks in a Signal Handler">
              If a thread crashed while holding the <code>malloc</code> heap lock, calling <code>malloc()</code>, Swift string interpolation, or Objective-C message sends inside your <code>SIGSEGV</code> handler causes a <strong>re-entrant deadlock</strong> — corrupting the crash report itself! Production reporters (PLCrashReporter, Sentry, Crashpad) use pre-allocated static buffers and async-signal-safe syscalls only, then upload the dump on the <em>next</em> launch.
            </Callout>
          ),
          notes: (
            <p>
              That also explains why a crash during the first 100 ms of cold start can create a <strong>boot loop</strong> where the reporter never gets a chance to upload — so add a safe-mode counter that clears corrupted caches after 2 consecutive startup crashes!
            </p>
          ),
        },
      ],
    },
    {
      id: 'phased-rollouts-kill-switches',
      number: '8.2.3',
      title: 'Phased Rollouts, Server Kill Switches & Config Safety',
      depth: 'internals',
      summary:
        'Why mobile cannot roll back instantaneously like web deployments, automated cohort gating math, and default-safe remote feature flags.',
      terms: ['Phased Rollout', 'Kill Switch', 'Sticky Version', 'Halt Gate', 'Remote Config', 'Error Budget'],
      slides: [
        {
          id: 'rollout-primer',
          title: 'Why Mobile Releases Are One-Way Doors',
          subtitle: 'You cannot "git revert" a binary sitting inside 5 million pockets',
          tag: 'Primer',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Web Deploy vs. Mobile Release Reality</div>
                <p style={{ fontSize: '0.84rem', margin: 0, lineHeight: 1.55 }}>
                  On a web backend, a bad commit can be rolled back to 0% of traffic in <strong>60 seconds</strong>. On mobile, shipping a fix requires build + QA + App Store/Play review (hours to days) <em>plus</em> waiting weeks for users to auto-update. Worse, a broken app stuck on old devices remains broken forever unless mitigated remotely!
                </p>
              </div>
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Safe-Release Vocabulary Primer</div>
                  <div className="lab-grid-3" style={{ gap: '0.5rem' }}>
                    <div style={{ fontSize: '0.8rem' }}><strong>Phased Rollout:</strong> Releasing gradually (e.g. 1% → 5% → 10% → 25% → 50% → 100%) to bound blast radius.</div>
                    <div style={{ fontSize: '0.8rem' }}><strong>Kill Switch:</strong> Remote feature flag fetched from server that disables a risky code path instantly without a store update.</div>
                    <div style={{ fontSize: '0.8rem' }}><strong>Minimum Supported Version:</strong> Server-enforced upgrade gate for rare catastrophic security or schema bugs.</div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Combine all three layers: <strong>Feature Flags / Kill Switches</strong> stop bad behavior in minutes, <strong>Phased Rollouts</strong> limit who ever receives a crashy binary, and <strong>Backward-Compatible APIs</strong> ensure old sticky app versions keep working peacefully for months!
            </p>
          ),
        },
        {
          id: 'rollout-state-trace',
          title: 'Automated Rollout Ring Progression & Halt Gate',
          tag: 'Trace',
          visual: (
            <StateTrace
              title="7-Day Phased Rollout with Crash-Free Gate (SLO ≥ 99.50%)"
              columns={['Gate Metric', 'Value', 'Transition']}
              steps={[
                { label: 'Ring 1 (1%)', summary: 'First 24h soak; small sample checks startup crashes.', state: { 'Rollout %': '1%', 'Crash-Free': '99.91%', 'ANR Rate': '0.08%', 'Gate Action': 'PROCEED' }, status: 'ok' },
                { label: 'Ring 2 (5%)', summary: '24h soak; hits diverse Android OEMs and older iOS.', state: { 'Rollout %': '5%', 'Crash-Free': '99.89%', 'ANR Rate': '0.09%', 'Gate Action': 'PROCEED' }, status: 'ok' },
                { label: 'Ring 3 (25%)', summary: 'New checkout SDK triggers OOM spike on 3 GB RAM phones!', state: { 'Rollout %': '25%', 'Crash-Free': '98.60%', 'ANR Rate': '0.32%', 'Gate Action': 'AUTO-HALT!' }, status: 'fault' },
                { label: 'Kill Switch Engaged', summary: 'Server flips checkout_v2=false; crash-free recovers before hotfix.', state: { 'Rollout %': '25% (halted)', 'Crash-Free': '99.90%', 'ANR Rate': '0.09%', 'Gate Action': 'HOTFIX 4.3.1' }, status: 'ok' },
              ]}
            />
          ),
          notes: (
            <p>
              Always keep a <strong>local last-known-good cached flag set</strong> and <strong>safe hardcoded defaults</strong> — and beware the <em>cold-start config race</em> where a bug fires inside <code>didFinishLaunching</code> before the remote kill switch response even arrives over the network!
            </p>
          ),
        },
        {
          id: 'rollout-detection-math',
          title: 'Derivation: Sample Size Needed to Catch a 0.5% Bug',
          subtitle: 'Why a 1% rollout on a small app can miss severe bugs without enough sessions',
          tag: 'Probability',
          visual: (
            <Derivation
              title="Probability of Observing ≥ 1 Crash in n Exposed Sessions"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Detection probability for per-session crash rate p',
                  tex: 'P(\\text{detect}) = 1 - (1 - p)^n',
                  note: 'p = bug crash probability per session; n = number of sessions on the new release cohort.',
                },
                {
                  label: 'At 1% of 10,000 DAU (n = 100 sessions) with p = 0.005 (0.5%)',
                  tex: 'P(\\text{detect}) = 1 - (0.995)^{100} \\approx 39.4\\%',
                  note: 'Over a 60% chance you miss the bug completely and promote it to 100%!',
                },
                {
                  label: 'Needed for 99% confidence (solve for n)',
                  tex: 'n \\ge \\frac{\\ln(0.01)}{\\ln(1 - 0.005)} \\approx 919\\text{ sessions}',
                  note: 'Size each rollout ring by minimum session count (statistical power), not arbitrary percentages alone!',
                },
              ]}
            />
          ),
          notes: (
            <p>
              That simple formula explains why Staff release engineers gate rings on <strong>minimum exposed users / sessions AND soak duration</strong> (e.g. ≥ 24 hours so evening/commute usage patterns hit) rather than blindly promoting after 2 hours!
            </p>
          ),
        },
      ],
    },
    {
      id: 'startup-rollout-lab-sec',
      number: '8.2.4',
      title: 'Interactive Cold Start & Rollout Lab + Release Governance',
      depth: 'sota',
      summary:
        'Hands-on dual simulator for Cold Start stages (iOS/Android) and Phased Rollout blast radius with kill-switch mitigation.',
      terms: ['Release Train', 'Canary Gate', 'Safe Mode', 'Backward Compatibility'],
      slides: [
        {
          id: 'ch8-interactive-lab',
          title: 'Lab: Cold Start Pipeline & Phased Rollout Guardrail',
          subtitle: 'Switch between Cold Start toggles and Rollout Gate blast-radius simulation',
          tag: 'Interactive Lab',
          visual: <ColdStartBaselineRolloutLab />,
          notes: (
            <p>
              <strong>Two guided checks:</strong> On the <em>Cold Start</em> tab, disable Baseline Profile + R8 + Lazy Init on Android (or switch to iOS and toggle Cold dyld4 + Dylibs + Sync SDK) to watch TTID shoot past 800 ms. On the <em>Rollout Gate</em> tab, step through <code>1% → 5% → 25% → 100%</code> with the 1.4% crash regression active, then engage the <strong>Server Kill Switch</strong> to rescue crash-free sessions without a store update!
            </p>
          ),
        },
        {
          id: 'ch8-final-check',
          title: 'Retrieval Check: Kill Switches & Watchdogs',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="A critical bug inside MainActivity.onCreate() crashes 100% of users on cold start BEFORE your app's remote config SDK finishes its network fetch. What prevents this outage next time?"
              options={[
                { id: 'a', label: 'A longer HTTP timeout on the remote config fetch' },
                { id: 'b', label: 'Applying cached kill-switch flags persisted from the prior session, plus phased rollouts and a startup crash-loop safe-mode fallback' },
                { id: 'c', label: 'Removing R8 shrinking so stack traces are readable' },
                { id: 'd', label: 'Switching from SQLite WAL to rollback journal mode' },
              ]}
              correctId="b"
              explanation="A remote kill switch cannot stop a crash that runs before the fetch completes on a brand-new install. Combining cached flags (for updating users), phased rollouts (stopping promotion at 1%), and safe-mode startup guards protects the fleet."
            />
          ),
          notes: (
            <p>
              You have completed Chapters 5–8 of Book #50 Mobile Development — from on-device SQLite WAL &amp; CRDT sync, through cellular RRC tail energy &amp; push budgets, across JSI/Impeller/KMP runtimes, all the way to cold starts, binary sizing, symbolication, and safe phased rollouts!
            </p>
          ),
        },
      ],
    },
  ],
};
