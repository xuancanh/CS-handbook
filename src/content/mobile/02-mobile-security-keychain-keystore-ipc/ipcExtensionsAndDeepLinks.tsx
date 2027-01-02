import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, SequenceDiagram } from '@/primitives';
import { KeystoreBinderDeepLinkLab } from './labs/KeystoreBinderDeepLinkLab';

function BinderZeroCopySvg() {
  return (
    <svg
      viewBox="0 0 820 265"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Android Binder single-copy IPC architecture using kernel mmap shared buffer versus traditional 2-copy Unix pipes"
    >
      <defs>
        <marker id="bndArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <text x="410" y="26" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--text)">
        Android Binder IPC: 1-Copy Kernel Transaction (Shared mmap Pool)
      </text>

      {/* Client */}
      <rect x="24" y="54" width="210" height="120" rx="9" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="129" y="80" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--accent)">Client App (UID 10142)</text>
      <text x="129" y="106" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">Parcel bytes in user RAM</text>
      <text x="129" y="128" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">ioctl(BINDER_WRITE_READ)</text>
      <text x="129" y="152" textAnchor="middle" fontSize="10" fill="var(--accent)">Sends PID/UID unforgeably</text>

      {/* Kernel Binder */}
      <rect x="294" y="54" width="232" height="120" rx="9" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.8" />
      <text x="410" y="80" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--purple)">Kernel /dev/binder Driver</text>
      <rect x="314" y="96" width="192" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--purple-border)" strokeWidth="1.2" />
      <text x="410" y="116" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">Single copy_from_user()</text>
      <text x="410" y="132" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">1 MB - 8 KB shared ring buffer</text>
      <text x="410" y="160" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">Stamps kernel caller UID/PID</text>

      {/* Server */}
      <rect x="586" y="54" width="210" height="120" rx="9" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="691" y="80" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ok)">Server / system_server</text>
      <text x="691" y="106" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">Reads mapped kernel page</text>
      <text x="691" y="128" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--ok)">ZERO 2nd copy! (mmap RO)</text>
      <text x="691" y="152" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Checks getCallingUid()</text>

      <line x1="234" y1="114" x2="290" y2="114" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#bndArr)" />
      <line x1="526" y1="114" x2="582" y2="114" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#bndArr)" />

      {/* Bottom comparison strip */}
      <rect x="24" y="196" width="772" height="50" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.2" />
      <text x="410" y="217" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Why Binder Beats Pipes/Sockets on Mobile: 1 copy (vs 2) + unforgeable kernel UID + object ref-counting + iOS XPC analog
      </text>
      <text x="410" y="235" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        Trap: The entire receiving process shares ONE 1 MB (minus 8 KB guard) mmap pool across concurrent sync calls!
      </text>
    </svg>
  );
}

function ExtensionsAndGroupsSvg() {
  return (
    <svg
      viewBox="0 0 820 245"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="iOS Host App and App Extension separate processes sharing data through an encrypted App Group container and XPC"
    >
      <rect x="24" y="26" width="236" height="190" rx="10" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="142" y="54" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--accent)">Host App Process</text>
      <text x="142" y="78" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">Jetsam: ~2–4 GB</text>
      <rect x="44" y="96" width="196" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1" />
      <text x="142" y="122" textAnchor="middle" fontSize="11" fill="var(--text-secondary)">Full UI &amp; Sync Engine</text>
      <text x="142" y="170" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">Private Sandbox Container</text>
      <text x="142" y="188" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Not readable by extensions</text>

      <rect x="292" y="42" width="236" height="158" rx="10" fill="var(--teal-soft)" stroke="var(--teal-border)" strokeWidth="1.8" />
      <text x="410" y="70" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--teal)">Shared App Group</text>
      <text x="410" y="92" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--teal)">group.com.example.shared</text>
      <rect x="312" y="108" width="196" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--teal-border)" strokeWidth="1" />
      <text x="410" y="130" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">SQLite (WAL) / UserDefaults</text>
      <text x="410" y="170" textAnchor="middle" fontSize="10" fill="var(--text-muted)">+ Keychain Access Group</text>
      <text x="410" y="185" textAnchor="middle" fontSize="10" fill="var(--text-muted)">(File lock! Avoid 0xdead10cc)</text>

      <rect x="560" y="26" width="236" height="190" rx="10" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="678" y="54" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--warn)">App Extension Process</text>
      <text x="678" y="78" textAnchor="middle" fontSize="10.5" fill="var(--danger)">Jetsam: ~24–120 MB!</text>
      <rect x="580" y="96" width="196" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1" />
      <text x="678" y="122" textAnchor="middle" fontSize="11" fill="var(--text-secondary)">Widget / Share / Push Ext.</text>
      <text x="678" y="170" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">Short-lived, separate PID</text>
      <text x="678" y="188" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Uses Mach XPC under hood</text>

      <line x1="260" y1="120" x2="292" y2="120" stroke="var(--teal)" strokeWidth="2" />
      <line x1="528" y1="120" x2="560" y2="120" stroke="var(--teal)" strokeWidth="2" />
    </svg>
  );
}

const BINDER_DEFENSE_CODE = `// Hardened Android Binder / Intent handler checklist (C-style kernel & IPC boundary)
// 1. Kernel stamps real calling UID during binder_transaction(); never trust Intent extras!
int handle_sensitive_action(const struct binder_transaction_data *tr, const char *caller_pkg) {
    uid_t real_uid = tr->sender_euid; // Unforgeable kernel identity
    if (!is_signature_trusted(real_uid, caller_pkg)) {
        return -EPERM; // Reject spoofed caller claiming to be our companion app
    }
    return execute_action(tr->data.ptr.buffer);
}

// 2. When issuing a PendingIntent (e.g., notification tap), lock it immutable:
//    PendingIntent.getActivity(ctx, reqCode, explicitIntent,
//        PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);`;

export const ipcExtensionsAndDeepLinksTopic: Topic = {
  id: 'ipc-extensions-and-deep-links',
  number: '2.2',
  title: 'Binder IPC, Intent Hijacking, App Extensions & Universal/App Links',
  summary:
    'How Android Binder delivers 1-copy authenticated IPC, how to stop Intent/PendingIntent hijacking, iOS App Extension 0xdead10cc lock pitfalls, verified Universal/App Links, and the interactive security lab.',
  status: 'ready',
  sections: [
    {
      id: 'sec-2-2-1-binder',
      number: '2.2.1',
      title: 'Binder IPC, 1 MB Pool & Intent Hijacking',
      depth: 'mechanism',
      summary:
        'See why Android uses a custom kernel driver (/dev/binder) instead of POSIX pipes, verify caller identity via kernel UID, and eliminate Intent & PendingIntent vulnerabilities.',
      terms: ['Binder', 'mmap', 'sender_euid', 'Intent Hijacking', 'PendingIntent', 'FLAG_IMMUTABLE', 'XPC'],
      slides: [
        {
          id: 'm2-s8-binder-arch',
          title: 'Android Binder: 1-Copy IPC With Kernel-Stamped Identity',
          subtitle: 'Every Activity launch, permission check, and system service call rides over /dev/binder.',
          tag: 'Internals',
          takeaway: 'Binder cuts IPC copies in half via mmap and hands receivers an unforgeable caller UID/PID.',
          visual: <BinderZeroCopySvg />,
          notes: (
            <>
              <p>
                With standard Unix pipes or sockets, sending a message from Process A to Process B copies bytes twice:
                A → kernel buffer → B. Android runs thousands of IPC calls per second (windowing, audio, telephony,
                AMS), so Binder maps the same physical page read-only into Process B&apos;s address space—cutting it to
                a <strong>single copy</strong> from A straight into that shared kernel buffer.
              </p>
              <p>
                On iOS, <strong>Mach messages / XPC</strong> provide the closest equivalent, launching sandboxed helper
                processes and extensions on demand while carrying kernel-verified audit tokens.
              </p>
            </>
          ),
        },
        {
          id: 'm2-s9-intent-hijack',
          title: 'Caller Verification & Stopping Intent / PendingIntent Hijacking',
          subtitle: 'Never trust an Intent extra string that says from="com.mybank.app"—verify the kernel UID.',
          tag: 'Security',
          takeaway: 'Default exported="false", always use explicit Intents for internal hops, and pass FLAG_IMMUTABLE.',
          visual: (
            <CodeWalkthrough
              title="Binder Identity Check & Immutable PendingIntent"
              filename="binder_auth_guard.c"
              language="c"
              code={BINDER_DEFENSE_CODE}
              steps={[
                {
                  title: 'Kernel-stamped sender_euid',
                  lines: [3, 4, 5],
                  tag: 'Auth',
                  explanation:
                    'The kernel Binder driver writes sender_euid directly from the calling task credential struct. Apps cannot spoof it.',
                },
                {
                  title: 'Signature check, not package string',
                  lines: [5, 6, 7],
                  tag: 'Trust',
                  explanation:
                    'Compare the caller UID against your verified signing certificate (signature permission), not just an untrusted extra string.',
                },
                {
                  title: 'Lock PendingIntents immutable',
                  lines: [11, 12, 13],
                  tag: 'Defense',
                  explanation:
                    'A mutable implicit PendingIntent lets a malicious receiver fill in target component and hijack your app permissions (confused deputy attack).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Remember the <strong>confused deputy</strong> attack: when you hand a{' '}
                <code>PendingIntent</code> to another app (like a notification shade or wearable companion), that app
                can execute the Intent <em>with your app&apos;s UID and permissions</em>. If the PendingIntent is
                mutable and wraps an implicit Intent, the attacker rewrites its destination to steal your private
                <code>content://</code> file URIs!
              </p>
            </>
          ),
        },
        {
          id: 'm2-s10-binder-check',
          title: 'Retrieval Check: Binder & Intent Safety',
          subtitle: 'Spot the exact vulnerability in cross-app Android IPC.',
          tag: 'Check',
          takeaway: 'Implicit Intents + mutable PendingIntents are the #1 mobile confused-deputy flaw.',
          visual: (
            <CheckQuestion
              prompt="An Android app passes a mutable PendingIntent wrapping an implicit Intent (no target package/class) to a third-party alarm widget. What attack becomes possible?"
              options={[
                { id: 'a', label: 'The widget can mutate the Intent target and extras, firing it with the victim app identity and permissions (confused deputy)' },
                { id: 'b', label: 'The widget overflows the 1 MB Binder buffer causing memory corruption' },
                { id: 'c', label: 'Android automatically converts the Intent into an iOS XPC call' },
                { id: 'd', label: 'The app loses StrongBox key attestation permanently' },
              ]}
              correctId="a"
              explanation="A mutable PendingIntent delegates your app's UID/authority to the receiver. Wrapping an implicit Intent lets a malicious receiver rewrite the component/action/data URI and trigger internal non-exported components or leak URI grants."
            />
          ),
          notes: (
            <>
              <p>
                Since Android 12 (API 31), the OS enforces explicitly declaring either <code>FLAG_IMMUTABLE</code> or{' '}
                <code>FLAG_MUTABLE</code> on every PendingIntent; Android 14+ further throws on mutable implicit
                PendingIntents.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'sec-2-2-2-extensions-links',
      number: '2.2.2',
      title: 'App Extensions, Universal Links & Android App Links',
      depth: 'mechanism',
      summary:
        'Coordinate host apps and sandboxed extensions safely via App Groups, avoid the infamous iOS 0xdead10cc crash, verify HTTPS deep links cleanly, and practice inside the security lab.',
      terms: ['App Extension', 'App Group', '0xdead10cc', 'Universal Links', 'Android App Links', 'assetlinks.json'],
      slides: [
        {
          id: 'm2-s11-extensions',
          title: 'App Extensions & Shared Containers (Watch Out for 0xdead10cc!)',
          subtitle: 'Extensions are separate short-lived processes with tiny memory budgets and shared file locks.',
          tag: 'Architecture',
          fragments: 2,
          takeaway: 'Never hold a SQLite file lock inside a shared App Group when iOS suspends your app (crash 0xdead10cc).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <ExtensionsAndGroupsSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">The 0xdead10cc Kill</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      If your host app is suspended while holding a POSIX file lock on a shared App Group SQLite DB, a
                      Widget extension would deadlock trying to read it—so iOS kills the host with exit code{' '}
                      <code>0xdead10cc</code> (&ldquo;dead lock&rdquo;)!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Keychain Sharing</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Share auth tokens across host app &amp; extensions via a <strong>Keychain Access Group</strong>{' '}
                      (and avoid <code>NSFileProtectionComplete</code> on shared DBs needed while locked).
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                iOS engineers famously memorize hex crash code <code>0xdead10cc</code> (&ldquo;dead lock&rdquo;): it
                means your app got suspended while holding an exclusive file lock on shared container storage (like an
                App Group SQLite database). Fix it by finishing transactions inside a background task assertion or
                using snapshot handoff files written atomically.
              </p>
            </>
          ),
        },
        {
          id: 'm2-s12-deeplinks',
          title: 'Universal Links (iOS) & App Links (Android) Handshake',
          subtitle: 'Why custom schemes (myapp://) fail for OAuth and how bidirectional HTTPS proof eliminates spoofing.',
          tag: 'Protocol',
          takeaway: 'Only HTTPS links backed by a verified /.well-known/ JSON proof bind a domain exclusively to your app.',
          visual: (
            <SequenceDiagram
              title="Verified Domain Binding (Bidirectional Proof)"
              actors={[
                { id: 'os', label: 'iOS / Android OS', sublabel: 'Verifier daemon' },
                { id: 'web', label: 'HTTPS Origin', sublabel: 'pay.example' },
                { id: 'app', label: 'Your App', sublabel: 'Signed binary' },
              ]}
              steps={[
                {
                  from: 'app',
                  to: 'os',
                  label: '1. Claim domain',
                  detail: 'App declares applinks:pay.example (iOS Associated Domains) or autoVerify="true" (AndroidManifest).',
                },
                {
                  from: 'os',
                  to: 'web',
                  label: '2. Fetch /.well-known/ proof',
                  detail: 'On install/update, OS downloads apple-app-site-association or assetlinks.json over TLS (HTTP 200, no redirect).',
                },
                {
                  from: 'web',
                  to: 'os',
                  label: '3. Signed Identity JSON',
                  detail: 'JSON lists Apple TeamID.BundleID or Android package_name + SHA-256 Play App Signing cert fingerprint.',
                  kind: 'return',
                },
                {
                  from: 'os',
                  to: 'app',
                  label: '4. Verified Route',
                  detail: 'When user taps https://pay.example/approve, OS routes directly to your app with zero chooser dialog!',
                  kind: 'return',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Custom URL schemes (<code>mybank://oauth</code>) are <strong>first-come, unverified claims</strong>:
                a malicious app can register the same scheme and hijack OAuth authorization codes. Always use{' '}
                <strong>Universal Links</strong> (iOS) and <strong>Android App Links</strong> (plus PKCE for OAuth!) so
                only the owner of both the HTTPS domain and the app signing key can receive the link.
              </p>
              <Callout kind="pitfall">
                Common production break: forgetting to include <strong>Google Play App Signing&apos;s</strong> SHA-256
                key fingerprint (not just your local upload keystore!) inside <code>assetlinks.json</code>.
              </Callout>
            </>
          ),
        },
        {
          id: 'm2-s13-lab',
          title: 'Interactive Lab: Keystore TEE, Binder IPC & Deep Link Security',
          subtitle: 'Switch between all three tabs to test hardware key gating, Intent hijacking, and Universal Link checks.',
          tag: 'Lab',
          takeaway: 'Every layer fails loudly when you toggle off hardware binding, immutability, or HTTPS verification.',
          visual: <KeystoreBinderDeepLinkLab />,
          notes: (
            <>
              <p>
                Run through these three quick experiments:
              </p>
              <ol>
                <li>
                  <strong>Hardware Keys tab:</strong> Toggle <em>Attacker enrolled new fingerprint</em> and click{' '}
                  <em>Sign via CryptoObject</em>—watch invalidation fire. Then compare against <em>Naive Boolean Check</em>.
                </li>
                <li>
                  <strong>Binder &amp; Intents tab:</strong> Uncheck <code>FLAG_IMMUTABLE</code> and simulate the
                  malicious probe.
                </li>
                <li>
                  <strong>App / Universal Links tab:</strong> Toggle between <code>myapp://</code> and{' '}
                  <code>https://</code> with a mismatched SHA-256 cert fingerprint.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'm2-s14-check',
          title: 'Retrieval Check: App Links Deployment Pitfall',
          subtitle: 'Spot why verified Android App Links silently show a chooser dialog after Play Store release.',
          tag: 'Check',
          takeaway: 'Verify assetlinks.json against the store re-signing certificate, not just your debug/upload key.',
          visual: (
            <CheckQuestion
              prompt="Your Android App Links work on debug builds installed via adb, but after publishing to Google Play production, tapping https://shop.example/item opens Chrome instead. What is the most likely root cause?"
              options={[
                { id: 'a', label: 'Universal Links only work on Wi-Fi, not cellular networks' },
                { id: 'b', label: 'Google Play App Signing re-signs the release APK with a different certificate whose SHA-256 fingerprint is missing from assetlinks.json' },
                { id: 'c', label: 'Android disables HTTPS verification for apps targeting API 34+' },
                { id: 'd', label: 'You must switch to a custom scheme shop:// to avoid browser fallback' },
              ]}
              correctId="b"
              explanation="When Play App Signing is enabled, Google signs user-facing APKs with the App Signing key (not your upload key). Unless that SHA-256 fingerprint is listed in /.well-known/assetlinks.json (served HTTP 200 without redirects), verification fails and Android falls back to the browser."
            />
          ),
          notes: (
            <>
              <p>
                Staff tip: test verification state directly via{' '}
                <code>adb shell pm get-app-links &lt;package&gt;</code> and re-check with{' '}
                <code>adb shell pm verify-app-links --re-verify &lt;package&gt;</code>.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
