import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, SequenceDiagram, StateTrace } from '@/primitives';

function MobileSecurityVocabSvg() {
  return (
    <svg
      viewBox="0 0 820 265"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Mobile defense-in-depth layers from App Sandbox UID to OS Permission Gate, TEE, and Secure Enclave / StrongBox"
    >
      <text x="410" y="26" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--text)">
        Mobile Security Layers — Trust Boundaries From Software to Silicon
      </text>

      <rect x="24" y="50" width="176" height="175" rx="9" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="112" y="76" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--accent)">Layer 1: Sandbox</text>
      <text x="112" y="102" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">Unique Linux UID</text>
      <text x="112" y="120" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">SELinux / Seatbelt</text>
      <text x="112" y="144" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Blocks cross-app</text>
      <text x="112" y="160" textAnchor="middle" fontSize="10" fill="var(--text-muted)">file &amp; RAM reads</text>
      <text x="112" y="200" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">Even if buggy</text>

      <rect x="222" y="50" width="176" height="175" rx="9" fill="var(--teal-soft)" stroke="var(--teal-border)" strokeWidth="1.5" />
      <text x="310" y="76" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--teal)">Layer 2: Permissions</text>
      <text x="310" y="102" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">Runtime user prompt</text>
      <text x="310" y="120" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">One-time / Selected</text>
      <text x="310" y="144" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Camera, Mic, Location,</text>
      <text x="310" y="160" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Contacts, Photo Picker</text>
      <text x="310" y="200" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--teal)">Least privilege</text>

      <rect x="420" y="50" width="176" height="175" rx="9" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="508" y="76" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--purple)">Layer 3: TEE</text>
      <text x="508" y="102" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">ARM TrustZone</text>
      <text x="508" y="120" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">Isolated Secure OS</text>
      <text x="508" y="144" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Runs KeyMint / Gate-</text>
      <text x="508" y="160" textAnchor="middle" fontSize="10" fill="var(--text-muted)">keeper off normal OS</text>
      <text x="508" y="200" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">Blocks root dumps</text>

      <rect x="618" y="50" width="178" height="175" rx="9" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.8" />
      <text x="707" y="76" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ok)">Layer 4: Secure IC</text>
      <text x="707" y="102" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">iOS Secure Enclave</text>
      <text x="707" y="120" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">Android StrongBox</text>
      <text x="707" y="144" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Dedicated CPU, RAM,</text>
      <text x="707" y="160" textAnchor="middle" fontSize="10" fill="var(--text-muted)">RNG &amp; fault sensors</text>
      <text x="707" y="200" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">Keys never leave!</text>

      <text x="410" y="248" textAnchor="middle" fontSize="11" fill="var(--text-muted)">
        Stronger attacker resistance → (physical probing &amp; compromised kernel cannot extract StrongBox / SEP private keys)
      </text>
    </svg>
  );
}

function EnvelopeEncryptionSvg() {
  return (
    <svg
      viewBox="0 0 820 250"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Envelope encryption combining hardware-bound Key Encryption Key (KEK) in TEE or SEP with fast AES-256-GCM Data Encryption Key (DEK) for database files"
    >
      <defs>
        <marker id="encArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Hardware Box */}
      <rect x="24" y="28" width="236" height="190" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.8" />
      <text x="142" y="54" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ok)">
        Secure Enclave / StrongBox
      </text>
      <rect x="44" y="76" width="196" height="62" rx="7" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.2" />
      <text x="142" y="102" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        KEK (AES-256 / P-256)
      </text>
      <text x="142" y="122" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        Non-exportable hardware key
      </text>
      <text x="142" y="176" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">
        Wraps/unwraps 32-byte DEK only
      </text>
      <text x="142" y="194" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        (Fast! Avoids slow bulk IPC)
      </text>

      {/* App Sandbox Storage */}
      <rect x="304" y="28" width="232" height="190" rx="10" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="420" y="54" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--accent)">
        Keychain / Prefs Blob
      </text>
      <rect x="324" y="76" width="192" height="62" rx="7" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.2" />
      <text x="420" y="102" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Wrapped DEK (60 bytes)
      </text>
      <text x="420" y="122" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        12B IV + 32B CT + 16B Tag
      </text>
      <text x="420" y="176" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">
        Useless if stolen off disk
      </text>
      <text x="420" y="194" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        without KEK + device unlock
      </text>

      {/* Bulk App Data */}
      <rect x="578" y="28" width="218" height="190" rx="10" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="687" y="54" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--purple)">
        Large SQLite / Files
      </text>
      <rect x="598" y="76" width="178" height="62" rx="7" fill="var(--bg-elevated)" stroke="var(--purple-border)" strokeWidth="1.2" />
      <text x="687" y="102" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Encrypted DB (50 MB)
      </text>
      <text x="687" y="122" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        AES-256-GCM via DEK in RAM
      </text>
      <text x="687" y="176" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">
        Zero StrongBox bottleneck
      </text>
      <text x="687" y="194" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Full line-rate encryption
      </text>

      <line x1="260" y1="107" x2="300" y2="107" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#encArr)" />
      <text x="280" y="96" textAnchor="middle" fontSize="9.5" fill="var(--accent)">wrap</text>
      <line x1="536" y1="107" x2="574" y2="107" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#encArr)" />
      <text x="555" y="96" textAnchor="middle" fontSize="9.5" fill="var(--accent)">DEK</text>
    </svg>
  );
}

export const permissionsAndHardwareKeysTopic: Topic = {
  id: 'permissions-and-hardware-keys',
  number: '2.1',
  title: 'Runtime Permissions, Keychain & Android Keystore TEE/StrongBox',
  summary:
    'Defense-in-depth from sandbox UID isolation and scoped runtime permissions to Secure Enclave, Keychain accessibility classes, Android Keystore TEE/StrongBox, envelope encryption, and cryptographically bound biometric auth.',
  status: 'ready',
  sections: [
    {
      id: 'sec-2-1-1-permissions',
      number: '2.1.1',
      title: 'Mobile Threat Model & Runtime Permission Ergonomics',
      depth: 'concept',
      summary:
        'Why phones assume a hostile app next door and physical theft, how runtime permissions evolved toward one-time & picker-based access, and concrete privacy patterns.',
      terms: ['UID Isolation', 'Runtime Permission', 'Photo Picker', 'One-Time Permission', 'TEE', 'StrongBox'],
      slides: [
        {
          id: 'm2-s1-vocab',
          title: 'Four Trust Boundaries on a Modern Phone (Primer)',
          subtitle: 'Assume another installed app is malicious and assume the phone can be lost or rooted.',
          tag: 'Primer',
          takeaway: 'Private keys used for banking, passkeys, or tokens must never exist as raw bytes in normal app RAM.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MobileSecurityVocabSvg />
              <div className="lab-grid-3">
                <div className="panel-box">
                  <div className="panel-box-title">TEE (TrustZone)</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Hardware-enforced isolated mode on the main SoC CPU with separate memory protection.
                  </div>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title">Secure Enclave / StrongBox</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    A separate tamper-resistant chip (or dedicated isolated die) with its own RAM, RNG, and boot ROM.
                  </div>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title">Runtime Permission</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    A capability the user grants <em>just-in-time</em>—and can revoke at any moment in Settings (killing
                    your process!).
                  </div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Desktop programs often inherit all of a user&apos;s privileges the moment they launch. Mobile platforms
                are built around <strong>zero trust between apps</strong>: every installed app runs under its own
                Linux UID with SELinux (Android) or Seatbelt (iOS) rules preventing it from reading sibling app data.
              </p>
              <p>
                Even more importantly, modern phones protect cryptographic secrets <em>below the OS kernel</em> using
                a <strong>TEE</strong> (Trusted Execution Environment) or a dedicated chip (Apple{' '}
                <strong>Secure Enclave</strong> / Android <strong>StrongBox</strong>). Even if someone roots the
                phone, they cannot extract a non-exportable private key living inside StrongBox.
              </p>
            </>
          ),
        },
        {
          id: 'm2-s2-permissions-flow',
          title: 'Just-In-Time Permissions & Modern Picker Patterns',
          subtitle: 'Avoid install-time permission walls; prefer zero-permission system pickers in 2024–2026.',
          tag: 'Privacy UX',
          fragments: 2,
          takeaway: 'Never cache a permission grant in memory—always check status before accessing sensors or media.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Old Broad Permission (Avoid!)</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    • Android: <code>READ_EXTERNAL_STORAGE</code> (deprecated)<br />
                    • iOS: Full Photo Library / Always Location<br />
                    • High drop-off &amp; store review rejections.<br />
                    • Broad blast radius if app SDK is compromised.
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Modern Scoped Access (2024–2026)</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    • Android <strong>Photo Picker</strong>: 0 permissions granted; returns temp read-only URI.<br />
                    • iOS <strong>PHPickerViewController</strong> &amp; <strong>iOS 18 Contacts Access</strong> picker.<br />
                    • Approximate vs. Precise location &amp; One-Time grants.
                  </div>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Permission Revocation = Process Kill</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      If a user toggles Camera OFF in system Settings while backgrounded, both iOS and Android terminate
                      your process immediately so in-flight handles cannot linger.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Auto-Reset Hibernation</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Android 11+ automatically revokes dangerous permissions for unused apps after ~90 days. Always
                      handle re-prompts gracefully with rationale UI.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the huge architectural win of system pickers (<code>PickVisualMedia</code> on Android,{' '}
                <code>PHPicker</code> on iOS): the picker runs in a <strong>separate privileged system process</strong>.
                Your app never receives the broad permission to scan the user&apos;s entire camera roll—only a scoped
                handle to the exact two images the user tapped.
              </p>
              <Callout kind="pitfall">
                Never persist an Android Photo Picker <code>content://</code> URI expecting it to remain readable next
                month unless you explicitly take a persistable grant (or copy the bytes you need into{' '}
                <code>filesDir</code>).
              </Callout>
            </>
          ),
        },
        {
          id: 'm2-s3-perm-check',
          title: 'Retrieval Check: Permission Model & Revocation',
          subtitle: 'Verify the exact least-privilege pattern for avatar uploads.',
          tag: 'Check',
          takeaway: 'Use out-of-process system pickers whenever the user selects specific photos or contacts.',
          visual: (
            <CheckQuestion
              prompt="A chat app needs users to upload a single profile picture from their gallery. What is the BEST architecture on modern iOS (17+) and Android (14+)?"
              options={[
                { id: 'a', label: 'Request READ_MEDIA_IMAGES / Full Photo Library access on first cold launch' },
                { id: 'b', label: 'Store photos on public /sdcard so any helper app can resize them' },
                { id: 'c', label: 'Save a boolean hasPhotoPermission = true in SharedPreferences permanently' },
                { id: 'd', label: 'Launch the out-of-process Photo Picker / PHPicker (zero broad permissions required) and copy the chosen image bytes into private sandbox storage' },
              ]}
              correctId="d"
              explanation="Using Android Photo Picker / iOS PHPicker requires zero broad gallery permissions, eliminates scary permission prompts, passes Google Play / App Store privacy reviews cleanly, and respects least privilege."
            />
          ),
          notes: (
            <>
              <p>
                Option (a) violates Play Store&apos;s Photo and Video Permissions policy unless your core feature is a
                gallery/editor app. Option (c) breaks whenever the user revokes permissions or Android auto-resets them
                after inactivity.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'sec-2-1-2-hardware-keys',
      number: '2.1.2',
      title: 'Keychain, Keystore, Envelope Encryption & Biometric Binding',
      depth: 'internals',
      summary:
        'How Secure Enclave & StrongBox protect keys via envelope encryption, Keychain accessibility classes, why naive boolean Face ID checks are broken, and hardware attestation.',
      terms: ['Keychain', 'kSecAttrAccessible', 'Android Keystore', 'CryptoObject', 'Envelope Encryption', 'App Attest'],
      slides: [
        {
          id: 'm2-s4-envelope',
          title: 'Envelope Encryption: Bridging Fast Disk Crypto & Slow Silicon',
          subtitle: 'StrongBox is tamper-resistant but slow (~100 KB/s over I2C/SPI)—never encrypt a 50 MB DB inside it directly!',
          tag: 'Architecture',
          takeaway: 'Keep a small hardware KEK inside SEP/StrongBox to wrap a fast AES-256-GCM DEK in software RAM.',
          visual: <EnvelopeEncryptionSvg />,
          notes: (
            <>
              <p>
                Walk left-to-right through the three boxes:
              </p>
              <ol>
                <li>
                  <strong>KEK (Key Encryption Key):</strong> Generated inside StrongBox or Secure Enclave. It is{' '}
                  <em>non-exportable</em>—not even the OS kernel can print its bytes.
                </li>
                <li>
                  <strong>Wrapped DEK (60 bytes):</strong> When encrypting a 50 MB SQLite database, generate a random
                  32-byte Data Encryption Key (DEK), ask StrongBox to encrypt just those 32 bytes (producing a 12-byte
                  IV + 32-byte ciphertext + 16-byte GCM auth tag = 60 bytes), and store the wrapped DEK on disk.
                </li>
                <li>
                  <strong>Line-rate bulk crypto:</strong> At unlock time, unwrap the 32-byte DEK once into RAM and
                  encrypt/decrypt your 50 MB database at gigabytes/sec using ARMv8 hardware AES instructions. Zeroize
                  the DEK on lock/background!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'm2-s5-accessibility',
          title: 'Keychain Accessibility Classes & Keystore Flags',
          subtitle: 'Choosing the wrong accessibility flag breaks background sync or weakens theft protection.',
          tag: 'State Table',
          takeaway: 'Use ThisDeviceOnly classes for session tokens so keys never migrate via unencrypted backups.',
          visual: (
            <StateTrace
              title="Keychain / Keystore Access Policy Comparison"
              columns={['Policy / Flag', 'Behavior', 'Trade-Off']}
              steps={[
                {
                  label: 'WhenUnlockedThisDeviceOnly',
                  status: 'ok',
                  summary: 'Strongest default for foreground banking / auth tokens (iOS kSecAttrAccessibleWhenUnlockedThisDeviceOnly).',
                  state: {
                    'Locked Screen Access': 'Denied',
                    'Cloud/iCloud Backup': 'Excluded (device-bound)',
                    'Best For': 'OAuth refresh tokens, PIN-gated secrets',
                    'Pitfall': 'Silent background push fails while locked!',
                  },
                },
                {
                  label: 'AfterFirstUnlockThisDeviceOnly',
                  status: 'normal',
                  summary: 'Key unlocks after first passcode entry post-boot and stays accessible even when locked later.',
                  state: {
                    'Locked Screen Access': 'Allowed (after first unlock)',
                    'Cloud/iCloud Backup': 'Excluded (device-bound)',
                    'Best For': 'VoIP / E2EE push decryption in background',
                    'Pitfall': 'Slightly wider window if unlocked phone stolen',
                  },
                },
                {
                  label: 'WhenPasscodeSetThisDeviceOnly',
                  status: 'ok',
                  summary: 'Requires device passcode to exist; deleting the passcode deletes the Keychain item immediately.',
                  state: {
                    'Locked Screen Access': 'Denied',
                    'Cloud/iCloud Backup': 'Excluded (device-bound)',
                    'Best For': 'Hardware-bound signing keys & wallets',
                    'Pitfall': 'User loses items if they remove passcode',
                  },
                },
                {
                  label: 'Android StrongBox + Auth',
                  status: 'normal',
                  summary: 'KeyGenParameterSpec with setIsStrongBoxBacked(true) + setInvalidatedByBiometricEnrollment(true).',
                  state: {
                    'Locked Screen Access': 'Denied (requires CryptoObject)',
                    'Cloud/iCloud Backup': 'Never leaves chip',
                    'Best For': 'High-value transfer signing & passkeys',
                    'Pitfall': 'Older budget phones lack StrongBox -> fallback TEE',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                A classic production bug: an engineer uses <code>WhenUnlocked</code> for a Signal/WhatsApp-style
                Notification Service Extension. When a message arrives while the phone is locked in the user&apos;s
                pocket, Keychain returns <code>errSecInteractionNotAllowed</code> and decryption fails silently!
              </p>
              <p>
                Always include <code>ThisDeviceOnly</code> on secrets tied to one physical device, and on Android
                wrap <code>setIsStrongBoxBacked(true)</code> in a fallback check catching{' '}
                <code>StrongBoxUnavailableException</code> to degrade cleanly to TEE.
              </p>
            </>
          ),
        },
        {
          id: 'm2-s6-biometric-binding',
          title: 'Biometric Binding: Why Boolean Callbacks Are Broken',
          subtitle: 'Hooking onAuthenticationSucceeded() takes 3 lines of Frida unless hardware enforces a CryptoObject.',
          tag: 'Attack & Defense',
          takeaway: 'Always pass a CryptoObject (Android) or bind SecAccessControl directly to LAContext (iOS).',
          visual: (
            <SequenceDiagram
              title="Cryptographically Bound Biometric Signing (Cannot Be Hooked in Userspace)"
              actors={[
                { id: 'app', label: 'App Process', sublabel: 'Untrusted if rooted' },
                { id: 'bio', label: 'BiometricPrompt', sublabel: 'System UI daemon' },
                { id: 'tee', label: 'SEP / StrongBox', sublabel: 'Isolated silicon' },
                { id: 'srv', label: 'Backend API', sublabel: 'Verifies signature' },
              ]}
              steps={[
                {
                  from: 'app',
                  to: 'srv',
                  label: '1. Request challenge',
                  detail: 'Backend returns fresh one-time nonce (e.g., transfer $500 + nonce=9f3a).',
                },
                {
                  from: 'app',
                  to: 'bio',
                  label: '2. Prompt + CryptoObject',
                  detail: 'App initializes Cipher/Signature from Keystore key and passes CryptoObject to system prompt.',
                },
                {
                  from: 'bio',
                  to: 'tee',
                  label: '3. Signed Hardware AuthToken',
                  detail: 'After Face ID/fingerprint match, biometric HAL sends a hardware-HMACed AuthToken directly to TEE/SEP.',
                  cost: 'Never touches app RAM',
                },
                {
                  from: 'tee',
                  to: 'app',
                  label: '4. ECDSA Signature',
                  detail: 'Only if AuthToken is valid AND matches enrolled biometric set ID, chip signs the challenge.',
                  kind: 'return',
                },
                {
                  from: 'app',
                  to: 'srv',
                  label: '5. Submit Signature',
                  detail: 'Backend verifies signature using the previously registered public key.',
                  kind: 'return',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                If you only write <code>if (biometricSuccess) callTransferApi()</code>, a rooted attacker using Frida
                or Objection simply intercepts the Kotlin/Swift callback and forces it to call{' '}
                <code>onAuthenticationSucceeded()</code>—transferring money without touching the sensor!
              </p>
              <p>
                With <strong>cryptographic binding</strong> (steps 2–4), skipping the prompt leaves the attacker empty-
                handed because the TEE/StrongBox literally refuses to compute the ECDSA signature without the
                hardware-signed biometric token from step 3.
              </p>
              <Callout kind="research">
                Combine hardware-bound keys with <strong>Android Play Integrity + Key Attestation</strong> or{' '}
                <strong>iOS App Attest</strong> so your backend can cryptographically verify the public key genuinely
                originated inside unmodified Apple/Google-certified silicon.
              </Callout>
            </>
          ),
        },
        {
          id: 'm2-s7-check',
          title: 'Retrieval Check: StrongBox & Biometric Invalidation',
          subtitle: 'Check your understanding of hardware-enforced key protection.',
          tag: 'Check',
          takeaway: 'Never confuse local UI prompts with hardware-enforced cryptographic authorization.',
          visual: (
            <CheckQuestion
              prompt="An attacker who knows a victim's device passcode enrolls their own fingerprint in OS Settings and opens a banking app. Which defense stops them from silently using the victim's existing hardware signing key?"
              options={[
                { id: 'a', label: 'Enabling setInvalidatedByBiometricEnrollment(true) / biometryCurrentSet so the hardware permanently destroys/invalidates the key when the enrolled biometric set changes' },
                { id: 'b', label: 'Storing the bank AES key in SharedPreferences encoded with Base64' },
                { id: 'c', label: 'Disabling ProGuard/R8 obfuscation on the login screen' },
                { id: 'd', label: 'Checking a local boolean isBiometricValid in a ViewModel' },
              ]}
              correctId="a"
              explanation="Both Android Keystore (setInvalidatedByBiometricEnrollment(true)) and iOS Secure Enclave (SecAccessControlCreateFlags.biometryCurrentSet) bind keys to the hash/ID of the currently enrolled biometrics. Adding a new fingerprint immediately invalidates the key, forcing fresh server re-authentication."
            />
          ),
          notes: (
            <>
              <p>
                That single flag turns a passcode leak into a safe recovery event instead of a silent account takeover.
                Remember to catch <code>KeyPermanentlyInvalidatedException</code> gracefully in UX so legitimate users
                who add a new finger are prompted to log in with their password/passkey and re-generate the key.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
