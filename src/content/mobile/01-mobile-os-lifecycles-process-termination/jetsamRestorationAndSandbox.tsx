import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, MetricChart } from '@/primitives';
import { MobileLifecycleJetsamLab } from './labs/MobileLifecycleJetsamLab';

function MemoryTypesSvg() {
  return (
    <svg
      viewBox="0 0 820 265"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="iOS Jetsam phys_footprint calculation separating dirty and compressed memory from reclaimable clean memory"
    >
      <text x="410" y="26" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--text)">
        What Counts Toward iOS Jetsam Limit? (ri_phys_footprint)
      </text>

      {/* Clean memory */}
      <rect x="28" y="54" width="236" height="145" rx="9" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.6" />
      <text x="146" y="80" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ok)">Clean Memory</text>
      <text x="146" y="100" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">EXCLUDED from Jetsam limit</text>
      <line x1="48" y1="112" x2="244" y2="112" stroke="var(--ok-border)" strokeWidth="1" />
      <text x="46" y="134" fontSize="11.5" fill="var(--text-secondary)">• Read-only binary (__TEXT)</text>
      <text x="46" y="154" fontSize="11.5" fill="var(--text-secondary)">• Memory-mapped files (mmap)</text>
      <text x="46" y="174" fontSize="11.5" fill="var(--text-secondary)">• Unmodified framework pages</text>

      {/* Dirty memory */}
      <rect x="292" y="54" width="236" height="145" rx="9" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.8" />
      <text x="410" y="80" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--danger)">Dirty Memory</text>
      <text x="410" y="100" textAnchor="middle" fontSize="10.5" fill="var(--danger)">100% COUNTED (Cannot evict!)</text>
      <line x1="312" y1="112" x2="508" y2="112" stroke="var(--danger-border)" strokeWidth="1" />
      <text x="310" y="134" fontSize="11.5" fill="var(--text-secondary)">• Heap objects (malloc/ARC)</text>
      <text x="310" y="154" fontSize="11.5" fill="var(--text-secondary)">• Decoded UIImage / Metal bufs</text>
      <text x="310" y="174" fontSize="11.5" fill="var(--text-secondary)">• Thread stacks &amp; globals</text>

      {/* Compressed memory */}
      <rect x="556" y="54" width="236" height="145" rx="9" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.6" />
      <text x="674" y="80" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--warn)">Compressed Memory</text>
      <text x="674" y="100" textAnchor="middle" fontSize="10.5" fill="var(--warn)">COUNTED at original size!</text>
      <line x1="576" y1="112" x2="772" y2="112" stroke="var(--warn-border)" strokeWidth="1" />
      <text x="574" y="134" fontSize="11.5" fill="var(--text-secondary)">• Dormant dirty pages shrunk</text>
      <text x="574" y="154" fontSize="11.5" fill="var(--text-secondary)">  by WKdm in RAM (~2-3x)</text>
      <text x="574" y="174" fontSize="11.5" fill="var(--text-secondary)">• Still billed toward footprint</text>

      {/* Formula bar */}
      <rect x="28" y="214" width="764" height="36" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="410" y="236" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        phys_footprint = Dirty + Compressed (uncompressed equivalent) + Purgeable(non-volatile)
      </text>
    </svg>
  );
}

function SandboxLayoutSvg() {
  return (
    <svg
      viewBox="0 0 820 270"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Sandboxed per-app storage hierarchy for iOS Container vs Android App Data Directory"
    >
      {/* iOS Box */}
      <rect x="20" y="16" width="376" height="238" rx="10" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="208" y="42" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--accent)">
        iOS App Data Container (UUID Sandbox)
      </text>

      <rect x="38" y="58" width="340" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.2" />
      <text x="52" y="76" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">Documents/</text>
      <text x="52" y="90" fontSize="10.5" fill="var(--text-muted)">User files · iCloud Backed Up · Survives updates</text>

      <rect x="38" y="106" width="340" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.2" />
      <text x="52" y="124" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">Library/Application Support/</text>
      <text x="52" y="138" fontSize="10.5" fill="var(--text-muted)">App DBs · Opt out of backup via flag if derived</text>

      <rect x="38" y="154" width="340" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.2" />
      <text x="52" y="172" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">Library/Caches/</text>
      <text x="52" y="186" fontSize="10.5" fill="var(--text-muted)">No backup · OS purges when storage runs low</text>

      <rect x="38" y="202" width="340" height="38" rx="6" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.2" />
      <text x="52" y="220" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">tmp/</text>
      <text x="52" y="233" fontSize="10.5" fill="var(--text-muted)">No backup · Wiped whenever app is suspended/stopped</text>

      {/* Android Box */}
      <rect x="424" y="16" width="376" height="238" rx="10" fill="var(--teal-soft)" stroke="var(--teal-border)" strokeWidth="1.5" />
      <text x="612" y="42" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--teal)">
        Android App Sandbox (/data/user/0/pkg)
      </text>

      <rect x="442" y="58" width="340" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.2" />
      <text x="456" y="76" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">filesDir/</text>
      <text x="456" y="90" fontSize="10.5" fill="var(--text-muted)">Private files · Auto Backup (&lt;=25 MB) by default</text>

      <rect x="442" y="106" width="340" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.2" />
      <text x="456" y="124" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">noBackupFilesDir/</text>
      <text x="456" y="138" fontSize="10.5" fill="var(--text-muted)">Excluded from backup · Device-bound keys/tokens</text>

      <rect x="442" y="154" width="340" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.2" />
      <text x="456" y="172" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">cacheDir/</text>
      <text x="456" y="186" fontSize="10.5" fill="var(--text-muted)">No backup · Evicted under disk pressure</text>

      <rect x="442" y="202" width="340" height="38" rx="6" fill="var(--bg-elevated)" stroke="var(--purple-border)" strokeWidth="1.2" />
      <text x="456" y="220" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">databases/ &amp; MediaStore</text>
      <text x="456" y="233" fontSize="10.5" fill="var(--text-muted)">Private SQLite/Room; Scoped Storage for user media</text>
    </svg>
  );
}

const ATOMIC_SAVE_CODE = `# Safe atomic draft persistence + iOS backup exclusion rule (Python model)
import os, json, tempfile

def write_draft_atomic(sandbox_files_dir: str, draft_id: str, payload: dict) -> str:
    # 1. Keep serialized restoration payload well under Android's 1 MB Binder cap
    raw = json.dumps(payload).encode("utf-8")
    assert len(raw) < 64 * 1024, "Store only IDs/tiny state; put large blobs in SQLite"

    # 2. Write to temp file in SAME filesystem so os.replace() is an atomic rename
    target = os.path.join(sandbox_files_dir, f"{draft_id}.json")
    fd, tmp_path = tempfile.mkstemp(dir=sandbox_files_dir, suffix=".tmp")
    try:
        with os.fdopen(fd, "wb") as f:
            f.write(raw)
            f.flush()
            os.fsync(f.fileno())   # Survive sudden SIGKILL or battery pull
        os.replace(tmp_path, target)  # POSIX atomic inode swap
    except Exception:
        if os.path.exists(tmp_path):
            os.unlink(tmp_path)
        raise
    return target`;

export const jetsamRestorationAndSandboxTopic: Topic = {
  id: 'jetsam-restoration-and-sandbox',
  number: '1.2',
  title: 'iOS Jetsam, State Restoration & Sandboxed Storage',
  summary:
    'How iOS bills dirty and compressed memory via phys_footprint, high-water Jetsam limits, Android 1 MB Binder restoration caps, per-app sandbox directories, and an interactive lifecycle/Jetsam lab.',
  status: 'ready',
  sections: [
    {
      id: 'sec-1-2-1-jetsam',
      number: '1.2.1',
      title: 'iOS Jetsam, Dirty vs. Clean Memory & Footprint Limits',
      depth: 'internals',
      summary:
        'Understand why Apple XNU Jetsam uses ri_phys_footprint instead of resident set size, why clean mmap files are free from termination accounting, and how entitlements lift limits.',
      terms: ['Jetsam', 'ri_phys_footprint', 'Dirty Memory', 'Clean Memory', 'WKdm Compression', 'runningboardd'],
      slides: [
        {
          id: 'm1-s8-memory-types',
          title: 'Dirty vs. Clean vs. Compressed Memory on iOS',
          subtitle: 'XNU Jetsam kills apps using physical footprint, not naive total RSS.',
          tag: 'Internals',
          takeaway: 'Clean mmap pages can be evicted by reloading from disk; dirty heap/bitmap pages count 100% toward Jetsam.',
          visual: <MemoryTypesSvg />,
          notes: (
            <>
              <p>
                Every iOS app lives under a hard per-process ceiling enforced by the XNU kernel&apos;s{' '}
                <strong>Jetsam</strong> subsystem. Crucially, Apple does <em>not</em> measure raw RSS alone—because
                shared system libraries (UIKit, SwiftUI) are mapped clean and read-only.
              </p>
              <p>
                When you call <code>malloc()</code>, decode a JPEG into pixels, or write into a memory-mapped region,
                the kernel flips that 16 KB page to <strong>dirty</strong>. Under pressure, the kernel compresses old
                dirty pages using WKdm in RAM—but still charges their <em>uncompressed</em> weight to{' '}
                <code>phys_footprint</code> so an app cannot hide a leak behind compression.
              </p>
            </>
          ),
        },
        {
          id: 'm1-s9-jetsam-limits',
          title: 'Typical Jetsam Budgets & Extension Ceilings',
          subtitle: 'Extensions face brutally small memory caps because they run alongside a host app.',
          tag: 'Benchmarks',
          takeaway: 'A Notification Service Extension with 24 MB cap gets killed instantly if it decodes one full camera photo.',
          visual: (
            <MetricChart
              title="Representative iOS Jetsam Hard Ceilings (MB, varies by device RAM & entitlement)"
              defaultScale="linear"
              items={[
                {
                  label: 'Notification Service Ext.',
                  sublabel: 'Rich push image download & decrypt',
                  value: 24,
                  displayValue: '~24 MB',
                  tone: 'danger',
                },
                {
                  label: 'WidgetKit / Share Ext.',
                  sublabel: 'Home screen widget timeline render',
                  value: 30,
                  displayValue: '~30–120 MB',
                  tone: 'warn',
                },
                {
                  label: 'Foreground App (Older 4 GB)',
                  sublabel: 'Default without increased-memory-limit',
                  value: 2048,
                  displayValue: '~2,048 MB',
                  tone: 'accent',
                },
                {
                  label: 'Foreground App (6-8 GB Pro)',
                  sublabel: 'With increased-memory-limit entitlement',
                  value: 4500,
                  displayValue: '~3.5–5 GB',
                  tone: 'ok',
                },
              ]}
              footnote="Exact per-device limits are stored in jetsamproperties and reported in MetricKit MXMemoryMetric / JetsamEvent JSON logs."
            />
          ),
          notes: (
            <>
              <p>
                Notice the <strong>80× gap</strong> between a foreground app and a Notification Service Extension!
                If a rich-push extension downloads a 4000 × 3000 JPEG (~2 MB compressed) and calls naive{' '}
                <code>UIImage(data:)</code>, decoding it into RGBA consumes <code>48 MB</code>—instant Jetsam kill
                (<code>0x8badf00d</code>? No, <code>JetsamEvent</code> / termination reason{' '}
                <code>memorystatus</code>!).
              </p>
              <Callout kind="production">
                Always read <code>os_proc_available_memory()</code> on iOS before large allocations, and decode images
                at target thumbnail size using <code>ImageIO</code> (covered in Chapter 4).
              </Callout>
            </>
          ),
        },
        {
          id: 'm1-s10-jetsam-check',
          title: 'Worked Check: Diagnosing a Silent Memory Kill',
          subtitle: 'Why Jetsam deaths never appear as standard Swift/Obj-C stack-trace crash reports.',
          tag: 'Check',
          takeaway: 'Use MetricKit MXExitReasonMetrics and Android ApplicationExitInfo (API 30+) to quantify silent OOMs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Observing Kills on Android</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Call <code>ActivityManager.getHistoricalProcessExitReasons()</code> on next launch and inspect{' '}
                    <code>REASON_LOW_MEMORY</code>, <code>REASON_FREEZER</code>, or <code>REASON_EXCESSIVE_RESOURCE_USAGE</code>.
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Observing Kills on iOS</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Subscribe to <code>MetricKit</code> (<code>MXMetricManager</code>) for{' '}
                    <code>backgroundMemoryLimitExitCount</code> and foreground <code>memoryLimitExitCount</code>—no
                    third-party exception handler catches SIGKILL.
                  </div>
                </div>
              </div>
              <CheckQuestion
                prompt="A developer maps a 200 MB read-only SQLite reference dictionary file using mmap(PROT_READ) inside an iOS app. How does Jetsam count the unmodified pages of that mapping toward phys_footprint?"
                options={[
                  { id: 'a', label: '0 MB — unmodified file-backed read-only pages are clean and evictable' },
                  { id: 'b', label: '200 MB — every virtual address reserved is billed immediately' },
                  { id: 'c', label: '100 MB — Apple bills read-only mappings at half cost' },
                  { id: 'd', label: '400 MB — XNU duplicates read-only pages into compressed swap' },
                ]}
                correctId="a"
                explanation="Unmodified file-backed pages mapped read-only are Clean memory. XNU can drop them straight from RAM and fault them back from flash later, so they do not count toward ri_phys_footprint."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                This is why mapping large read-only assets (ML weights, search indexes, localization tables) with{' '}
                <code>Data(contentsOf: url, options: .mappedIfSafe)</code> is far safer on iOS than reading them into a
                heap buffer with <code>Data(contentsOf: url)</code>.
              </p>
              <p>
                On the flip side, remember that <em>writing</em> to an <code>mmap</code> region turns touched 16 KB
                pages dirty immediately, charging them against Jetsam.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'sec-1-2-2-sandbox',
      number: '1.2.2',
      title: 'State Restoration, Sandboxed Storage & Interactive Lab',
      depth: 'mechanism',
      summary:
        'Master the exact directory contracts on iOS and Android, respect the 1 MB Android Binder transaction cap during state restoration, persist drafts atomically, and experiment with the live simulator.',
      terms: ['TransactionTooLargeException', 'SavedStateHandle', '@SceneStorage', 'isExcludedFromBackup', 'noBackupFilesDir'],
      slides: [
        {
          id: 'm1-s11-sandbox-dirs',
          title: 'Sandboxed Storage Directories: Backup vs. Purge Rules',
          subtitle: 'Putting a 500 MB ML model in Documents/ will get your app rejected by App Review!',
          tag: 'Storage',
          fragments: 2,
          takeaway: 'Store only user-authored source-of-truth in backed-up folders; caches and derived blobs must be excluded.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <SandboxLayoutSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Why Backup Rules Bite</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Android Auto Backup silently skips your entire app backup once total data exceeds{' '}
                      <strong>25 MB</strong>. iOS users lose iCloud space if reproducible caches live in{' '}
                      <code>Documents/</code>.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Restoring Across Devices</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Keys tied to one phone&apos;s hardware Keystore/SEP fail to decrypt after cloud restore on a new
                      phone. Store those in <code>noBackupFilesDir</code> or exclude them explicitly.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Both platforms enforce strict POSIX UID sandboxing so App A cannot open App B&apos;s files. Inside your
                own container, every subfolder represents a contract around <strong>backup</strong> and{' '}
                <strong>OS-initiated eviction</strong>:
              </p>
              <ul>
                <li>
                  <strong>Critical invariant:</strong> Never assume a file saved in <code>cacheDir</code> or{' '}
                  <code>tmp/</code> still exists on the next app launch. The OS can purge it whenever flash drops low.
                </li>
                <li>
                  On Android, use <code>filesDir</code> for durable private records, <code>noBackupFilesDir</code> for
                  device-bound secrets, and <code>MediaStore</code> (Scoped Storage) for shared photos/videos.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'm1-s12-atomic-save',
          title: 'Safe State Restoration & the 1 MB Binder Trap',
          subtitle: 'Pass lightweight IDs in Bundle/SceneStorage and persist full drafts atomically on disk.',
          tag: 'Code Pattern',
          takeaway: 'Keep restoration bundles under ~50 KB; Android shares one 1 MB Binder buffer across the entire process.',
          visual: (
            <CodeWalkthrough
              title="Atomic File Write for Crash/SIGKILL-Safe Drafts"
              filename="draft_store.py"
              language="python"
              code={ATOMIC_SAVE_CODE}
              steps={[
                {
                  title: 'Respect the 1 MB Binder cap',
                  lines: [4, 5, 6],
                  tag: 'Limit',
                  explanation:
                    'Android serializes onSaveInstanceState Bundles over Binder into system_server. Exceeding 1 MB across ALL active Activities triggers TransactionTooLargeException!',
                },
                {
                  title: 'Temp file in same directory',
                  lines: [8, 9, 10],
                  tag: 'POSIX',
                  explanation:
                    'Creating the .tmp file on the same mount point guarantees os.replace() performs an atomic rename rather than a cross-device copy.',
                },
                {
                  title: 'fsync before rename',
                  lines: [11, 12, 13, 14, 15],
                  tag: 'Durability',
                  explanation:
                    'If SIGKILL or power loss strikes mid-write, either the old file stays intact or the complete new file appears—never a half-written corrupt JSON.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                A classic production crash on Android is <code>TransactionTooLargeException</code> during{' '}
                <code>onStop()</code>: an engineer puts a list of 300 search result DTOs into{' '}
                <code>SavedStateHandle</code> or <code>Bundle</code>. Even if each screen only saves 400 KB, three
                stacked Activities total 1.2 MB—blowing past the shared 1 MB Binder mmap buffer!
              </p>
              <p>
                The production architecture is simple: save only the <strong>query string, scroll index, and record
                ID</strong> in <code>SavedStateHandle</code> / <code>@SceneStorage</code> (typically &lt; 2 KB), and
                re-load large records from SQLite/Room/SwiftData written via atomic rename.
              </p>
            </>
          ),
        },
        {
          id: 'm1-s13-lab',
          title: 'Interactive Lab: Lifecycle, LMKD / Jetsam & Sandbox Simulator',
          subtitle: 'Save a snapshot (or skip it!), background CheckoutApp, trigger memory spikes, and watch which processes survive.',
          tag: 'Lab',
          takeaway: 'Toggle Android LMKD vs. iOS Jetsam to see oom_score_adj and priority bands behave under pressure.',
          visual: <MobileLifecycleJetsamLab />,
          notes: (
            <>
              <p>
                Try two experiments inside the simulator:
              </p>
              <ol>
                <li>
                  Click <strong>2. Background App</strong> → <strong>3. Camera Spike</strong> twice (without saving) →{' '}
                  <strong>4. Relaunch Checkout</strong>. Watch the unsaved state vanish after the silent SIGKILL!
                </li>
                <li>
                  Reset, click <strong>1. Save Snapshot</strong> first, repeat steps 2–4, and observe seamless cold-start
                  restoration. Also switch between <strong>Android (LMKD)</strong> and <strong>iOS (Jetsam)</strong>{' '}
                  to compare directory backup rules side-by-side.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'm1-s14-check',
          title: 'Retrieval Check: State Restoration & Backup Policy',
          subtitle: 'Verify the storage + Binder contract before moving to Chapter 2 (Mobile Security).',
          tag: 'Check',
          takeaway: 'Never store reproducible caches in Documents/ or full DTO lists inside Android Bundles.',
          visual: (
            <CheckQuestion
              prompt="Which pair of decisions is BEST for an offline podcast player supporting both iOS and Android?"
              scenario="Each episode MP3 is 80 MB (re-downloadable), while playback position and queue order are 4 KB total."
              options={[
                { id: 'a', label: 'Put MP3s in iOS Documents/ & Android Bundle; put queue order in tmp/' },
                { id: 'b', label: 'Put MP3s in cacheDir (Android) / Library/Caches (iOS) or App Support marked excluded from backup; put queue position in durable filesDir/SQLite and only episode ID in SavedStateHandle/@SceneStorage' },
                { id: 'c', label: 'Put MP3s in Android noBackupFilesDir and pass raw audio bytes in onSaveInstanceState' },
                { id: 'd', label: 'Put everything in iOS tmp/ so the OS keeps memory usage minimal' },
              ]}
              correctId="b"
              explanation="Re-downloadable 80 MB episodes must be excluded from cloud backup (Library/Caches or excluded App Support on iOS; cacheDir or excluded files on Android). Tiny playback metadata (4 KB) belongs in durable storage, while SavedStateHandle / @SceneStorage holds only the active episode ID."
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly every rule from Chapter 1 fits together: RAM is ephemeral (Jetsam/LMKD), Binder
                state bundles are tiny (&lt; 1 MB), <code>tmp/</code> and <code>Caches/</code> can disappear at any
                time, and cloud backups stay fast when derived assets are excluded.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
