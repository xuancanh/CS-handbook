import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, StateTrace } from '@/primitives';

function MobileVocabPrimerSvg() {
  return (
    <svg
      viewBox="0 0 820 270"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Plain-English vocabulary primer contrasting Desktop OS vs Mobile OS memory, process lifetime, and UI containers"
    >
      {/* Left: Desktop */}
      <rect x="20" y="18" width="360" height="232" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="200" y="46" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--text)">
        Desktop OS (Laptop / Server)
      </text>
      <rect x="40" y="64" width="320" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1" />
      <text x="56" y="84" fontSize="12" fontWeight="700" fill="var(--text)">1. Disk Swap Available</text>
      <text x="56" y="100" fontSize="11" fill="var(--text-muted)">Idle apps page out to SSD; stay alive for days.</text>

      <rect x="40" y="120" width="320" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1" />
      <text x="56" y="140" fontSize="12" fontWeight="700" fill="var(--text)">2. User Controls App Quit</text>
      <text x="56" y="156" fontSize="11" fill="var(--text-muted)">Cmd+Q / Close window ends the process explicitly.</text>

      <rect x="40" y="176" width="320" height="54" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1" />
      <text x="56" y="196" fontSize="12" fontWeight="700" fill="var(--text)">3. Shared Home Directory</text>
      <text x="56" y="212" fontSize="11" fill="var(--text-muted)">Same UID can browse ~/Documents and caches freely.</text>

      {/* Right: Mobile */}
      <rect x="440" y="18" width="360" height="232" rx="10" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="620" y="46" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--accent)">
        Mobile OS (iOS &amp; Android)
      </text>
      <rect x="460" y="64" width="320" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1" />
      <text x="476" y="84" fontSize="12" fontWeight="700" fill="var(--accent)">1. Process = Disposable Cache</text>
      <text x="476" y="100" fontSize="11" fill="var(--text-muted)">No aggressive SSD swap (flash wear + battery).</text>

      <rect x="460" y="120" width="320" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1" />
      <text x="476" y="140" fontSize="12" fontWeight="700" fill="var(--accent)">2. OS Reclaims Silently (SIGKILL)</text>
      <text x="476" y="156" fontSize="11" fill="var(--text-muted)">Jetsam (iOS) / LMKD (Android) kills idle apps.</text>

      <rect x="460" y="176" width="320" height="54" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1" />
      <text x="476" y="196" fontSize="12" fontWeight="700" fill="var(--accent)">3. Strict Per-App Sandbox</text>
      <text x="476" y="212" fontSize="11" fill="var(--text-muted)">Unique UID + isolated folder + strict backup rules.</text>

      {/* Center arrow */}
      <text x="410" y="138" textAnchor="middle" fontSize="22" fontWeight="700" fill="var(--text-faint)">
        →
      </text>
    </svg>
  );
}

function DualStateMachinesSvg() {
  return (
    <svg
      viewBox="0 0 820 330"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Side-by-side state machines for iOS UIScene lifecycle and Android Activity lifecycle"
    >
      <defs>
        <marker id="lcArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
        <marker id="lcArrDanger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Top lane: iOS UIScene */}
      <rect x="16" y="14" width="788" height="140" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.2" />
      <text x="34" y="38" fontSize="13" fontWeight="700" fill="var(--accent)">
        iOS UIScene Lifecycle (UIKit / SwiftUI ScenePhase)
      </text>

      <rect x="34" y="60" width="118" height="50" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="93" y="82" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">Unattached</text>
      <text x="93" y="98" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Not in RAM</text>

      <rect x="184" y="60" width="126" height="50" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="247" y="82" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--warn)">Inactive</text>
      <text x="247" y="98" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Visible, no touch</text>

      <rect x="342" y="60" width="136" height="50" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.8" />
      <text x="410" y="82" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">Foreground Active</text>
      <text x="410" y="98" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Owns CPU &amp; input</text>

      <rect x="510" y="60" width="126" height="50" rx="7" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="573" y="82" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">Background</text>
      <text x="573" y="98" textAnchor="middle" fontSize="10" fill="var(--text-muted)">~5-30s grace window</text>

      <rect x="668" y="60" width="118" height="50" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="727" y="82" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">Suspended</text>
      <text x="727" y="98" textAnchor="middle" fontSize="10" fill="var(--text-muted)">In RAM, 0 CPU</text>

      <line x1="152" y1="85" x2="181" y2="85" stroke="var(--text-muted)" strokeWidth="1.4" markerEnd="url(#lcArr)" />
      <line x1="310" y1="85" x2="339" y2="85" stroke="var(--text-muted)" strokeWidth="1.4" markerEnd="url(#lcArr)" />
      <line x1="478" y1="85" x2="507" y2="85" stroke="var(--text-muted)" strokeWidth="1.4" markerEnd="url(#lcArr)" />
      <line x1="636" y1="85" x2="665" y2="85" stroke="var(--text-muted)" strokeWidth="1.4" markerEnd="url(#lcArr)" />
      <path d="M 727 110 C 727 136, 93 136, 93 113" fill="none" stroke="var(--danger)" strokeWidth="1.4" strokeDasharray="4 3" markerEnd="url(#lcArrDanger)" />
      <text x="410" y="143" textAnchor="middle" fontSize="10.5" fill="var(--danger)">
        Jetsam SIGKILL (no callback invoked while Suspended!)
      </text>

      {/* Bottom lane: Android Activity */}
      <rect x="16" y="172" width="788" height="144" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.2" />
      <text x="34" y="196" fontSize="13" fontWeight="700" fill="var(--teal)">
        Android Activity Lifecycle (Separate from Process Lifetime!)
      </text>

      <rect x="34" y="218" width="112" height="50" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="90" y="240" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">Created</text>
      <text x="90" y="256" textAnchor="middle" fontSize="10" fill="var(--text-muted)">onCreate()</text>

      <rect x="174" y="218" width="118" height="50" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="233" y="240" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--warn)">Started</text>
      <text x="233" y="256" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Visible, not focus</text>

      <rect x="320" y="218" width="128" height="50" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.8" />
      <text x="384" y="240" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">Resumed</text>
      <text x="384" y="256" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Interactive TOP</text>

      <rect x="476" y="218" width="136" height="50" rx="7" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="544" y="240" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">Stopped</text>
      <text x="544" y="256" textAnchor="middle" fontSize="10" fill="var(--text-muted)">onSaveInstanceState</text>

      <rect x="640" y="218" width="146" height="50" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="713" y="240" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">Process Killed</text>
      <text x="713" y="256" textAnchor="middle" fontSize="10" fill="var(--text-muted)">LMKD / Frozen kill</text>

      <line x1="146" y1="243" x2="171" y2="243" stroke="var(--text-muted)" strokeWidth="1.4" markerEnd="url(#lcArr)" />
      <line x1="292" y1="243" x2="317" y2="243" stroke="var(--text-muted)" strokeWidth="1.4" markerEnd="url(#lcArr)" />
      <line x1="448" y1="243" x2="473" y2="243" stroke="var(--text-muted)" strokeWidth="1.4" markerEnd="url(#lcArr)" />
      <line x1="612" y1="243" x2="637" y2="243" stroke="var(--danger)" strokeWidth="1.4" strokeDasharray="4 3" markerEnd="url(#lcArrDanger)" />
      <path d="M 713 268 C 713 298, 90 298, 90 271" fill="none" stroke="var(--accent)" strokeWidth="1.4" markerEnd="url(#lcArr)" />
      <text x="402" y="305" textAnchor="middle" fontSize="10.5" fill="var(--accent)">
        Relaunch from Recents: new PID, onCreate(savedInstanceState != null)
      </text>
    </svg>
  );
}

function OomAdjBandsSvg() {
  return (
    <svg
      viewBox="0 0 820 265"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Android oom_score_adj spectrum from -1000 immutable system processes to +1000 empty cached processes"
    >
      <text x="410" y="26" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--text)">
        Android oom_score_adj Spectrum — Lower Score = Safer From LMKD Kill
      </text>

      {/* Gradient bar segments */}
      <rect x="30" y="48" width="110" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="85" y="72" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">-1000 to -700</text>
      <text x="85" y="90" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">System / Native</text>

      <rect x="148" y="48" width="120" height="58" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="208" y="72" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">0</text>
      <text x="208" y="90" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">FOREGROUND</text>

      <rect x="276" y="48" width="130" height="58" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" strokeWidth="1.5" />
      <text x="341" y="72" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--teal)">100 to 250</text>
      <text x="341" y="90" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">Visible / FGS</text>

      <rect x="414" y="48" width="126" height="58" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="477" y="72" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--purple)">500 to 700</text>
      <text x="477" y="90" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">Service / Previous</text>

      <rect x="548" y="48" width="242" height="58" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="669" y="72" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--danger)">900 to 999 (+1000)</text>
      <text x="669" y="90" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">CACHED Apps (Killed First!)</text>

      {/* Details cards */}
      <rect x="30" y="130" width="238" height="110" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1" />
      <text x="46" y="152" fontSize="12" fontWeight="700" fill="var(--text)">Protected Band (-1000..0)</text>
      <text x="46" y="172" fontSize="11" fill="var(--text-secondary)">• system_server (-900)</text>
      <text x="46" y="190" fontSize="11" fill="var(--text-secondary)">• Persistent SystemUI (-800)</text>
      <text x="46" y="208" fontSize="11" fill="var(--text-secondary)">• Active top Activity (0)</text>
      <text x="46" y="226" fontSize="10.5" fill="var(--text-muted)">Never killed unless severe OOM.</text>

      <rect x="291" y="130" width="238" height="110" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1" />
      <text x="307" y="152" fontSize="12" fontWeight="700" fill="var(--text)">Active Background (100..700)</text>
      <text x="307" y="172" fontSize="11" fill="var(--text-secondary)">• Visible split-screen (100)</text>
      <text x="307" y="190" fontSize="11" fill="var(--text-secondary)">• Media / Nav FGS (200)</text>
      <text x="307" y="208" fontSize="11" fill="var(--text-secondary)">• Previous app (700)</text>
      <text x="307" y="226" fontSize="10.5" fill="var(--text-muted)">Graceful fallback under PSI stall.</text>

      <rect x="552" y="130" width="238" height="110" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1" />
      <text x="568" y="152" fontSize="12" fontWeight="700" fill="var(--text)">Reclaimable Pool (900..999)</text>
      <text x="568" y="172" fontSize="11" fill="var(--text-secondary)">• Cached w/ Activity (900+)</text>
      <text x="568" y="190" fontSize="11" fill="var(--text-secondary)">• Empty warm process (950+)</text>
      <text x="568" y="208" fontSize="11" fill="var(--text-secondary)">• Frozen via cgroup v2 freezer</text>
      <text x="568" y="226" fontSize="10.5" fill="var(--text-muted)">First victims picked by RSS size.</text>
    </svg>
  );
}

const LMKD_PSI_CODE = `// Simplified Android lmkd (Low Memory Killer Daemon) PSI selection loop
// Runs in userspace with SCHED_FIFO + mlockall() so it cannot be starved
struct proc *select_victim(int min_score_adj, enum psi_level level) {
    struct proc *best = NULL;
    int max_adj = min_score_adj;
    long max_rss = -1;

    for (struct proc *p = proc_head; p != NULL; p = p->next) {
        if (p->oomadj < min_score_adj) continue; // Protect higher-priority bands
        // In same oom_score_adj band, kill largest RSS to free max RAM in 1 kill
        if (p->oomadj > max_adj || (p->oomadj == max_adj && p->rss_kb > max_rss)) {
            max_adj = p->oomadj;
            max_rss = p->rss_kb;
            best = p;
        }
    }
    if (best != NULL && level >= PSI_MEDIUM) {
        kill(best->pid, SIGKILL); // Instant kernel reap; no Java/Kotlin finally!
    }
    return best;
}`;

export const lifecyclesAndStateMachinesTopic: Topic = {
  id: 'lifecycles-and-state-machines',
  number: '1.1',
  title: 'Mobile OS Lifecycles & LMKD Process Termination',
  summary:
    'Why mobile processes are disposable caches, iOS UIScene vs. Android Activity state machines, phone-call interruption walkthroughs, and Android LMKD PSI-driven oom_score_adj killing.',
  status: 'ready',
  sections: [
    {
      id: 'sec-1-1-1-lifecycles',
      number: '1.1.1',
      title: 'iOS Scene & Android Activity State Machines',
      depth: 'concept',
      summary:
        'Start from zero: why mobile operating systems kill idle apps silently, learn core lifecycle vocabulary on-canvas, walk through both OS state machines, and trace a real checkout interruption.',
      terms: ['UIScene', 'ScenePhase', 'Activity', 'Process Death', 'Configuration Change', 'SIGKILL'],
      slides: [
        {
          id: 'm1-s1-vocab',
          title: 'Why Phones Kill Apps Silently (Vocabulary Primer)',
          subtitle: 'Mobile memory constraints invert the desktop assumption that processes live until the user quits.',
          tag: 'Primer',
          takeaway: 'Treat every mobile process as a disposable in-memory cache; only persisted state survives.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MobileVocabPrimerSvg />
              <div className="lab-grid-3">
                <div className="panel-box">
                  <div className="panel-box-title">Process vs. UI Container</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    A <strong>process</strong> holds your RAM and threads. A <strong>Scene</strong> (iOS) or{' '}
                    <strong>Activity</strong> (Android) is a window surface living inside that process.
                  </div>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title">Suspension vs. Termination</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <strong>Suspended</strong> keeps RAM intact with zero CPU ticks. <strong>SIGKILL</strong>{' '}
                    (Jetsam / LMKD) deletes the entire process immediately with no destructor callback.
                  </div>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title">Sandbox</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Each app gets a unique OS user ID (UID) and isolated directory container so apps cannot read
                    each other&apos;s private files or tokens.
                  </div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                If you come from desktop or backend engineering, your mental model is simple: when a program starts, it
                owns memory until the user clicks <em>Quit</em> or deploys a new binary. On a phone with no large SSD
                swap file and a 4,000 mAh battery, that model fails immediately. A user taps 25 apps per day without
                ever swiping them away.
              </p>
              <p>
                <strong>Plain-English rule:</strong> iOS and Android keep recently used apps paused in RAM so switching
                back feels instant. The moment a heavy app (like the Camera or a 3D game) needs memory, the OS silently
                reclaims older paused processes using an uncatchable kernel kill (<code>SIGKILL</code>). Your code
                does <em>not</em> get a final chance to flush forms or close sockets during that kill.
              </p>
              <Callout kind="invariant">
                Never hold the only copy of user-entered data (checkout forms, drafts, navigation stack) inside an
                in-memory singleton or ViewModel.
              </Callout>
            </>
          ),
        },
        {
          id: 'm1-s2-dual-fsm',
          title: 'iOS UIScene & Android Activity State Machines',
          subtitle: 'Two platforms, one core idea: separate visible focus from background execution and RAM survival.',
          tag: 'State Machines',
          fragments: 2,
          takeaway: 'Process death jumps straight from Stopped/Suspended to gone—skipping onDestroy and deinit.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <DualStateMachinesSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">iOS Callback Guarantees</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <code>sceneWillResignActive</code> fires for Control Center or alerts.{' '}
                      <code>sceneDidEnterBackground</code> gives ~5 s (extendable briefly via{' '}
                      <code>beginBackgroundTask</code>) before suspension.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Android Callback Guarantees</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Since API 28 (Android 9), <code>onSaveInstanceState</code> always runs{' '}
                      <strong>after</strong> <code>onStop</code>. Once stopped, the process can vanish at any instant.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk left-to-right across both lanes of the diagram:
              </p>
              <ol>
                <li>
                  <strong>Middle-green state (Foreground Active / Resumed):</strong> Your app owns the screen and
                  receives touch events. Never assume you will stay here long—a phone call or notification shade pulls
                  you back into <em>Inactive / Started</em>.
                </li>
                <li>
                  <strong>Purple state (Background / Stopped):</strong> The user switched apps or locked the phone.
                  This is your <em>last guaranteed moment</em> to pause animations, release camera hardware, and write
                  small recovery snapshots.
                </li>
                <li>
                  <strong>Dashed red arrow (SIGKILL):</strong> On both OSes, termination from background skips cleanup
                  hooks (<code>onDestroy()</code> on Android, <code>deinit</code> / <code>sceneDidDisconnect</code> on
                  iOS). When the user taps your app icon later, the OS spawns a brand-new PID and hands back the saved
                  state bundle.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'm1-s3-worked-interruption',
          title: 'Worked Example: Phone Call Interrupting a Checkout Form',
          subtitle: 'Step-by-step trace of in-memory loss vs. resilient snapshot restoration.',
          tag: 'Worked Trace',
          takeaway: 'A single interrupted checkout tests both transient focus loss and cold process recreation.',
          visual: (
            <StateTrace
              title="Checkout Screen Trace: Incoming Call -> Camera -> Return"
              columns={['Property', 'Current Value', 'Change']}
              steps={[
                {
                  label: '1. Typing',
                  status: 'ok',
                  summary: 'User enters shipping address and promo code "SAVE20" on CheckoutScreen.',
                  state: {
                    'OS State': 'Resumed / Active (PID 4120)',
                    'In-Memory Form': '{ address: "742 Oak", promo: "SAVE20" }',
                    'Saved Snapshot': 'empty',
                    'Risk': 'High if killed now',
                  },
                },
                {
                  label: '2. Banner Call',
                  status: 'normal',
                  summary: 'Incoming call alert slides over top. Window loses input focus but remains partially visible.',
                  state: {
                    'OS State': 'iOS: Inactive | Android: Paused (still visible)',
                    'In-Memory Form': '{ address: "742 Oak", promo: "SAVE20" }',
                    'Saved Snapshot': 'Not written yet on iOS',
                    'Risk': 'Do NOT release GPU/UI here',
                  },
                },
                {
                  label: '3. Answer & Camera',
                  status: 'normal',
                  summary: 'User answers call, switches to Camera to scan a receipt. Checkout leaves screen.',
                  state: {
                    'OS State': 'iOS: Background->Suspended | Android: Stopped',
                    'In-Memory Form': 'Still in PID 4120 RAM',
                    'Saved Snapshot': '{ address: "742 Oak", promo: "SAVE20" } (320 B)',
                    'Risk': 'OS may kill PID 4120 anytime',
                  },
                },
                {
                  label: '4. Jetsam/LMKD',
                  status: 'fault',
                  summary: 'Camera allocates 800 MB of RAW frame buffers. Kernel sends SIGKILL to PID 4120.',
                  state: {
                    'OS State': 'TERMINATED (no onDestroy / deinit)',
                    'In-Memory Form': 'GONE (RAM reclaimed)',
                    'Saved Snapshot': 'SAFE in system_server / SceneStorage (320 B)',
                    'Risk': 'Only snapshot survives!',
                  },
                },
                {
                  label: '5. User Returns',
                  status: 'ok',
                  summary: 'User taps Checkout in Recents. OS spawns PID 5882 and injects the saved 320 B snapshot.',
                  state: {
                    'OS State': 'Resumed / Active (PID 5882)',
                    'In-Memory Form': 'Rehydrated: "742 Oak", "SAVE20"',
                    'Saved Snapshot': 'Consumed into ViewModel / @State',
                    'Risk': 'Zero lost user effort!',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice the subtle bug many engineers hit in step 2: when a transient system dialog appears, Android
                calls <code>onPause()</code> (and iOS transitions to <code>inactive</code>), <em>not</em>{' '}
                <code>onStop()</code>. If you tear down video playback or save heavy state in <code>onPause()</code>,
                you cause micro-stutters on every volume toast or Face ID prompt.
              </p>
              <p>
                In step 4, the critical failure happens silently: PID <code>4120</code> disappears without throwing an
                exception, without hitting Crashlytics (it is a normal OS reclaim, not a bug crash!), and the user only
                notices when step 5 shows an empty form—unless you saved that tiny 320-byte snapshot in step 3.
              </p>
            </>
          ),
        },
        {
          id: 'm1-s4-check-config',
          title: 'Configuration Changes, Predictive Back & Retrieval Check',
          subtitle: 'Screen rotation destroys Activities by default; modern Android/iOS animate transitions speculatively.',
          tag: 'Check',
          takeaway: 'Android ViewModel survives rotation (config change) but NEVER survives process death.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Rotation vs. Process Death</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    • <strong>Rotation (config change):</strong> Same PID. Android recreates <code>Activity</code> to
                    reload layout/locale resources; <code>ViewModel</code> stays alive.<br />
                    • <strong>Process death (LMKD):</strong> New PID. Both <code>Activity</code> and{' '}
                    <code>ViewModel</code> are wiped; only <code>SavedStateHandle</code> / DB survives.
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">2024–2026 Platform Shifts</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    • <strong>Android 15/16 Predictive Back:</strong> Back gesture previews previous screen live before
                    popping; <code>onBackPressed()</code> is obsolete.<br />
                    • <strong>iOS Stage Manager &amp; Multi-Scene:</strong> Multiple independent <code>UIScene</code>{' '}
                    instances share one app process; state belongs on the scene, not <code>AppDelegate</code>.
                  </div>
                </div>
              </div>
              <CheckQuestion
                prompt="A junior engineer stores an unsent email draft strictly inside an Android ViewModel field (no SavedStateHandle, no database). Which scenario loses the user's draft?"
                options={[
                  { id: 'a', label: 'Rotating the phone from portrait to landscape' },
                  { id: 'b', label: 'Answering a quick call, switching to Camera under low RAM, then returning' },
                  { id: 'c', label: 'Opening the notification shade for 2 seconds' },
                  { id: 'd', label: 'Toggling dark mode in quick settings' },
                ]}
                correctId="b"
                explanation="Option (b) causes background process death (LMKD SIGKILL), which wipes the entire PID including every ViewModel in RAM. Rotation (a) and dark mode (d) are configuration changes where the PID and ViewModel survive; the notification shade (c) only pauses/inactivates focus."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                In interviews, separating <strong>configuration change</strong> from <strong>process death</strong> is
                one of the fastest ways to distinguish senior mobile engineers from beginners. Always test process death
                explicitly using <code>adb shell am kill &lt;package&gt;</code> after backgrounding, or Xcode&apos;s
                Stop button while backgrounded.
              </p>
              <Callout kind="production">
                On Android, combine <code>ViewModel</code> (fast UI survival across rotation) with{' '}
                <code>SavedStateHandle</code> (small keys/IDs surviving process death) and Room/SQLite (large drafts).
              </Callout>
            </>
          ),
        },
      ],
    },
    {
      id: 'sec-1-1-2-lmkd',
      number: '1.1.2',
      title: 'Process Priority, oom_score_adj & Android LMKD (PSI)',
      depth: 'mechanism',
      summary:
        'How Android scores every running process from -1000 to +1000, why modern Linux replaced the in-kernel lowmemorykiller with userspace lmkd driven by PSI stalls, and how to read a victim selection loop.',
      terms: ['oom_score_adj', 'LMKD', 'PSI', 'RSS', 'Cached App Freezer'],
      slides: [
        {
          id: 'm1-s5-oom-adj',
          title: 'The oom_score_adj Priority Ladder',
          subtitle: 'Android ActivityManagerService computes an integer score for every process as users switch apps.',
          tag: 'Mechanism',
          takeaway: 'Lower oom_score_adj means stronger protection; within a tied band, the largest RAM consumer dies first.',
          visual: <OomAdjBandsSvg />,
          notes: (
            <>
              <p>
                Because mobile devices run dozens of background apps concurrently, the kernel cannot guess which process
                matters to the human holding the screen. Android&apos;s <code>ActivityManagerService</code> (AMS)
                continuously writes an integer between <code>-1000</code> and <code>+1000</code> into{' '}
                <code>/proc/&lt;pid&gt;/oom_score_adj</code>.
              </p>
              <p>
                Notice the ordering rule: when memory runs tight, LMKD always picks from the <strong>highest numeric
                band</strong> first (usually <code>900–999</code> cached apps). If two apps share the exact same score
                (for example, both are idle cached processes at <code>adj 905</code>), LMKD kills the one with the{' '}
                <strong>largest RSS</strong> so it frees the most memory in a single kill.
              </p>
            </>
          ),
        },
        {
          id: 'm1-s6-lmkd-code',
          title: 'PSI-Driven Kill Loop Inside Android LMKD',
          subtitle: 'Why Android moved away from fixed minfree thresholds to Pressure Stall Information (PSI).',
          tag: 'Internals',
          takeaway: 'PSI measures actual time CPU threads stall waiting on memory reclaim, killing only when UX actually degrades.',
          visual: (
            <CodeWalkthrough
              title="Simplified LMKD Victim Selection (C)"
              filename="system/memory/lmkd/lmkd.cpp (simplified)"
              language="c"
              code={LMKD_PSI_CODE}
              steps={[
                {
                  title: 'Non-starvable daemon',
                  lines: [1, 2, 3],
                  tag: 'RT',
                  explanation:
                    'lmkd locks its own pages in RAM (mlockall) and runs at real-time priority so it stays responsive even while the rest of the phone is thrashing.',
                },
                {
                  title: 'Band floor filter',
                  lines: [8, 9],
                  tag: 'Policy',
                  explanation:
                    'Depending on PSI severity (LOW / MEDIUM / CRITICAL), lmkd raises or lowers min_score_adj—never touching foreground (0) unless the device is critically starved.',
                },
                {
                  title: 'Tie-break by largest RSS',
                  lines: [11, 12, 13, 14, 15],
                  tag: 'Heuristic',
                  explanation:
                    'Killing one 600 MB bloated cached app beats killing four tiny 80 MB apps: fewer cold-start penalties later and faster headroom recovery.',
                },
                {
                  title: 'Instant SIGKILL',
                  lines: [17, 18, 19],
                  tag: 'Reclaim',
                  explanation:
                    'SIGKILL cannot be caught, ignored, or delayed. The kernel immediately unmaps anonymous pages back to the free page allocator.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Older Android devices used fixed kernel <code>minfree</code> thresholds (e.g., &ldquo;kill a cached app
                whenever free RAM drops below 180 MB&rdquo;). That wasted memory on 12 GB phones and caused jitter on
                4 GB phones during bursty allocations.
              </p>
              <p>
                Modern Android uses Linux <strong>Pressure Stall Information (PSI)</strong> via <code>epoll</code> on{' '}
                <code>/proc/pressure/memory</code>. If threads spend &gt;70 ms out of a 1 s window stalled waiting on
                page reclaim, PSI fires <code>PSI_MEDIUM</code> and <code>lmkd</code> wakes immediately to kill a cached
                process—using the exact selection rule walked through above.
              </p>
              <Callout kind="pitfall">
                A bloated background RSS makes your app the #1 tie-break target inside the cached band. Trimming cached
                bitmaps on <code>onTrimMemory()</code> directly lowers your cold-start kill rate in production!
              </Callout>
            </>
          ),
        },
        {
          id: 'm1-s7-worked-lmkd',
          title: 'Worked Example: Which Cached Process Gets Killed?',
          subtitle: 'Exact tie-breaking calculation on a 4 GB budget Android device.',
          tag: 'Worked Math',
          takeaway: 'LMKD maximizes reclaimed bytes per kill inside the highest oom_score_adj tier.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Snapshot When Camera Requests +500 MB (Free RAM = 140 MB, Need &gt;= 420 MB Free)</div>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border-strong)', textAlign: 'left' }}>
                      <th style={{ padding: '0.4rem' }}>Process</th>
                      <th style={{ padding: '0.4rem' }}>oom_score_adj</th>
                      <th style={{ padding: '0.4rem' }}>RSS (Dirty)</th>
                      <th style={{ padding: '0.4rem' }}>Outcome</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.4rem' }}>CameraApp (Active)</td>
                      <td style={{ padding: '0.4rem' }} className="mono">0</td>
                      <td style={{ padding: '0.4rem' }} className="mono">680 MB</td>
                      <td style={{ padding: '0.4rem', color: 'var(--ok)', fontWeight: 700 }}>Protected</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.4rem' }}>MapsNav (FGS)</td>
                      <td style={{ padding: '0.4rem' }} className="mono">200</td>
                      <td style={{ padding: '0.4rem' }} className="mono">420 MB</td>
                      <td style={{ padding: '0.4rem', color: 'var(--ok)', fontWeight: 700 }}>Protected</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.4rem' }}>NotesApp (Cached)</td>
                      <td style={{ padding: '0.4rem' }} className="mono">900</td>
                      <td style={{ padding: '0.4rem' }} className="mono">110 MB</td>
                      <td style={{ padding: '0.4rem', color: 'var(--text-muted)' }}>Spared (smaller RSS)</td>
                    </tr>
                    <tr style={{ background: 'var(--danger-soft)' }}>
                      <td style={{ padding: '0.4rem', fontWeight: 700 }}>SocialApp (Cached)</td>
                      <td style={{ padding: '0.4rem' }} className="mono">900</td>
                      <td style={{ padding: '0.4rem', color: 'var(--danger)', fontWeight: 700 }} className="mono">390 MB</td>
                      <td style={{ padding: '0.4rem', color: 'var(--danger)', fontWeight: 700 }}>Killed #1 (140+390=530 MB)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <CheckQuestion
                prompt="In the table above, NotesApp (adj=900, 110 MB) and SocialApp (adj=900, 390 MB) are both cached, and the device needs 280 MB more headroom. Which app does LMKD kill first?"
                options={[
                  { id: 'a', label: 'NotesApp, because it was opened less recently' },
                  { id: 'b', label: 'MapsNav, because it uses 420 MB total' },
                  { id: 'c', label: 'SocialApp, because inside the highest adj band (900), it frees the most RSS (390 MB)' },
                  { id: 'd', label: 'CameraApp, because it caused the allocation spike' },
                ]}
                correctId="c"
                explanation="MapsNav (adj=200) and CameraApp (adj=0) are protected foreground/FGS bands. Among the tied adj=900 processes, lmkd picks SocialApp (390 MB) over NotesApp (110 MB) because one kill restores 140 + 390 = 530 MB > 420 MB needed."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how <strong>one kill</strong> solved the entire stall (140 MB + 390 MB = 530 MB free, beating the
                420 MB target). Also note how Android assigns slightly higher <code>oom_score_adj</code> steps (900, 905,
                910…) for older cached processes, so in real systems both recency (via adj step) and RSS size interact.
              </p>
              <Callout kind="research">
                Starting with Android 11–14, the <strong>Cached App Freezer</strong> uses Linux <code>cgroup v2</code>{' '}
                to stop all threads in cached processes after ~10 s in background, saving CPU and battery until the
                process is either thawed or killed by LMKD.
              </Callout>
            </>
          ),
        },
      ],
    },
  ],
};
