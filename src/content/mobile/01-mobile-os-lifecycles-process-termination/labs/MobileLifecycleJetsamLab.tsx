import { useState } from 'react';
import { Activity, Cpu, HardDrive, RotateCcw, ShieldAlert, Smartphone, Trash2 } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type Platform = 'android' | 'ios';

interface SimProcess {
  id: string;
  name: string;
  role: string;
  androidAdj: number; // -1000..1000
  androidState: string;
  iosPriority: number; // Jetsam priority band (higher = safer)
  iosState: string;
  dirtyMb: number;
  cleanMb: number;
  compressedMb: number;
  alive: boolean;
  savedState: boolean;
  killedReason?: string;
}

const INITIAL_PROCS: SimProcess[] = [
  {
    id: 'sys',
    name: 'System UI / SpringBoard',
    role: 'System Shell',
    androidAdj: -800,
    androidState: 'PERSISTENT',
    iosPriority: 190,
    iosState: 'ACTIVE',
    dirtyMb: 190,
    cleanMb: 140,
    compressedMb: 12,
    alive: true,
    savedState: true,
  },
  {
    id: 'shop',
    name: 'CheckoutApp (Yours)',
    role: 'Foreground App',
    androidAdj: 0,
    androidState: 'TOP_APP (Resumed)',
    iosPriority: 100,
    iosState: 'FOREGROUND_ACTIVE',
    dirtyMb: 245,
    cleanMb: 95,
    compressedMb: 0,
    alive: true,
    savedState: false,
  },
  {
    id: 'music',
    name: 'AudioPlayer',
    role: 'Media Foreground Service',
    androidAdj: 200,
    androidState: 'VISIBLE / PERCEPTIBLE',
    iosPriority: 50,
    iosState: 'BG_AUDIO_ASSERTION',
    dirtyMb: 110,
    cleanMb: 60,
    compressedMb: 8,
    alive: true,
    savedState: true,
  },
  {
    id: 'chat',
    name: 'ChatApp',
    role: 'Recent Background',
    androidAdj: 700,
    androidState: 'PREVIOUS (Stopped)',
    iosPriority: 30,
    iosState: 'SUSPENDED (Frozen)',
    dirtyMb: 310,
    cleanMb: 120,
    compressedMb: 48,
    alive: true,
    savedState: true,
  },
  {
    id: 'feed',
    name: 'SocialFeed',
    role: 'Cached Idle',
    androidAdj: 900,
    androidState: 'CACHED_APP_MIN',
    iosPriority: 0,
    iosState: 'SUSPENDED (Idle)',
    dirtyMb: 460,
    cleanMb: 180,
    compressedMb: 72,
    alive: true,
    savedState: false,
  },
  {
    id: 'maps',
    name: 'LegacyMaps',
    role: 'Deep Cached',
    androidAdj: 950,
    androidState: 'CACHED_EMPTY',
    iosPriority: 0,
    iosState: 'SUSPENDED (Idle)',
    dirtyMb: 520,
    cleanMb: 210,
    compressedMb: 96,
    alive: true,
    savedState: true,
  },
];

const SANDBOX_DIRS: Record<
  Platform,
  { path: string; backedUp: string; purged: string; use: string; tone: 'ok' | 'warn' | 'accent' | 'danger' }[]
> = {
  android: [
    {
      path: 'context.filesDir/',
      backedUp: 'Auto Backup (<=25 MB)',
      purged: 'Uninstall / Clear Data',
      use: 'Durable user documents, SQLite DBs, auth metadata (encrypted)',
      tone: 'ok',
    },
    {
      path: 'context.noBackupFilesDir/',
      backedUp: 'Excluded',
      purged: 'Uninstall / Clear Data',
      use: 'Device-bound tokens, Keystore-wrapped blobs, offline indices',
      tone: 'accent',
    },
    {
      path: 'context.cacheDir/',
      backedUp: 'Excluded',
      purged: 'OS under disk pressure',
      use: 'Decoded image thumbnails, HTTP cache (never store source-of-truth)',
      tone: 'warn',
    },
    {
      path: 'MediaStore / Scoped Storage',
      backedUp: 'User Cloud Photos',
      purged: 'Survives uninstall',
      use: 'Shared photos, videos, downloads (no broad permission via Picker)',
      tone: 'ok',
    },
  ],
  ios: [
    {
      path: 'Documents/',
      backedUp: 'iCloud / Finder',
      purged: 'App Delete',
      use: 'User-visible created files & primary records (keep lean for fast backup)',
      tone: 'ok',
    },
    {
      path: 'Library/Application Support/',
      backedUp: 'iCloud (unless excluded)',
      purged: 'App Delete',
      use: 'Internal DBs, migration state, config (set isExcludedFromBackup if reproducible)',
      tone: 'accent',
    },
    {
      path: 'Library/Caches/',
      backedUp: 'Excluded',
      purged: 'OS under low storage',
      use: 'Network caches, thumbnails, re-downloadable ML assets',
      tone: 'warn',
    },
    {
      path: 'tmp/',
      backedUp: 'Excluded',
      purged: 'OS when app not running',
      use: 'In-flight downloads, scratch transcode buffers (clean up after use)',
      tone: 'danger',
    },
  ],
};

export function MobileLifecycleJetsamLab() {
  const { reducedMotion } = useSlidePlayback();
  const [platform, setPlatform] = useState<Platform>('android');
  const [procs, setProcs] = useState<SimProcess[]>(INITIAL_PROCS);
  const [totalRamMb, setTotalRamMb] = useState<number>(2400);
  const [extraSpikeMb, setExtraSpikeMb] = useState<number>(0);
  const [savedLog, setSavedLog] = useState<string>(
    'Idle steady state: CheckoutApp is foreground. Click Background, Camera Spike, or Save State to trace kernel kills.'
  );
  const [bannerTone, setBannerTone] = useState<'ok' | 'warn' | 'danger'>('ok');

  const usedDirty =
    procs.reduce((sum, p) => sum + (p.alive ? p.dirtyMb + p.compressedMb : 0), 0) + extraSpikeMb;
  const freeMb = totalRamMb - usedDirty;
  const pressurePct = Math.min(100, Math.round((usedDirty / totalRamMb) * 100));

  const runPressureReclaim = (nextProcs: SimProcess[], spike: number, os: Platform): { procs: SimProcess[]; msg: string; tone: 'ok' | 'warn' | 'danger' } => {
    const updated = nextProcs.map((p) => ({ ...p }));
    const killed: string[] = [];

    const calcUsed = () =>
      updated.reduce((s, p) => s + (p.alive ? p.dirtyMb + p.compressedMb : 0), 0) + spike;

    while (calcUsed() > totalRamMb - 220) {
      const candidates = updated.filter((p) => p.alive && (os === 'android' ? p.androidAdj >= 200 : p.iosPriority < 100));
      if (candidates.length === 0) break;

      candidates.sort((a, b) => {
        if (os === 'android') {
          if (b.androidAdj !== a.androidAdj) return b.androidAdj - a.androidAdj;
          return b.dirtyMb + b.compressedMb - (a.dirtyMb + a.compressedMb);
        }
        if (a.iosPriority !== b.iosPriority) return a.iosPriority - b.iosPriority;
        return b.dirtyMb + b.compressedMb - (a.dirtyMb + a.compressedMb);
      });

      const victim = candidates[0];
      victim.alive = false;
      victim.killedReason =
        os === 'android'
          ? `LMKD SIGKILL (oom_score_adj=${victim.androidAdj}, RSS=${victim.dirtyMb} MB)`
          : `Jetsam SIGKILL (priority=${victim.iosPriority}, phys_footprint=${victim.dirtyMb + victim.compressedMb} MB)`;
      killed.push(victim.name);
    }

    if (killed.length > 0) {
      return {
        procs: updated,
        msg:
          os === 'android'
            ? `PSI memory stall triggered LMKD! Reclaimed: ${killed.join(', ')}. Remaining free headroom: ${Math.max(0, totalRamMb - calcUsed())} MB.`
            : `Jetsam high-water pressure triggered! Terminated: ${killed.join(', ')}. Note: suspended apps receive NO exit callback.`,
        tone: 'danger',
      };
    }

    if (calcUsed() > totalRamMb - 220) {
      return {
        procs: updated,
        msg: `CRITICAL: Only foreground/system processes left, still over budget (${calcUsed()} / ${totalRamMb} MB). Foreground app itself faces OOM / Jetsam kill!`,
        tone: 'danger',
      };
    }

    return {
      procs: updated,
      msg: `Memory healthy (${calcUsed()} / ${totalRamMb} MB dirty+compressed). No process killed.`,
      tone: calcUsed() > totalRamMb * 0.78 ? 'warn' : 'ok',
    };
  };

  const handleSaveShopState = () => {
    setProcs((prev) =>
      prev.map((p) => (p.id === 'shop' ? { ...p, savedState: true } : p))
    );
    setSavedLog(
      platform === 'android'
        ? 'onSaveInstanceState() wrote CheckoutApp Bundle (<1 MB Binder limit) to system_server.'
        : 'Saved @SceneStorage / NSUserActivity draft state before suspension.'
    );
    setBannerTone('ok');
  };

  const handleBackgroundShop = () => {
    const next = procs.map((p) =>
      p.id === 'shop'
        ? {
            ...p,
            androidAdj: 700,
            androidState: 'PREVIOUS (Stopped + Frozen)',
            iosPriority: 30,
            iosState: 'SUSPENDED (Frozen)',
          }
        : p.id === 'chat'
          ? {
              ...p,
              androidAdj: 900,
              androidState: 'CACHED_APP_MIN',
              iosPriority: 0,
              iosState: 'SUSPENDED (Idle)',
            }
          : p
    );
    const res = runPressureReclaim(next, extraSpikeMb, platform);
    setProcs(res.procs);
    setSavedLog(
      `CheckoutApp moved to background (adj=700 / Jetsam pri=30). ${res.msg}`
    );
    setBannerTone(res.tone === 'danger' ? 'warn' : res.tone);
  };

  const handleCameraSpike = () => {
    const nextSpike = extraSpikeMb + 650;
    setExtraSpikeMb(nextSpike);
    const res = runPressureReclaim(procs, nextSpike, platform);
    setProcs(res.procs);
    setSavedLog(`Camera / 3D Game allocated +650 MB dirty buffers. ${res.msg}`);
    setBannerTone(res.tone);
  };

  const handleRelaunchShop = () => {
    const shop = procs.find((p) => p.id === 'shop');
    const wasKilled = shop && !shop.alive;
    const restored = shop?.savedState;
    setExtraSpikeMb(0);
    setProcs((prev) =>
      prev.map((p) =>
        p.id === 'shop'
          ? {
              ...p,
              alive: true,
              androidAdj: 0,
              androidState: 'TOP_APP (Resumed)',
              iosPriority: 100,
              iosState: 'FOREGROUND_ACTIVE',
              killedReason: undefined,
            }
          : p
      )
    );
    if (wasKilled) {
      setSavedLog(
        restored
          ? `Cold-launched CheckoutApp after kill: RESTORED form state seamlessly from ${platform === 'android' ? 'SavedStateHandle / Bundle' : '@SceneStorage'}.`
          : `Cold-launched CheckoutApp after kill: STATE LOST because no snapshot was persisted before suspension!`
      );
      setBannerTone(restored ? 'ok' : 'danger');
    } else {
      setSavedLog('Warm-resumed CheckoutApp directly from RAM (no process death occurred).');
      setBannerTone('ok');
    }
  };

  const handleReset = () => {
    setProcs(INITIAL_PROCS);
    setExtraSpikeMb(0);
    setSavedLog('Reset to steady state: 6 live processes, CheckoutApp in foreground.');
    setBannerTone('ok');
  };

  const transitionStyle = reducedMotion ? undefined : { transition: 'all 220ms ease' };

  return (
    <CustomLab
      title="Lifecycle, LMKD / Jetsam & Sandbox Simulator"
      badge="Interactive Lab"
      actions={
        <>
          <button
            type="button"
            className={`step-btn ${platform === 'android' ? 'active' : ''}`}
            onClick={() => setPlatform('android')}
          >
            Android (LMKD)
          </button>
          <button
            type="button"
            className={`step-btn ${platform === 'ios' ? 'active' : ''}`}
            onClick={() => setPlatform('ios')}
          >
            iOS (Jetsam)
          </button>
          <button type="button" className="step-btn" onClick={handleReset}>
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        {/* Controls Row */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.45rem',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
            <button type="button" className="step-btn" onClick={handleSaveShopState}>
              <HardDrive size={13} /> 1. Save Snapshot
            </button>
            <button type="button" className="step-btn" onClick={handleBackgroundShop}>
              <Smartphone size={13} /> 2. Background App
            </button>
            <button type="button" className="step-btn primary" onClick={handleCameraSpike}>
              <Cpu size={13} /> 3. Camera Spike (+650 MB)
            </button>
            <button type="button" className="step-btn" onClick={handleRelaunchShop}>
              <Activity size={13} /> 4. Relaunch Checkout
            </button>
          </div>
          <label className="slider-control" style={{ minWidth: 210 }}>
            <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
              RAM budget: {totalRamMb} MB
            </span>
            <input
              type="range"
              min={1600}
              max={3600}
              step={200}
              value={totalRamMb}
              onChange={(e) => setTotalRamMb(Number(e.target.value))}
            />
          </label>
        </div>

        {/* Memory Gauge */}
        <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '0.78rem',
              marginBottom: '0.35rem',
              fontFamily: 'var(--font-mono)',
            }}
          >
            <span>
              Dirty + Compressed: <strong>{usedDirty} MB</strong> / {totalRamMb} MB
              {extraSpikeMb > 0 ? ` (incl. +${extraSpikeMb} MB spike)` : ''}
            </span>
            <span
              style={{
                color: freeMb < 260 ? 'var(--danger)' : freeMb < 600 ? 'var(--warn)' : 'var(--ok)',
                fontWeight: 700,
              }}
            >
              Headroom: {freeMb} MB
            </span>
          </div>
          <div
            style={{
              width: '100%',
              height: 12,
              background: 'var(--bg-muted)',
              borderRadius: 999,
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: `${pressurePct}%`,
                height: '100%',
                background:
                  pressurePct > 86
                    ? 'var(--danger)'
                    : pressurePct > 70
                      ? 'var(--warn)'
                      : 'var(--accent)',
                borderRadius: 999,
                ...transitionStyle,
              }}
            />
          </div>
        </div>

        {/* Banner */}
        <div className={`lab-banner lab-banner--${bannerTone}`} style={{ fontSize: '0.82rem' }}>
          {bannerTone === 'danger' ? <ShieldAlert size={15} /> : <Activity size={15} />}
          <span>{savedLog}</span>
        </div>

        {/* Process Table + Sandbox Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            gap: '0.75rem',
          }}
        >
          <div className="panel-box" style={{ minWidth: 0 }}>
            <div className="panel-box-title">
              {platform === 'android'
                ? 'Process Table (Android oom_score_adj)'
                : 'Process Table (iOS Jetsam Priority)'}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              {procs.map((p) => {
                const footprint = p.dirtyMb + p.compressedMb;
                const badgeTone = !p.alive
                  ? 'var(--danger)'
                  : p.id === 'shop'
                    ? 'var(--accent)'
                    : 'var(--text-secondary)';
                return (
                  <div
                    key={p.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.5rem',
                      padding: '0.42rem 0.55rem',
                      borderRadius: 'var(--radius-sm)',
                      border: `1px solid ${!p.alive ? 'var(--danger-border)' : p.id === 'shop' ? 'var(--accent-border)' : 'var(--border)'}`,
                      background: !p.alive
                        ? 'var(--danger-soft)'
                        : p.id === 'shop'
                          ? 'var(--accent-soft)'
                          : 'var(--bg-subtle)',
                      opacity: !p.alive ? 0.85 : 1,
                      fontSize: '0.76rem',
                      ...transitionStyle,
                    }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontWeight: 700, color: badgeTone, display: 'flex', alignItems: 'center', gap: 4 }}>
                        {!p.alive && <Trash2 size={12} />}
                        <span>{p.name}</span>
                        {p.id === 'shop' && (
                          <span
                            className="mono"
                            style={{
                              fontSize: '0.68rem',
                              padding: '1px 5px',
                              borderRadius: 4,
                              background: p.savedState ? 'var(--ok-soft)' : 'var(--warn-soft)',
                              color: p.savedState ? 'var(--ok)' : 'var(--warn)',
                              border: `1px solid ${p.savedState ? 'var(--ok-border)' : 'var(--warn-border)'}`,
                            }}
                          >
                            {p.savedState ? 'Saved' : 'Unsaved'}
                          </span>
                        )}
                      </div>
                      <div style={{ color: 'var(--text-muted)', fontSize: '0.7rem' }}>
                        {!p.alive
                          ? p.killedReason
                          : platform === 'android'
                            ? `${p.androidState} · clean ${p.cleanMb} MB`
                            : `${p.iosState} · clean ${p.cleanMb} MB`}
                      </div>
                    </div>
                    <div className="mono" style={{ textAlign: 'right', flexShrink: 0 }}>
                      <div style={{ fontWeight: 700, color: !p.alive ? 'var(--danger)' : 'var(--text)' }}>
                        {platform === 'android' ? `adj ${p.androidAdj}` : `pri ${p.iosPriority}`}
                      </div>
                      <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
                        {footprint} MB dirty
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="panel-box" style={{ minWidth: 0 }}>
            <div className="panel-box-title">
              {platform === 'android' ? 'Android Sandbox Directories' : 'iOS Container Directories'}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
              {SANDBOX_DIRS[platform].map((dir) => {
                const color =
                  dir.tone === 'ok'
                    ? 'var(--ok)'
                    : dir.tone === 'warn'
                      ? 'var(--warn)'
                      : dir.tone === 'danger'
                        ? 'var(--danger)'
                        : 'var(--accent)';
                return (
                  <div
                    key={dir.path}
                    style={{
                      padding: '0.45rem 0.6rem',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--border)',
                      background: 'var(--bg-subtle)',
                      fontSize: '0.75rem',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.4rem' }}>
                      <code className="mono" style={{ fontWeight: 700, color }}>
                        {dir.path}
                      </code>
                      <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
                        {dir.backedUp}
                      </span>
                    </div>
                    <div style={{ color: 'var(--text-secondary)', marginTop: 2 }}>{dir.use}</div>
                    <div style={{ fontSize: '0.68rem', color: 'var(--text-faint)', marginTop: 2 }}>
                      Purge policy: {dir.purged}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
