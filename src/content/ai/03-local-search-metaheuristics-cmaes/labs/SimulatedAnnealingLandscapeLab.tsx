import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { Play, Pause, RotateCcw, StepForward, Flame, Mountain } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type OptimizerMode = 'hc' | 'sa';

function energy(x: number): number {
  // Rugged multi-modal energy function on x in [0, 100]:
  // Local min near x=20 (E ~ 2.3), barrier near x=43 (E ~ 5.3), global min near x=76 (E ~ 0.55)
  const norm = x / 100;
  const base =
    3.1 +
    1.55 * Math.sin(norm * 10.2 + 0.4) +
    1.15 * Math.cos(norm * 5.8 - 0.6) -
    1.35 * Math.exp(-Math.pow((x - 76) / 11, 2)) +
    0.95 * Math.exp(-Math.pow((x - 43) / 9, 2));
  return Number(Math.max(0.2, base).toFixed(3));
}

function mulberry32(seed: number) {
  let a = seed;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface SaStep {
  iter: number;
  x: number;
  e: number;
  candX: number;
  candE: number;
  deltaE: number;
  temp: number;
  prob: number;
  accepted: boolean;
  reason: 'downhill' | 'uphill_accept' | 'uphill_reject' | 'trapped' | 'init';
  bestX: number;
  bestE: number;
}

function buildTrace(mode: OptimizerMode, t0: number, alpha: number, seed: number): SaStep[] {
  const rand = mulberry32(seed);
  const steps: SaStep[] = [];
  let x = 22;
  let e = energy(x);
  let bestX = x;
  let bestE = e;
  let temp = t0;

  steps.push({
    iter: 0,
    x,
    e,
    candX: x,
    candE: e,
    deltaE: 0,
    temp,
    prob: 1,
    accepted: true,
    reason: 'init',
    bestX,
    bestE,
  });

  const maxIters = 45;
  for (let i = 1; i <= maxIters; i++) {
    if (mode === 'hc') {
      const leftX = Math.max(2, x - 3);
      const rightX = Math.min(98, x + 3);
      const leftE = energy(leftX);
      const rightE = energy(rightX);
      const candX = leftE <= rightE ? leftX : rightX;
      const candE = Math.min(leftE, rightE);
      const deltaE = Number((candE - e).toFixed(3));

      if (candE < e) {
        x = candX;
        e = candE;
        if (e < bestE) {
          bestE = e;
          bestX = x;
        }
        steps.push({
          iter: i,
          x,
          e,
          candX,
          candE,
          deltaE,
          temp: 0,
          prob: 1,
          accepted: true,
          reason: 'downhill',
          bestX,
          bestE,
        });
      } else {
        steps.push({
          iter: i,
          x,
          e,
          candX,
          candE,
          deltaE,
          temp: 0,
          prob: 0,
          accepted: false,
          reason: 'trapped',
          bestX,
          bestE,
        });
        break;
      }
      continue;
    }

    // Simulated Annealing with neighbor step in [-14, +14]
    const offset = Math.round((rand() * 2 - 1) * 14);
    const candX = Math.max(2, Math.min(98, x + (offset === 0 ? 4 : offset)));
    const candE = energy(candX);
    const deltaE = Number((candE - e).toFixed(3));
    const prob = deltaE <= 0 ? 1 : Math.exp(-deltaE / Math.max(temp, 0.001));
    const roll = rand();
    const accepted = deltaE <= 0 || roll < prob;

    if (accepted) {
      x = candX;
      e = candE;
      if (e < bestE) {
        bestE = e;
        bestX = x;
      }
    }

    steps.push({
      iter: i,
      x,
      e,
      candX,
      candE,
      deltaE,
      temp: Number(temp.toFixed(3)),
      prob: Number(prob.toFixed(3)),
      accepted,
      reason: deltaE <= 0 ? 'downhill' : accepted ? 'uphill_accept' : 'uphill_reject',
      bestX,
      bestE,
    });

    temp = Math.max(0.03, temp * alpha);
  }

  return steps;
}

export function SimulatedAnnealingLandscapeLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<OptimizerMode>('sa');
  const [t0, setT0] = useState(2.8);
  const [alpha, setAlpha] = useState(0.92);
  const [seed, setSeed] = useState(42);
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const dotRef = useRef<SVGCircleElement>(null);

  const trace = useMemo(() => buildTrace(mode, t0, alpha, seed), [mode, t0, alpha, seed]);
  const frame = trace[Math.min(stepIdx, trace.length - 1)];

  useEffect(() => {
    setStepIdx(0);
    setPlaying(false);
  }, [mode, t0, alpha, seed]);

  useEffect(() => {
    if (!playing) return;
    if (stepIdx >= trace.length - 1) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => setStepIdx((s) => Math.min(trace.length - 1, s + 1)), 280);
    return () => window.clearTimeout(timer);
  }, [playing, stepIdx, trace.length]);

  useEffect(() => {
    if (reducedMotion || !dotRef.current) return;
    gsap.fromTo(dotRef.current, { r: 9 }, { r: 6.5, duration: 0.22, ease: 'power2.out' });
  }, [frame.x, stepIdx, reducedMotion]);

  // SVG landscape geometry
  const W = 520;
  const H = 205;
  const padL = 34;
  const padR = 16;
  const padT = 18;
  const padB = 26;
  const toSvgX = (x: number) => padL + (x / 100) * (W - padL - padR);
  const toSvgY = (eVal: number) => H - padB - ((eVal - 0.2) / 5.6) * (H - padT - padB);

  const curvePath = useMemo(() => {
    const pts: string[] = [];
    for (let x = 0; x <= 100; x += 1) {
      const sx = toSvgX(x).toFixed(1);
      const sy = toSvgY(energy(x)).toFixed(1);
      pts.push(`${x === 0 ? 'M' : 'L'} ${sx} ${sy}`);
    }
    return pts.join(' ');
  }, []);

  const bannerTone =
    frame.reason === 'trapped'
      ? 'lab-banner--danger'
      : frame.reason === 'uphill_accept'
      ? 'lab-banner--warn'
      : frame.bestE < 1.0
      ? 'lab-banner--ok'
      : '';

  return (
    <CustomLab
      title="Rugged Energy Landscape: Hill Climbing vs. Simulated Annealing"
      badge="Metropolis Simulator"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button type="button" className="step-btn" onClick={() => setPlaying((p) => !p)}>
            {playing ? <Pause size={13} /> : <Play size={13} />}
            {playing ? 'Pause' : 'Play'}
          </button>
          <button
            type="button"
            className="step-btn primary"
            disabled={stepIdx >= trace.length - 1}
            onClick={() => {
              setPlaying(false);
              setStepIdx((s) => Math.min(trace.length - 1, s + 1));
            }}
          >
            <StepForward size={13} /> Step
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setPlaying(false);
              setStepIdx(0);
            }}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', justifyContent: 'space-between', alignItems: 'center' }}>
        <div className="step-pills">
          <button
            type="button"
            className={`step-pill ${mode === 'hc' ? 'active' : ''}`}
            onClick={() => setMode('hc')}
          >
            <Mountain size={12} style={{ marginRight: 4, verticalAlign: '-1px' }} />
            Greedy Hill Descent (T = 0)
          </button>
          <button
            type="button"
            className={`step-pill ${mode === 'sa' ? 'active' : ''}`}
            onClick={() => setMode('sa')}
          >
            <Flame size={12} style={{ marginRight: 4, verticalAlign: '-1px' }} />
            Simulated Annealing (Metropolis)
          </button>
        </div>

        {mode === 'sa' && (
          <button
            type="button"
            className="step-btn"
            onClick={() => setSeed((s) => s + 17)}
          >
            New Random Seed (#{seed})
          </button>
        )}
      </div>

      {mode === 'sa' && (
        <div className="lab-grid-2">
          <div className="slider-control">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Initial Temperature T₀</span>
              <strong className="mono">{t0.toFixed(1)}</strong>
            </div>
            <input
              type="range"
              min={0.3}
              max={4.5}
              step={0.3}
              value={t0}
              onChange={(e) => setT0(parseFloat(e.target.value))}
            />
          </div>
          <div className="slider-control">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Cooling Rate α (T ← α·T)</span>
              <strong className="mono">{alpha.toFixed(2)}</strong>
            </div>
            <input
              type="range"
              min={0.78}
              max={0.97}
              step={0.01}
              value={alpha}
              onChange={(e) => setAlpha(parseFloat(e.target.value))}
            />
          </div>
        </div>
      )}

      <div className={`lab-banner ${bannerTone}`}>
        <span style={{ fontSize: '0.83rem' }}>
          {frame.reason === 'init' && `Start at x=${frame.x} (E=${frame.e}) inside a deceptive local minimum basin.`}
          {frame.reason === 'downhill' &&
            `Iter ${frame.iter}: Downhill move x→${frame.candX} (ΔE=${frame.deltaE}) accepted deterministically (P=1).`}
          {frame.reason === 'uphill_accept' &&
            `Iter ${frame.iter}: Uphill jump x→${frame.candX} (ΔE=+${frame.deltaE}) ACCEPTED with Metropolis P=e^(-ΔE/T)=${(frame.prob * 100).toFixed(1)}%!`}
          {frame.reason === 'uphill_reject' &&
            `Iter ${frame.iter}: Uphill probe x'=${frame.candX} (ΔE=+${frame.deltaE}) REJECTED (P=${(frame.prob * 100).toFixed(1)}%). Staying at x=${frame.x}.`}
          {frame.reason === 'trapped' &&
            `Trapped at Local Minimum x=${frame.x} (E=${frame.e})! Every neighbor has ΔE > 0 and T=0 refuses uphill escapes.`}
        </span>
        <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          Step {stepIdx + 1}/{trace.length}
        </span>
      </div>

      <div className="lab-grid-2">
        <div className="panel-box" style={{ padding: '0.55rem' }}>
          <div className="panel-box-title">1D Energy Landscape E(x) — Minimize Energy</div>
          <svg
            viewBox={`0 0 ${W} ${H}`}
            style={{ width: '100%', height: 'auto', display: 'block' }}
            role="img"
            aria-label="Energy landscape curve with local minimum around x=20, barrier at x=43, and global minimum around x=76"
          >
            {/* Axis lines */}
            <line x1={padL} y1={H - padB} x2={W - padR} y2={H - padB} stroke="var(--border-strong)" />
            <line x1={padL} y1={padT} x2={padL} y2={H - padB} stroke="var(--border-strong)" />
            <text x={padL - 5} y={padT + 8} textAnchor="end" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-faint)">
              E
            </text>
            <text x={toSvgX(20)} y={H - 8} textAnchor="middle" fontSize="9" fill="var(--text-muted)">
              Local Min
            </text>
            <text x={toSvgX(44)} y={H - 8} textAnchor="middle" fontSize="9" fill="var(--danger)">
              Barrier
            </text>
            <text x={toSvgX(76)} y={H - 8} textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)">
              Global Min
            </text>

            {/* Landscape curve */}
            <path d={curvePath} fill="none" stroke="var(--accent)" strokeWidth={2.5} />

            {/* Candidate probe */}
            {frame.iter > 0 && frame.candX !== frame.x && (
              <circle
                cx={toSvgX(frame.candX)}
                cy={toSvgY(frame.candE)}
                r={5}
                fill="none"
                stroke={frame.accepted ? 'var(--ok)' : 'var(--danger)'}
                strokeWidth={2}
                strokeDasharray="2 2"
              />
            )}

            {/* Best so far */}
            <circle
              cx={toSvgX(frame.bestX)}
              cy={toSvgY(frame.bestE)}
              r={4.5}
              fill="var(--ok)"
            />

            {/* Current walker */}
            <circle
              ref={dotRef}
              cx={toSvgX(frame.x)}
              cy={toSvgY(frame.e)}
              r={6.5}
              fill="var(--warn)"
              stroke="var(--bg-elevated)"
              strokeWidth={2}
            />
          </svg>
          <div style={{ display: 'flex', gap: '0.8rem', fontSize: '0.73rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
            <span><strong style={{ color: 'var(--warn)' }}>●</strong> Current State (x={frame.x})</span>
            <span><strong style={{ color: 'var(--ok)' }}>●</strong> Best Found (x*={frame.bestX})</span>
            <span>○ Candidate Probe</span>
          </div>
        </div>

        <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          <div className="panel-box-title" style={{ marginBottom: 0 }}>
            Metropolis Acceptance &amp; Temperature Telemetry
          </div>
          <div className="kv-list" style={{ fontSize: '0.8rem' }}>
            <div className="kv-row">
              <span style={{ color: 'var(--text-muted)' }}>Current E(x)</span>
              <strong className="mono">{frame.e.toFixed(3)}</strong>
            </div>
            <div className="kv-row">
              <span style={{ color: 'var(--text-muted)' }}>Best E* Found</span>
              <strong className="mono" style={{ color: frame.bestE < 1.0 ? 'var(--ok)' : 'var(--warn)' }}>
                {frame.bestE.toFixed(3)} (at x={frame.bestX})
              </strong>
            </div>
            <div className="kv-row">
              <span style={{ color: 'var(--text-muted)' }}>Temperature T</span>
              <strong className="mono">{frame.temp.toFixed(3)}</strong>
            </div>
            <div className="kv-row">
              <span style={{ color: 'var(--text-muted)' }}>ΔE = E(x&apos;) − E(x)</span>
              <strong className="mono" style={{ color: frame.deltaE <= 0 ? 'var(--ok)' : 'var(--danger)' }}>
                {frame.deltaE > 0 ? `+${frame.deltaE.toFixed(3)}` : frame.deltaE.toFixed(3)}
              </strong>
            </div>
            <div className="kv-row">
              <span style={{ color: 'var(--text-muted)' }}>Accept Prob exp(−ΔE/T)</span>
              <strong className="mono">{(frame.prob * 100).toFixed(1)}%</strong>
            </div>
          </div>

          <div style={{ marginTop: '0.2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.73rem', marginBottom: '0.2rem' }}>
              <span style={{ color: 'var(--text-muted)' }}>Temperature Budget T / T₀</span>
              <span className="mono">{mode === 'hc' ? '0%' : `${Math.round((frame.temp / t0) * 100)}%`}</span>
            </div>
            <div className="metric-track" style={{ height: 14 }}>
              <div
                className="metric-fill"
                style={{
                  width: mode === 'hc' ? '0%' : `${Math.min(100, (frame.temp / t0) * 100)}%`,
                  background: 'var(--warn)',
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
