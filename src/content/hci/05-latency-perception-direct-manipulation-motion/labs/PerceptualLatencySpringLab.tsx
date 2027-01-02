import { useEffect, useMemo, useRef, useState } from 'react';
import { Play, RotateCcw, Zap, Activity, ShieldAlert } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type MaskingMode = 'spinner' | 'skeleton' | 'optimistic';

interface SpringMetrics {
  omega0: number;
  zeta: number;
  regime: 'Underdamped' | 'Critically Damped' | 'Overdamped';
  overshootPct: number;
  settleMs: number;
}

function solveSpringDisplacement(
  t: number,
  x0: number,
  v0: number,
  k: number,
  c: number,
  m: number
): number {
  const omega0 = Math.sqrt(k / m);
  const zeta = c / (2 * Math.sqrt(k * m));

  if (Math.abs(zeta - 1) < 0.015) {
    // Critically damped
    const A = x0;
    const B = v0 + omega0 * x0;
    return (A + B * t) * Math.exp(-omega0 * t);
  }
  if (zeta < 1) {
    // Underdamped
    const omegaD = omega0 * Math.sqrt(1 - zeta * zeta);
    const A = x0;
    const B = (v0 + zeta * omega0 * x0) / omegaD;
    return Math.exp(-zeta * omega0 * t) * (A * Math.cos(omegaD * t) + B * Math.sin(omegaD * t));
  }
  // Overdamped
  const root = omega0 * Math.sqrt(zeta * zeta - 1);
  const r1 = -zeta * omega0 + root;
  const r2 = -zeta * omega0 - root;
  const A = (v0 - r2 * x0) / (r1 - r2);
  const B = x0 - A;
  return A * Math.exp(r1 * t) + B * Math.exp(r2 * t);
}

function computeSpringMetrics(k: number, c: number, m: number, v0: number): SpringMetrics {
  const omega0 = Math.sqrt(k / m);
  const zeta = c / (2 * Math.sqrt(k * m));
  const regime: SpringMetrics['regime'] =
    Math.abs(zeta - 1) < 0.015
      ? 'Critically Damped'
      : zeta < 1
        ? 'Underdamped'
        : 'Overdamped';

  let maxOvershoot = 0;
  let lastOutsideIdx = 0;
  const dt = 0.005;
  const steps = 600; // 3.0 s window
  for (let i = 0; i <= steps; i++) {
    const t = i * dt;
    const x = solveSpringDisplacement(t, 1, v0 / 100, k, c, m);
    if (x < 0 && Math.abs(x) > maxOvershoot) {
      maxOvershoot = Math.abs(x);
    }
    if (Math.abs(x) > 0.02) {
      lastOutsideIdx = i;
    }
  }

  return {
    omega0,
    zeta,
    regime,
    overshootPct: maxOvershoot * 100,
    settleMs: Math.round(lastOutsideIdx * dt * 1000),
  };
}

function getMillerBand(ms: number): {
  label: string;
  tone: 'ok' | 'accent' | 'warn' | 'danger';
  guidance: string;
} {
  if (ms <= 100) {
    return {
      label: '≤ 100 ms: Instantaneous',
      tone: 'ok',
      guidance: 'Feels directly caused by the user; no spinner or indicator needed.',
    };
  }
  if (ms <= 1000) {
    return {
      label: '100 ms – 1 s: Flow Unbroken',
      tone: 'accent',
      guidance: 'User notices the delay but keeps their mental train of thought; subtle transition helps.',
    };
  }
  if (ms <= 10000) {
    return {
      label: '1 s – 10 s: Attention Limit',
      tone: 'warn',
      guidance: 'Working memory starts drifting; show skeleton/progress feedback and allow cancellation.',
    };
  }
  return {
    label: '> 10 s: Task Abandonment Zone',
    tone: 'danger',
    guidance: 'User switches tasks; move work async with notifications, percent-complete ETA, and cancel.',
  };
}

export function PerceptualLatencySpringLab() {
  const { reducedMotion } = useSlidePlayback();

  // Spring physics controls
  const [stiffness, setStiffness] = useState(260);
  const [damping, setDamping] = useState(24);
  const [mass, setMass] = useState(1.0);
  const [initialVel, setInitialVel] = useState(0);
  const [animProgress, setAnimProgress] = useState(1); // 0 = start displaced, 1 = settled
  const [triggerCount, setTriggerCount] = useState(0);
  const rafRef = useRef<number | null>(null);

  // Latency masking controls
  const [latencyMs, setLatencyMs] = useState(650);
  const [masking, setMasking] = useState<MaskingMode>('skeleton');
  const [simulateFail, setSimulateFail] = useState(false);
  const [simState, setSimState] = useState<'idle' | 'pending' | 'success' | 'rolledback'>('idle');
  const [elapsedMs, setElapsedMs] = useState(0);
  const [liked, setLiked] = useState(false);
  const simTimerRef = useRef<number | null>(null);
  const simIntervalRef = useRef<number | null>(null);

  const metrics = useMemo(
    () => solveSpringMetrics(stiffness, damping, mass, initialVel),
    [stiffness, damping, mass, initialVel]
  );

  function solveSpringMetrics(k: number, c: number, m: number, v0: number): SpringMetrics {
    return computeSpringMetrics(k, c, m, v0);
  }

  // Trigger spring animation
  useEffect(() => {
    if (triggerCount === 0) return;
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);

    if (reducedMotion) {
      setAnimProgress(1);
      return;
    }

    const start = performance.now();
    const totalMs = Math.min(2600, Math.max(900, metrics.settleMs + 250));

    const tick = (now: number) => {
      const t = (now - start) / 1000;
      const disp = solveSpringDisplacement(t, 1, initialVel / 100, stiffness, damping, mass);
      setAnimProgress(1 - disp);
      if (now - start < totalMs) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setAnimProgress(1);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [triggerCount, reducedMotion, stiffness, damping, mass, initialVel, metrics.settleMs]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      if (simTimerRef.current !== null) window.clearTimeout(simTimerRef.current);
      if (simIntervalRef.current !== null) window.clearInterval(simIntervalRef.current);
    };
  }, []);

  const curvePath = useMemo(() => {
    const w = 520;
    const h = 150;
    const padL = 42;
    const padR = 16;
    const padT = 18;
    const padB = 26;
    const plotW = w - padL - padR;
    const targetY = padT + 42;
    const scaleY = 72; // displacement 1.0 -> +72px below target, -0.5 overshoot -> -36px above target
    const maxT = 2.0;
    const pts: string[] = [];
    for (let i = 0; i <= 120; i++) {
      const t = (i / 120) * maxT;
      const x = solveSpringDisplacement(t, 1, initialVel / 100, stiffness, damping, mass);
      const px = padL + (t / maxT) * plotW;
      const py = Math.max(8, Math.min(h - padB + 4, targetY + x * scaleY));
      pts.push(`${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`);
    }
    return pts.join(' ');
  }, [stiffness, damping, mass, initialVel]);

  const criticalC = Math.round(2 * Math.sqrt(stiffness * mass));
  const band = getMillerBand(latencyMs);

  const runLatencyAction = () => {
    if (simTimerRef.current !== null) window.clearTimeout(simTimerRef.current);
    if (simIntervalRef.current !== null) window.clearInterval(simIntervalRef.current);

    setSimState('pending');
    setElapsedMs(0);
    const start = performance.now();

    if (masking === 'optimistic') {
      setLiked((prev) => !prev);
    }

    simIntervalRef.current = window.setInterval(() => {
      setElapsedMs(Math.min(latencyMs, Math.round(performance.now() - start)));
    }, 40);

    const cappedMs = Math.min(latencyMs, 4000); // cap real wait in lab UI to 4s while reporting simulated ms
    simTimerRef.current = window.setTimeout(() => {
      if (simIntervalRef.current !== null) window.clearInterval(simIntervalRef.current);
      setElapsedMs(latencyMs);
      if (simulateFail) {
        if (masking === 'optimistic') {
          setLiked((prev) => !prev); // rollback
        }
        setSimState('rolledback');
      } else {
        if (masking !== 'optimistic') {
          setLiked((prev) => !prev);
        }
        setSimState('success');
      }
    }, cappedMs);
  };

  const resetLab = () => {
    setStiffness(260);
    setDamping(24);
    setMass(1.0);
    setInitialVel(0);
    setAnimProgress(1);
    setLatencyMs(650);
    setMasking('skeleton');
    setSimulateFail(false);
    setSimState('idle');
    setElapsedMs(0);
    setLiked(false);
  };

  const toneColor =
    band.tone === 'ok'
      ? 'var(--ok)'
      : band.tone === 'accent'
        ? 'var(--accent)'
        : band.tone === 'warn'
          ? 'var(--warn)'
          : 'var(--danger)';

  const toneBg =
    band.tone === 'ok'
      ? 'var(--ok-soft)'
      : band.tone === 'accent'
        ? 'var(--accent-soft)'
        : band.tone === 'warn'
          ? 'var(--warn-soft)'
          : 'var(--danger-soft)';

  const puckX = 24 + Math.max(-0.2, Math.min(1.35, animProgress)) * 220;

  return (
    <CustomLab
      title="Perceptual Latency & Spring Physics Workbench"
      badge="Interactive Lab"
      actions={
        <>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setStiffness(260);
              setDamping(Math.round(2 * Math.sqrt(260 * mass)));
              setTriggerCount((n) => n + 1);
            }}
          >
            Snap Critical (c={criticalC})
          </button>
          <button type="button" className="step-btn" onClick={resetLab}>
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      <div className="lab-grid-2" style={{ gap: '1rem', alignItems: 'start' }}>
        {/* Left: Spring Physics */}
        <div className="panel-box" style={{ minWidth: 0 }}>
          <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Activity size={13} /> Damped Harmonic Spring Simulator
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 10 }}>
            <button
              type="button"
              className="step-pill"
              onClick={() => {
                setStiffness(180);
                setDamping(12);
                setMass(1.0);
                setTriggerCount((n) => n + 1);
              }}
            >
              Playful Bounce
            </button>
            <button
              type="button"
              className="step-pill"
              onClick={() => {
                setStiffness(300);
                setDamping(34);
                setMass(1.0);
                setTriggerCount((n) => n + 1);
              }}
            >
              iOS Snappy Sheet
            </button>
            <button
              type="button"
              className="step-pill"
              onClick={() => {
                setStiffness(140);
                setDamping(38);
                setMass(1.2);
                setTriggerCount((n) => n + 1);
              }}
            >
              Heavy Overdamped
            </button>
          </div>

          <svg
            viewBox="0 0 520 150"
            style={{ width: '100%', height: 'auto', display: 'block', background: 'var(--bg-code)', borderRadius: 8, border: '1px solid var(--border)' }}
            role="img"
            aria-label="Spring displacement response curve x(t) over 2 seconds"
          >
            {/* Target rest line */}
            <line x1="42" y1="60" x2="504" y2="60" stroke="var(--ok)" strokeWidth="1.2" strokeDasharray="4 4" />
            {/* 2% settle band */}
            <rect x="42" y="57" width="462" height="6" fill="var(--ok-soft)" opacity="0.7" />
            {/* Axes */}
            <line x1="42" y1="12" x2="42" y2="128" stroke="var(--border-strong)" strokeWidth="1" />
            <line x1="42" y1="128" x2="504" y2="128" stroke="var(--border-strong)" strokeWidth="1" />
            {/* Labels */}
            <text x="36" y="64" textAnchor="end" fontSize="9.5" fill="var(--ok)">0</text>
            <text x="36" y="132" textAnchor="end" fontSize="9.5" fill="var(--text-faint)">1.0</text>
            <text x="42" y="143" textAnchor="middle" fontSize="9.5" fill="var(--text-faint)">0s</text>
            <text x="157" y="143" textAnchor="middle" fontSize="9.5" fill="var(--text-faint)">0.5s</text>
            <text x="273" y="143" textAnchor="middle" fontSize="9.5" fill="var(--text-faint)">1.0s</text>
            <text x="388" y="143" textAnchor="middle" fontSize="9.5" fill="var(--text-faint)">1.5s</text>
            <text x="500" y="143" textAnchor="end" fontSize="9.5" fill="var(--text-faint)">2.0s</text>
            <text x="498" y="51" textAnchor="end" fontSize="9" fill="var(--ok)">target rest (±2% band)</text>
            {/* Curve */}
            <path d={curvePath} fill="none" stroke="var(--accent)" strokeWidth="2.4" strokeLinecap="round" />
          </svg>

          {/* Animated track */}
          <div style={{ marginTop: 10, display: 'flex', alignItems: 'center', gap: 10 }}>
            <button
              type="button"
              className="step-btn primary"
              onClick={() => setTriggerCount((n) => n + 1)}
            >
              <Play size={13} /> Flick
            </button>
            <div
              style={{
                flex: 1,
                height: 32,
                borderRadius: 999,
                background: 'var(--bg-subtle)',
                border: '1px solid var(--border)',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: 244,
                  top: 4,
                  bottom: 4,
                  width: 2,
                  background: 'var(--ok)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  top: 5,
                  left: `${(puckX / 320) * 100}%`,
                  width: 20,
                  height: 20,
                  borderRadius: 999,
                  background: 'var(--accent)',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
                  transform: 'translateX(-50%)',
                }}
              />
            </div>
            <span style={{ fontSize: '0.73rem', color: 'var(--text-faint)' }}>
              {reducedMotion ? 'Reduced Motion' : 'Live 60fps'}
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.6rem 0.9rem', marginTop: 12 }}>
            <label className="slider-control">
              <span>Stiffness k: <strong>{stiffness}</strong> N/m</span>
              <input type="range" min={60} max={520} step={10} value={stiffness} onChange={(e) => setStiffness(Number(e.target.value))} />
            </label>
            <label className="slider-control">
              <span>Damping c: <strong>{damping}</strong> N·s/m</span>
              <input type="range" min={4} max={60} step={1} value={damping} onChange={(e) => setDamping(Number(e.target.value))} />
            </label>
            <label className="slider-control">
              <span>Mass m: <strong>{mass.toFixed(1)}</strong> kg</span>
              <input type="range" min={0.4} max={2.5} step={0.1} value={mass} onChange={(e) => setMass(Number(e.target.value))} />
            </label>
            <label className="slider-control">
              <span>Initial Velocity v₀: <strong>{initialVel}</strong></span>
              <input type="range" min={-400} max={400} step={25} value={initialVel} onChange={(e) => setInitialVel(Number(e.target.value))} />
            </label>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 8, marginTop: 12 }}>
            <div style={{ background: 'var(--bg-subtle)', borderRadius: 6, padding: '6px 8px', fontSize: '0.76rem' }}>
              <div style={{ color: 'var(--text-faint)' }}>Damping ratio (ζ)</div>
              <div style={{ fontWeight: 700, fontFamily: 'var(--font-mono)' }}>{metrics.zeta.toFixed(2)}</div>
            </div>
            <div style={{ background: 'var(--bg-subtle)', borderRadius: 6, padding: '6px 8px', fontSize: '0.76rem' }}>
              <div style={{ color: 'var(--text-faint)' }}>Overshoot</div>
              <div style={{ fontWeight: 700, fontFamily: 'var(--font-mono)' }}>{metrics.overshootPct.toFixed(1)}%</div>
            </div>
            <div style={{ background: 'var(--bg-subtle)', borderRadius: 6, padding: '6px 8px', fontSize: '0.76rem' }}>
              <div style={{ color: 'var(--text-faint)' }}>2% Settle</div>
              <div style={{ fontWeight: 700, fontFamily: 'var(--font-mono)' }}>{metrics.settleMs} ms</div>
            </div>
          </div>
          <div style={{ marginTop: 8, fontSize: '0.77rem', color: 'var(--text-muted)' }}>
            Regime: <strong>{metrics.regime}</strong> &nbsp;|&nbsp; ω₀ ={' '}
            <span style={{ fontFamily: 'var(--font-mono)' }}>{metrics.omega0.toFixed(2)} rad/s</span>
          </div>
        </div>

        {/* Right: Latency Threshold & Masking */}
        <div className="panel-box" style={{ minWidth: 0 }}>
          <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Zap size={13} /> Miller/Card Latency & Masking Sandbox
          </div>

          <label className="slider-control">
            <span>
              Simulated Network + Server Delay: <strong>{latencyMs} ms</strong>
              {latencyMs > 4000 ? ' (preview capped at 4.0 s)' : ''}
            </span>
            <input
              type="range"
              min={40}
              max={12000}
              step={20}
              value={latencyMs}
              onChange={(e) => setLatencyMs(Number(e.target.value))}
            />
          </label>

          {/* Threshold bar */}
          <div style={{ display: 'flex', gap: 2, marginTop: 8, marginBottom: 8 }}>
            {[
              { lbl: '100 ms', active: latencyMs <= 100, col: 'var(--ok)' },
              { lbl: '1 s', active: latencyMs > 100 && latencyMs <= 1000, col: 'var(--accent)' },
              { lbl: '10 s', active: latencyMs > 1000 && latencyMs <= 10000, col: 'var(--warn)' },
              { lbl: '>10 s', active: latencyMs > 10000, col: 'var(--danger)' },
            ].map((seg) => (
              <div
                key={seg.lbl}
                style={{
                  flex: 1,
                  textAlign: 'center',
                  fontSize: '0.71rem',
                  fontWeight: 650,
                  padding: '4px 2px',
                  borderRadius: 4,
                  border: `1px solid ${seg.active ? seg.col : 'var(--border)'}`,
                  background: seg.active ? toneBg : 'var(--bg-subtle)',
                  color: seg.active ? seg.col : 'var(--text-faint)',
                }}
              >
                {seg.lbl}
              </div>
            ))}
          </div>

          <div
            style={{
              padding: '8px 10px',
              borderRadius: 6,
              background: toneBg,
              border: `1px solid ${toneColor}`,
              fontSize: '0.78rem',
              marginBottom: 10,
            }}
          >
            <strong style={{ color: toneColor }}>{band.label}</strong>
            <div style={{ color: 'var(--text-secondary)', marginTop: 2 }}>{band.guidance}</div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 10 }}>
            {(['spinner', 'skeleton', 'optimistic'] as MaskingMode[]).map((m) => (
              <button
                key={m}
                type="button"
                className={`step-pill ${masking === m ? 'active' : ''}`}
                onClick={() => {
                  setMasking(m);
                  setSimState('idle');
                }}
              >
                {m === 'spinner' ? 'Blocking Spinner' : m === 'skeleton' ? 'Skeleton Layout' : 'Optimistic UI'}
              </button>
            ))}
          </div>

          <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.78rem', marginBottom: 10, color: 'var(--text-secondary)' }}>
            <input
              type="checkbox"
              checked={simulateFail}
              onChange={(e) => setSimulateFail(e.target.checked)}
            />
            Simulate server 500 error (tests Optimistic rollback UX)
          </label>

          {/* Mock UI card */}
          <div
            style={{
              border: '1px solid var(--border)',
              borderRadius: 8,
              padding: 12,
              background: 'var(--bg-code)',
              minHeight: 112,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 10,
            }}
          >
            {simState === 'pending' && masking === 'spinner' ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--text-muted)', fontSize: '0.82rem', padding: '18px 0' }}>
                <span style={{ display: 'inline-block', width: 14, height: 14, borderRadius: '50%', border: '2px solid var(--border-strong)', borderTopColor: 'var(--accent)' }} />
                Waiting on server… ({elapsedMs} ms) — card layout hidden
              </div>
            ) : simState === 'pending' && masking === 'skeleton' ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ height: 12, width: '58%', borderRadius: 4, background: 'var(--bg-muted)' }} />
                <div style={{ height: 10, width: '92%', borderRadius: 4, background: 'var(--bg-muted)' }} />
                <div style={{ height: 10, width: '74%', borderRadius: 4, background: 'var(--bg-muted)' }} />
                <div style={{ fontSize: '0.72rem', color: 'var(--text-faint)' }}>
                  CLS = 0.00 (reserved space) · Elapsed {elapsedMs} ms
                </div>
              </div>
            ) : (
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--text)' }}>
                  Design Review RFC #412 {liked ? '★ Starred' : '☆ Not starred'}
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 4 }}>
                  {simState === 'pending' && masking === 'optimistic'
                    ? `Updated immediately at 0 ms · confirming with server (${elapsedMs} ms)...`
                    : simState === 'rolledback'
                      ? masking === 'optimistic'
                        ? 'Server returned 500 — state rolled back cleanly with retry toast.'
                        : 'Server returned 500 — original state preserved.'
                      : simState === 'success'
                        ? `Confirmed after ${latencyMs} ms.`
                        : 'Click "Toggle Star" to compare perceived latency.'}
                </div>
              </div>
            )}

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
              <button type="button" className="step-btn primary" disabled={simState === 'pending'} onClick={runLatencyAction}>
                Toggle Star
              </button>
              {simState === 'rolledback' && (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: '0.74rem', color: 'var(--danger)', fontWeight: 600 }}>
                  <ShieldAlert size={13} /> Retry needed
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
