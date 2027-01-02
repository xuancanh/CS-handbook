import { useState } from 'react';
import { Fingerprint, KeyRound, Link2, Lock, ShieldAlert, ShieldCheck, Unlock } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'keystore' | 'ipc' | 'deeplink';
type HardwareTier = 'software' | 'tee' | 'strongbox';

export function KeystoreBinderDeepLinkLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('keystore');

  // Keystore state
  const [tier, setTier] = useState<HardwareTier>('strongbox');
  const [bindBiometric, setBindBiometric] = useState(true);
  const [invalidateOnNewBio, setInvalidateOnNewBio] = useState(true);
  const [deviceUnlocked, setDeviceUnlocked] = useState(true);
  const [newFingerEnrolled, setNewFingerEnrolled] = useState(false);
  const [keystoreMsg, setKeystoreMsg] = useState(
    'Ready: try signing a payment token with StrongBox + CryptoObject binding.'
  );
  const [keystoreTone, setKeystoreTone] = useState<'ok' | 'warn' | 'danger'>('ok');

  // IPC state
  const [explicitIntent, setExplicitIntent] = useState(true);
  const [flagImmutable, setFlagImmutable] = useState(true);
  const [exportedComponent, setExportedComponent] = useState(false);
  const [ipcResult, setIpcResult] = useState<{ msg: string; tone: 'ok' | 'warn' | 'danger' }>({
    msg: 'Select configurations and click "Simulate Malicious App Probe".',
    tone: 'ok',
  });

  // Deep link state
  const [schemeMode, setSchemeMode] = useState<'custom' | 'universal'>('universal');
  const [aasaValid, setAasaValid] = useState(true);
  const [shaMatch, setShaMatch] = useState(true);
  const [linkResult, setLinkResult] = useState<{ msg: string; tone: 'ok' | 'warn' | 'danger' }>({
    msg: 'Click "Launch https://pay.example/approve" to verify OS routing.',
    tone: 'ok',
  });

  const transition = reducedMotion ? undefined : { transition: 'all 180ms ease' };

  const attemptSign = (viaCryptoObject: boolean) => {
    if (tier === 'software') {
      setKeystoreTone('danger');
      setKeystoreMsg(
        'WEAK: Software-only key lives in app process memory / disk. Rooted attacker can extract the private key directly.'
      );
      return;
    }
    if (!deviceUnlocked) {
      setKeystoreTone('warn');
      setKeystoreMsg(
        'BLOCKED by hardware gatekeeper: Device is locked (AfterFirstUnlock / WhenUnlocked policy prevents key release).'
      );
      return;
    }
    if (bindBiometric && newFingerEnrolled && invalidateOnNewBio) {
      setKeystoreTone('danger');
      setKeystoreMsg(
        'KEY PERMANENTLY INVALIDATED (KeyPermanentlyInvalidatedException / errSecItemNotFound): New biometric enrolled! Forces re-authentication.'
      );
      return;
    }
    if (bindBiometric && !viaCryptoObject) {
      setKeystoreTone('danger');
      setKeystoreMsg(
        'BYPASS RISK! Checking BiometricPrompt boolean in Kotlin/Swift without passing CryptoObject lets Frida hook the callback and skip Face ID/Touch ID.'
      );
      return;
    }
    setKeystoreTone('ok');
    setKeystoreMsg(
      tier === 'strongbox'
        ? 'SECURE: Isolated StrongBox / Secure Enclave chip verified biometric auth token inside hardware and returned ECDSA P-256 signature without exposing private key.'
        : 'SECURE (TEE): TrustZone signed payload inside isolated world; private key never entered Android/Linux RAM.'
    );
  };

  const probeIpc = () => {
    if (exportedComponent) {
      setIpcResult({
        msg: 'HIJACKED (Exported Surface): Unprivileged app invoked your internal Activity/Service directly without signature permission!',
        tone: 'danger',
      });
      return;
    }
    if (!explicitIntent) {
      setIpcResult({
        msg: 'HIJACKED (Implicit Intent Intercept): Attacker registered a matching <intent-filter> and intercepted sensitive extras/token!',
        tone: 'danger',
      });
      return;
    }
    if (!flagImmutable) {
      setIpcResult({
        msg: 'HIJACKED (Mutable PendingIntent): Third-party notification listener mutated empty fields inside your PendingIntent to hijack target component & URI!',
        tone: 'danger',
      });
      return;
    }
    setIpcResult({
      msg: 'DEFENDED: Internal component has exported="false", Intent specifies exact package/class, and PendingIntent sets FLAG_IMMUTABLE.',
      tone: 'ok',
    });
  };

  const testDeepLink = () => {
    if (schemeMode === 'custom') {
      setLinkResult({
        msg: 'SPOOFABLE (Custom Scheme myapp://): Any rogue app can declare myapp:// in its manifest/Info.plist and steal OAuth redirect codes!',
        tone: 'danger',
      });
      return;
    }
    if (!aasaValid || !shaMatch) {
      setLinkResult({
        msg: 'VERIFICATION FAILED: OS falls back to the system browser (Safari / Chrome) instead of silently launching an unverified app.',
        tone: 'warn',
      });
      return;
    }
    setLinkResult({
      msg: 'VERIFIED UNIVERSAL / APP LINK: OS validated HTTPS /.well-known/ file + app signature (TeamID.BundleID / SHA-256 cert). Routed directly to your app!',
      tone: 'ok',
    });
  };

  return (
    <CustomLab
      title="Keystore TEE, Binder IPC & Deep Link Security Lab"
      badge="Interactive Lab"
      actions={
        <>
          <button
            type="button"
            className={`step-btn ${tab === 'keystore' ? 'active' : ''}`}
            onClick={() => setTab('keystore')}
          >
            <KeyRound size={13} /> Hardware Keys
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'ipc' ? 'active' : ''}`}
            onClick={() => setTab('ipc')}
          >
            <Lock size={13} /> Binder &amp; Intents
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'deeplink' ? 'active' : ''}`}
            onClick={() => setTab('deeplink')}
          >
            <Link2 size={13} /> App / Universal Links
          </button>
        </>
      }
    >
      {tab === 'keystore' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              gap: '0.75rem',
            }}
          >
            <div className="panel-box" style={{ minWidth: 0 }}>
              <div className="panel-box-title">Key Backing &amp; Policy</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '0.6rem' }}>
                {(['software', 'tee', 'strongbox'] as HardwareTier[]).map((t) => (
                  <button
                    key={t}
                    type="button"
                    className={`step-btn ${tier === t ? 'active' : ''}`}
                    onClick={() => setTier(t)}
                  >
                    {t === 'software' ? 'Software' : t === 'tee' ? 'TEE (TrustZone)' : 'StrongBox / SEP'}
                  </button>
                ))}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.8rem' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={bindBiometric}
                    onChange={(e) => setBindBiometric(e.target.checked)}
                  />
                  Require Biometric Auth (<code>SecAccessControl</code> / <code>setUserAuthenticationRequired</code>)
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={invalidateOnNewBio}
                    onChange={(e) => setInvalidateOnNewBio(e.target.checked)}
                  />
                  Invalidate key on new biometric enrollment
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={deviceUnlocked}
                    onChange={(e) => setDeviceUnlocked(e.target.checked)}
                  />
                  Device screen currently unlocked {deviceUnlocked ? <Unlock size={12} /> : <Lock size={12} />}
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={newFingerEnrolled}
                    onChange={(e) => setNewFingerEnrolled(e.target.checked)}
                  />
                  Attacker enrolled new fingerprint in Settings
                </label>
              </div>
            </div>

            <div className="panel-box" style={{ minWidth: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '0.6rem' }}>
              <div>
                <div className="panel-box-title">Trigger Hardware Sign Operation</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.6rem' }}>
                  Compare naive UI-only biometric gating against true cryptographic binding where the SEP / StrongBox
                  refuses to sign without a hardware-signed auth token.
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                  <button type="button" className="step-btn primary" onClick={() => attemptSign(true)}>
                    <Fingerprint size={13} /> Sign via CryptoObject / LAContext
                  </button>
                  <button type="button" className="step-btn" onClick={() => attemptSign(false)}>
                    Naive Boolean Check (Hookable)
                  </button>
                </div>
              </div>
              <div
                className="mono"
                style={{
                  fontSize: '0.72rem',
                  padding: '0.45rem 0.6rem',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--bg-subtle)',
                  border: '1px solid var(--border)',
                  ...transition,
                }}
              >
                Boundary: {tier === 'strongbox' ? 'Dedicated Secure IC / SEP (tamper-resistant)' : tier === 'tee' ? 'ARM TrustZone Secure World' : 'Normal OS RAM (exposed to root)'}
              </div>
            </div>
          </div>

          <div className={`lab-banner lab-banner--${keystoreTone}`} style={{ fontSize: '0.82rem' }}>
            {keystoreTone === 'ok' ? <ShieldCheck size={15} /> : <ShieldAlert size={15} />}
            <span>{keystoreMsg}</span>
          </div>
        </div>
      )}

      {tab === 'ipc' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div className="panel-box">
            <div className="panel-box-title">Android Intent &amp; PendingIntent Hardening Matrix</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.82rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={!exportedComponent}
                  onChange={(e) => setExportedComponent(!e.target.checked)}
                />
                <span>
                  <code>android:exported=&quot;false&quot;</code> on internal Activity/Service/Receiver
                </span>
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={explicitIntent}
                  onChange={(e) => setExplicitIntent(e.target.checked)}
                />
                <span>
                  Use <strong>Explicit Intent</strong> (exact component class + package name)
                </span>
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={flagImmutable}
                  onChange={(e) => setFlagImmutable(e.target.checked)}
                />
                <span>
                  Set <code>PendingIntent.FLAG_IMMUTABLE</code> (mandatory default API 31+)
                </span>
              </label>
            </div>
            <div style={{ marginTop: '0.75rem' }}>
              <button type="button" className="step-btn primary" onClick={probeIpc}>
                Simulate Malicious App Probe
              </button>
            </div>
          </div>
          <div className={`lab-banner lab-banner--${ipcResult.tone}`} style={{ fontSize: '0.82rem' }}>
            {ipcResult.tone === 'ok' ? <ShieldCheck size={15} /> : <ShieldAlert size={15} />}
            <span>{ipcResult.msg}</span>
          </div>
        </div>
      )}

      {tab === 'deeplink' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div className="panel-box">
            <div className="panel-box-title">Deep Link Verification Simulator</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '0.65rem' }}>
              <button
                type="button"
                className={`step-btn ${schemeMode === 'custom' ? 'active' : ''}`}
                onClick={() => setSchemeMode('custom')}
              >
                Custom Scheme (myapp://)
              </button>
              <button
                type="button"
                className={`step-btn ${schemeMode === 'universal' ? 'active' : ''}`}
                onClick={() => setSchemeMode('universal')}
              >
                Universal / App Link (https://)
              </button>
            </div>
            {schemeMode === 'universal' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.82rem', marginBottom: '0.65rem' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                  <input type="checkbox" checked={aasaValid} onChange={(e) => setAasaValid(e.target.checked)} />
                  HTTPS <code>/.well-known/apple-app-site-association</code> or <code>assetlinks.json</code> reachable (no 301 redirect!)
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                  <input type="checkbox" checked={shaMatch} onChange={(e) => setShaMatch(e.target.checked)} />
                  App signing cert (Play App Signing SHA-256 / Apple TeamID) matches JSON
                </label>
              </div>
            )}
            <button type="button" className="step-btn primary" onClick={testDeepLink}>
              Launch {schemeMode === 'custom' ? 'myapp://oauth?code=9x2' : 'https://pay.example/approve'}
            </button>
          </div>
          <div className={`lab-banner lab-banner--${linkResult.tone}`} style={{ fontSize: '0.82rem' }}>
            {linkResult.tone === 'ok' ? <ShieldCheck size={15} /> : <ShieldAlert size={15} />}
            <span>{linkResult.msg}</span>
          </div>
        </div>
      )}
    </CustomLab>
  );
}
