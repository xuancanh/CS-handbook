import { useMemo, useState } from 'react';
import { Rocket, RotateCcw, ShieldAlert, ShieldCheck } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'startup' | 'rollout';
type PlatformId = 'ios' | 'android';

interface Stage {
  label: string;
  ms: number;
  color: string;
}

const COHORTS = [1, 5, 10, 25, 50, 100];

export function ColdStartBaselineRolloutLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('startup');
  const [platform, setPlatform] = useState<PlatformId>('android');

  // Startup toggles
  const [baselineOrClosure, setBaselineOrClosure] = useState<boolean>(true);
  const [r8OrStatic, setR8OrStatic] = useState<boolean>(true);
  const [lazyInit, setLazyInit] = useState<boolean>(true);

  // Rollout state
  const [cohortIdx, setCohortIdx] = useState<number>(1); // 5%
  const [injectBug, setInjectBug] = useState<boolean>(true);
  const [killSwitch, setKillSwitch] = useState<boolean>(false);
  const [dailyActiveUsers, setDailyActiveUsers] = useState<number>(500_000);

  const stages = useMemo<Stage[]>(() => {
    if (platform === 'android') {
      const zygoteFork = 65;
      const dexVerify = baselineOrClosure ? 48 : 310; // Baseline Profile AOT vs interpreter/JIT
      const r8Gain = r8OrStatic ? 0 : 120;
      const providers = lazyInit ? 52 : 245;
      const firstFrame = 185 + r8Gain * 0.4;
      const asyncData = 240;
      return [
        { label: 'Zygote Fork', ms: zygoteFork, color: 'var(--accent)' },
        { label: baselineOrClosure ? 'ART + Baseline Profile' : 'ART Interpret/JIT', ms: dexVerify + r8Gain * 0.6, color: 'var(--purple)' },
        { label: lazyInit ? 'Lazy App/DI Init' : 'Eager Providers', ms: providers, color: 'var(--warn)' },
        { label: 'First Frame (TTID)', ms: firstFrame, color: 'var(--ok)' },
        { label: 'Data Hydrate (TTFD)', ms: asyncData, color: 'var(--teal)' },
      ];
    }
    const dyld = baselineOrClosure ? 90 : 320; // dyld4 closure vs uncached dynamic dylibs
    const staticInits = r8OrStatic ? 35 : 210; // static linking & fewer +load hooks
    const appLaunch = lazyInit ? 68 : 240;
    const firstFrame = 155;
    const asyncData = 220;
    return [
      { label: baselineOrClosure ? 'dyld4 Closure' : 'dyld Dynamic Walk', ms: dyld, color: 'var(--accent)' },
      { label: r8OrStatic ? 'Static Libs / Minimal +load' : 'Dylibs + ObjC +load', ms: staticInits, color: 'var(--purple)' },
      { label: lazyInit ? 'Lazy didFinishLaunching' : 'Sync SDK Init', ms: appLaunch, color: 'var(--warn)' },
      { label: 'First Commit (TTID)', ms: firstFrame, color: 'var(--ok)' },
      { label: 'Data Hydrate (TTFD)', ms: asyncData, color: 'var(--teal)' },
    ];
  }, [platform, baselineOrClosure, r8OrStatic, lazyInit]);

  const ttid = stages.slice(0, 4).reduce((s, st) => s + st.ms, 0);
  const ttfd = stages.reduce((s, st) => s + st.ms, 0);
  const maxTotal = 1400;

  const rollout = useMemo(() => {
    const pct = COHORTS[cohortIdx];
    const exposedUsers = Math.round((dailyActiveUsers * pct) / 100);
    const baselineCrashRate = 0.0008; // 99.92% crash-free
    const bugCrashRate = injectBug && !killSwitch ? 0.014 : 0; // 1.4% added crash rate
    const effectiveCrashRate = baselineCrashRate + bugCrashRate;
    const crashFreePct = (1 - effectiveCrashRate) * 100;
    const expectedCrashes = Math.round(exposedUsers * effectiveCrashRate);
    // Probability of seeing >= 1 bug crash in exposed cohort
    const pDetect = bugCrashRate > 0 ? 1 - Math.pow(1 - bugCrashRate, Math.min(exposedUsers, 5000)) : 0;
    const autoHalt = crashFreePct < 99.5;
    return { pct, exposedUsers, crashFreePct, expectedCrashes, pDetect, autoHalt };
  }, [cohortIdx, injectBug, killSwitch, dailyActiveUsers]);

  return (
    <CustomLab
      title="Cold Start Pipeline & Phased Rollout Guardrail Lab"
      badge="Interactive Release Lab"
      actions={
        <div className="prim-controls">
          <button
            type="button"
            className={`step-btn ${tab === 'startup' ? 'active' : ''}`}
            onClick={() => setTab('startup')}
          >
            <Rocket size={13} /> Cold Start
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'rollout' ? 'active' : ''}`}
            onClick={() => setTab('rollout')}
          >
            <ShieldAlert size={13} /> Rollout Gate
          </button>
        </div>
      }
    >
      {tab === 'startup' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center', justifyContent: 'space-between' }}>
            <div className="step-pills" style={{ margin: 0 }}>
              <button type="button" className={`step-pill ${platform === 'android' ? 'active' : ''}`} onClick={() => setPlatform('android')}>
                Android (ART + Zygote)
              </button>
              <button type="button" className={`step-pill ${platform === 'ios' ? 'active' : ''}`} onClick={() => setPlatform('ios')}>
                iOS (dyld4 + Mach-O)
              </button>
            </div>
            <button
              type="button"
              className="step-btn"
              onClick={() => {
                setBaselineOrClosure(true);
                setR8OrStatic(true);
                setLazyInit(true);
              }}
            >
              <RotateCcw size={13} /> Optimal
            </button>
          </div>

          <div className="lab-grid-3">
            <button
              type="button"
              className={`step-btn ${baselineOrClosure ? 'active' : ''}`}
              style={{ justifyContent: 'center', padding: '0.5rem' }}
              onClick={() => setBaselineOrClosure((v) => !v)}
            >
              {platform === 'android' ? `Baseline Profile: ${baselineOrClosure ? 'ON' : 'OFF'}` : `dyld4 Closure: ${baselineOrClosure ? 'Warm' : 'Cold'}`}
            </button>
            <button
              type="button"
              className={`step-btn ${r8OrStatic ? 'active' : ''}`}
              style={{ justifyContent: 'center', padding: '0.5rem' }}
              onClick={() => setR8OrStatic((v) => !v)}
            >
              {platform === 'android' ? `R8 Shrinking: ${r8OrStatic ? 'ON' : 'OFF'}` : `Static Linking: ${r8OrStatic ? 'ON' : 'OFF'}`}
            </button>
            <button
              type="button"
              className={`step-btn ${lazyInit ? 'active' : ''}`}
              style={{ justifyContent: 'center', padding: '0.5rem' }}
              onClick={() => setLazyInit((v) => !v)}
            >
              {platform === 'android' ? `Lazy Init: ${lazyInit ? 'ON' : 'OFF'}` : `Deferred SDKs: ${lazyInit ? 'ON' : 'OFF'}`}
            </button>
          </div>

          <div style={{ background: 'var(--bg-subtle)', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', padding: '0.7rem', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
            <div style={{ fontSize: '0.78rem', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.4rem' }}>
              <span><strong>Stacked Cold-Start Timeline</strong> (dashed line = 500 ms target TTID)</span>
              <span className="mono">
                TTID: <strong style={{ color: ttid <= 500 ? 'var(--ok)' : ttid <= 850 ? 'var(--warn)' : 'var(--danger)' }}>{Math.round(ttid)} ms</strong> · TTFD: <strong>{Math.round(ttfd)} ms</strong>
              </span>
            </div>

            <div style={{ position: 'relative', height: 30, background: 'var(--bg-elevated)', borderRadius: 6, border: '1px solid var(--border)', overflow: 'hidden', display: 'flex' }}>
              {stages.map((st) => (
                <div
                  key={st.label}
                  style={{
                    width: `${Math.min(100, (st.ms / maxTotal) * 100)}%`,
                    background: st.color,
                    transition: reducedMotion ? 'none' : 'width 0.25s ease',
                    borderRight: '1px solid var(--bg-elevated)',
                  }}
                  title={`${st.label}: ${Math.round(st.ms)} ms`}
                />
              ))}
              <div
                style={{
                  position: 'absolute',
                  left: `${(500 / maxTotal) * 100}%`,
                  top: 0,
                  bottom: 0,
                  width: 2,
                  background: 'var(--danger)',
                }}
                title="500 ms TTID budget"
              />
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', fontSize: '0.74rem' }}>
              {stages.map((st) => (
                <span key={st.label} style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  <span style={{ width: 9, height: 9, borderRadius: 2, background: st.color, display: 'inline-block' }} />
                  <span>{st.label}: <span className="mono">{Math.round(st.ms)}ms</span></span>
                </span>
              ))}
            </div>
          </div>

          <div className={`lab-banner ${ttid <= 500 ? 'lab-banner--ok' : ttid <= 850 ? 'lab-banner--warn' : 'lab-banner--danger'}`} style={{ fontSize: '0.8rem' }}>
            {ttid <= 500
              ? 'Excellent! TTID meets the 500 ms cold-start budget. Continue gating regressions with Macrobenchmark (Android) and MetricKit (iOS).'
              : ttid <= 850
              ? 'Moderate startup lag. Move non-critical SDK initialization off the main thread and verify precompiled profiles/closures.'
              : 'Severe cold-start regression! High risk of user abandonment and poor Play Store / App Store vitals ranking.'}
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
            <div className="panel-box" style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div className="panel-box-title">Rollout Cohort Stage</div>
              <div className="step-pills" style={{ margin: 0 }}>
                {COHORTS.map((c, idx) => (
                  <button
                    key={c}
                    type="button"
                    className={`step-pill ${cohortIdx === idx ? 'active' : ''}`}
                    onClick={() => setCohortIdx(idx)}
                  >
                    {c}%
                  </button>
                ))}
              </div>
              <label className="slider-control">
                <span style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem' }}>
                  <span>Daily Active Users (DAU)</span>
                  <span className="mono">{dailyActiveUsers.toLocaleString()}</span>
                </span>
                <input
                  type="range"
                  min={10_000}
                  max={2_000_000}
                  step={10_000}
                  value={dailyActiveUsers}
                  onChange={(e) => setDailyActiveUsers(Number(e.target.value))}
                />
              </label>
            </div>

            <div className="panel-box" style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div className="panel-box-title">Fault Injection & Mitigation</div>
              <button
                type="button"
                className={`step-btn ${injectBug ? 'active' : ''}`}
                style={{ justifyContent: 'center', padding: '0.45rem', color: injectBug ? 'var(--danger)' : undefined }}
                onClick={() => setInjectBug((v) => !v)}
              >
                1.4% Crash Regression: {injectBug ? 'ACTIVE' : 'OFF'}
              </button>
              <button
                type="button"
                className={`step-btn ${killSwitch ? 'active' : ''}`}
                style={{ justifyContent: 'center', padding: '0.45rem', color: killSwitch ? 'var(--ok)' : undefined }}
                onClick={() => setKillSwitch((v) => !v)}
              >
                Server Kill Switch: {killSwitch ? 'ENGAGED (Safe Path)' : 'OFF'}
              </button>
            </div>
          </div>

          <div className="lab-grid-4">
            <div className="panel-box">
              <div className="panel-box-title">Exposed Users</div>
              <div className="mono" style={{ fontSize: '1.08rem', fontWeight: 700 }}>
                {rollout.exposedUsers.toLocaleString()}
              </div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                {rollout.pct}% of DAU
              </div>
            </div>
            <div className="panel-box">
              <div className="panel-box-title">Crash-Free Rate</div>
              <div className="mono" style={{ fontSize: '1.08rem', fontWeight: 700, color: rollout.autoHalt ? 'var(--danger)' : 'var(--ok)' }}>
                {rollout.crashFreePct.toFixed(2)}%
              </div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                Gate threshold: ≥ 99.50%
              </div>
            </div>
            <div className="panel-box">
              <div className="panel-box-title">Expected Crashes</div>
              <div className="mono" style={{ fontSize: '1.08rem', fontWeight: 700, color: rollout.expectedCrashes > 500 ? 'var(--danger)' : 'var(--text)' }}>
                {rollout.expectedCrashes.toLocaleString()}
              </div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                Blast radius per day
              </div>
            </div>
            <div className="panel-box">
              <div className="panel-box-title">Release Gate</div>
              <div className="mono" style={{ fontSize: '1.08rem', fontWeight: 700, color: rollout.autoHalt ? 'var(--danger)' : 'var(--ok)' }}>
                {rollout.autoHalt ? 'HALT' : 'PASS'}
              </div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                {injectBug && !killSwitch ? `P(detect) ≈ ${(rollout.pDetect * 100).toFixed(1)}%` : 'Within SLO'}
              </div>
            </div>
          </div>

          <div className={`lab-banner ${rollout.autoHalt ? 'lab-banner--danger' : 'lab-banner--ok'}`} style={{ fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            {rollout.autoHalt ? <ShieldAlert size={15} /> : <ShieldCheck size={15} />}
            <span>
              {rollout.autoHalt
                ? `HALT triggered at ${rollout.pct}%! Because mobile binaries cannot be instantly rolled back from devices, engage the Server Kill Switch immediately while shipping a hotfix.`
                : killSwitch && injectBug
                ? 'Mitigated! The faulty code path is disabled via remote kill switch with zero app-store review wait; crash-free rate recovered to 99.92%.'
                : 'Healthy cohort. Keep soak timers (24h+) before advancing to the next rollout ring.'}
            </span>
          </div>
        </div>
      )}
    </CustomLab>
  );
}
