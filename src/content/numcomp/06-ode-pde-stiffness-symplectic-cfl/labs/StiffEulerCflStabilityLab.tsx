import { useMemo, useState } from 'react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'stiff' | 'symplectic' | 'cfl';
type PdeMode = 'advection' | 'heat';

function clampPlot(v: number, lim = 2.6): number {
  if (!Number.isFinite(v)) return lim;
  return Math.max(-lim, Math.min(lim, v));
}

export function StiffEulerCflStabilityLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('stiff');

  // Tab 1: Stiff test ODE y' = -lambda*(y - cos t) - sin t, y(0) = 1 => exact y(t) = cos t
  const [lambda, setLambda] = useState<number>(30);
  const [stepH, setStepH] = useState<number>(0.08);

  // Tab 2: Harmonic oscillator H = 0.5*(p^2 + q^2)
  const [orbitH, setOrbitH] = useState<number>(0.25);
  const [orbitSteps, setOrbitSteps] = useState<number>(160);

  // Tab 3: PDE CFL
  const [pdeMode, setPdeMode] = useState<PdeMode>('heat');
  const [cflParam, setCflParam] = useState<number>(0.48);
  const [pdeSteps, setPdeSteps] = useState<number>(22);

  const stiffData = useMemo(() => {
    const tEnd = 2.4;
    const n = Math.min(300, Math.max(4, Math.floor(tEnd / stepH)));
    const h = stepH;
    const ts: number[] = [0];
    const exact: number[] = [1];
    const fe: number[] = [1];
    const be: number[] = [1];
    const trap: number[] = [1];
    const rk4: number[] = [1];

    const rhs = (t: number, y: number) => -lambda * (y - Math.cos(t)) - Math.sin(t);

    for (let i = 0; i < n; i++) {
      const t = i * h;
      const t1 = t + h;
      ts.push(t1);
      exact.push(Math.cos(t1));

      // Forward Euler
      const yFe = fe[i] + h * rhs(t, fe[i]);
      fe.push(clampPlot(yFe, 4));

      // Backward Euler (linear ODE -> exact closed-form implicit solve)
      const g1 = lambda * Math.cos(t1) - Math.sin(t1);
      be.push((be[i] + h * g1) / (1 + h * lambda));

      // Trapezoidal / Crank-Nicolson (A-stable, NOT L-stable)
      const yTrap =
        (trap[i] + 0.5 * h * (rhs(t, trap[i]) + g1)) / (1 + 0.5 * h * lambda);
      trap.push(yTrap);

      // Classical RK4
      const y0 = rk4[i];
      const k1 = rhs(t, y0);
      const k2 = rhs(t + 0.5 * h, y0 + 0.5 * h * k1);
      const k3 = rhs(t + 0.5 * h, y0 + 0.5 * h * k2);
      const k4 = rhs(t1, y0 + h * k3);
      rk4.push(clampPlot(y0 + (h / 6) * (k1 + 2 * k2 + 2 * k3 + k4), 4));
    }

    const z = h * lambda;
    const feStable = z <= 2;
    const rk4Stable = z <= 2.785;
    return { ts, exact, fe, be, trap, rk4, z, feStable, rk4Stable };
  }, [lambda, stepH]);

  const sympData = useMemo(() => {
    const h = orbitH;
    const qFe: number[] = [1];
    const pFe: number[] = [0];
    const eFe: number[] = [0.5];

    const qRk: number[] = [1];
    const pRk: number[] = [0];
    const eRk: number[] = [0.5];

    const qVv: number[] = [1];
    const pVv: number[] = [0];
    const eVv: number[] = [0.5];

    for (let i = 0; i < orbitSteps; i++) {
      // Forward Euler
      const nfQ = qFe[i] + h * pFe[i];
      const nfP = pFe[i] - h * qFe[i];
      qFe.push(nfQ);
      pFe.push(nfP);
      eFe.push(0.5 * (nfQ * nfQ + nfP * nfP));

      // RK4 on q'=p, p'=-q
      const q0 = qRk[i];
      const p0 = pRk[i];
      const k1q = p0, k1p = -q0;
      const k2q = p0 + 0.5 * h * k1p, k2p = -(q0 + 0.5 * h * k1q);
      const k3q = p0 + 0.5 * h * k2p, k3p = -(q0 + 0.5 * h * k2q);
      const k4q = p0 + h * k3p, k4p = -(q0 + h * k3q);
      const nrQ = q0 + (h / 6) * (k1q + 2 * k2q + 2 * k3q + k4q);
      const nrP = p0 + (h / 6) * (k1p + 2 * k2p + 2 * k3p + k4p);
      qRk.push(nrQ);
      pRk.push(nrP);
      eRk.push(0.5 * (nrQ * nrQ + nrP * nrP));

      // Velocity Verlet (symplectic)
      const pHalf = pVv[i] - 0.5 * h * qVv[i];
      const nvQ = qVv[i] + h * pHalf;
      const nvP = pHalf - 0.5 * h * nvQ;
      qVv.push(nvQ);
      pVv.push(nvP);
      eVv.push(0.5 * (nvQ * nvQ + nvP * nvP));
    }

    return { qFe, pFe, eFe, qRk, pRk, eRk, qVv, pVv, eVv };
  }, [orbitH, orbitSteps]);

  const pdeData = useMemo(() => {
    const N = 64;
    let u = new Array<number>(N).fill(0);
    for (let i = 0; i < N; i++) {
      const x = i / N;
      u[i] =
        pdeMode === 'heat'
          ? Math.exp(-Math.pow((x - 0.5) / 0.1, 2))
          : Math.exp(-Math.pow((x - 0.3) / 0.08, 2));
    }
    const init = [...u];
    const limit = pdeMode === 'heat' ? 0.5 : 1.0;

    for (let step = 0; step < pdeSteps; step++) {
      const next = new Array<number>(N).fill(0);
      for (let i = 0; i < N; i++) {
        const l = u[(i - 1 + N) % N];
        const c = u[i];
        const r = u[(i + 1) % N];
        next[i] =
          pdeMode === 'heat'
            ? c + cflParam * (l - 2 * c + r)
            : c - cflParam * (c - l);
        next[i] = Math.max(-5, Math.min(5, next[i]));
      }
      u = next;
    }

    const maxAbs = Math.max(...u.map((v) => Math.abs(v)));
    const unstable = cflParam > limit + 1e-9;
    return { init, u, maxAbs, limit, unstable };
  }, [pdeMode, cflParam, pdeSteps]);

  const stiffPath = (vals: number[]) => {
    const tMax = stiffData.ts[stiffData.ts.length - 1] || 2.4;
    return vals
      .map((v, i) => {
        const x = 48 + (stiffData.ts[i] / tMax) * 615;
        const y = 112 - Math.max(-2.1, Math.min(2.1, v)) * 44;
        return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
      })
      .join(' ');
  };

  const orbitPath = (qs: number[], ps: number[]) =>
    qs
      .map((q, i) => {
        const x = 135 + Math.max(-2.2, Math.min(2.2, q)) * 52;
        const y = 125 - Math.max(-2.2, Math.min(2.2, ps[i])) * 52;
        return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
      })
      .join(' ');

  const energyPath = (es: number[]) => {
    const maxDrift = Math.max(0.05, ...sympData.eRk.map((e) => Math.abs(e - 0.5)), ...sympData.eVv.map((e) => Math.abs(e - 0.5)));
    return es
      .map((e, i) => {
        const x = 42 + (i / Math.max(1, es.length - 1)) * 310;
        const drift = e - 0.5;
        const y = 125 - Math.max(-1, Math.min(1, drift / maxDrift)) * 85;
        return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
      })
      .join(' ');
  };

  const pdePath = (arr: number[]) =>
    arr
      .map((v, i) => {
        const x = 45 + (i / (arr.length - 1)) * 620;
        const y = 155 - Math.max(-1.4, Math.min(1.8, v)) * 75;
        return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
      })
      .join(' ');

  return (
    <CustomLab
      title="Stiffness, Symplectic Energy & CFL Stability Lab"
      badge="Live ODE/PDE"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button type="button" className={`step-btn ${tab === 'stiff' ? 'active' : ''}`} onClick={() => setTab('stiff')}>
            1. Stiff ODE
          </button>
          <button type="button" className={`step-btn ${tab === 'symplectic' ? 'active' : ''}`} onClick={() => setTab('symplectic')}>
            2. Verlet vs. RK4
          </button>
          <button type="button" className={`step-btn ${tab === 'cfl' ? 'active' : ''}`} onClick={() => setTab('cfl')}>
            3. PDE CFL Limit
          </button>
        </div>
      }
    >
      {tab === 'stiff' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div className="lab-grid-2">
            <label className="slider-control">
              <span>Stiffness <span className="mono">λ = {lambda}</span></span>
              <input type="range" min={2} max={80} step={2} value={lambda} onChange={(e) => setLambda(Number(e.target.value))} />
            </label>
            <label className="slider-control">
              <span>Step size <span className="mono">h = {stepH.toFixed(3)}</span> (z = h·λ = {stiffData.z.toFixed(2)})</span>
              <input type="range" min={0.02} max={0.18} step={0.01} value={stepH} onChange={(e) => setStepH(Number(e.target.value))} />
            </label>
          </div>

          <div className={`lab-banner ${!stiffData.feStable ? 'lab-banner--danger' : 'lab-banner--ok'}`}>
            <span style={{ fontSize: '0.82rem' }}>
              Explicit Euler stability: <strong>z = {stiffData.z.toFixed(2)} {stiffData.feStable ? '≤ 2.00 (STABLE)' : '> 2.00 (BLOWS UP)'}</strong> ·
              RK4: <strong>{stiffData.rk4Stable ? '≤ 2.785 (STABLE)' : '> 2.785 (BLOWS UP)'}</strong>
            </span>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Backward Euler &amp; Trapezoidal remain stable for all z &gt; 0.</span>
          </div>

          <div className="panel-box">
            <svg viewBox="0 0 690 225" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Comparison of Forward Euler, RK4, Backward Euler, and Trapezoidal method on a stiff ODE">
              {[-1, 0, 1].map((v) => {
                const y = 112 - v * 44;
                return (
                  <g key={v}>
                    <line x1="48" y1={y} x2="663" y2={y} stroke="var(--border)" strokeDasharray="3 3" />
                    <text x="40" y={y + 4} textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-faint)">
                      {v}
                    </text>
                  </g>
                );
              })}
              <path d={stiffPath(stiffData.exact)} fill="none" stroke="var(--text-faint)" strokeWidth="1.8" strokeDasharray="5 4" />
              <path d={stiffPath(stiffData.fe)} fill="none" stroke="var(--danger)" strokeWidth="2.1" />
              <path d={stiffPath(stiffData.rk4)} fill="none" stroke="var(--warn)" strokeWidth="2.0" />
              <path d={stiffPath(stiffData.trap)} fill="none" stroke="var(--accent)" strokeWidth="2.0" />
              <path d={stiffPath(stiffData.be)} fill="none" stroke="var(--ok)" strokeWidth="2.3" />

              <rect x="445" y="10" width="218" height="72" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
              <text x="458" y="27" fontSize="10" fill="var(--danger)">— Explicit Euler (blows up if z &gt; 2)</text>
              <text x="458" y="42" fontSize="10" fill="var(--warn)">— RK4 (blows up if z &gt; 2.785)</text>
              <text x="458" y="57" fontSize="10" fill="var(--accent)">— Trapezoidal (A-stable)</text>
              <text x="458" y="72" fontSize="10" fill="var(--ok)">— Backward Euler (L-stable)</text>
            </svg>
          </div>
        </div>
      )}

      {tab === 'symplectic' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div className="lab-grid-2">
            <label className="slider-control">
              <span>Step size <span className="mono">h = {orbitH.toFixed(2)}</span></span>
              <input type="range" min={0.05} max={0.55} step={0.05} value={orbitH} onChange={(e) => setOrbitH(Number(e.target.value))} />
            </label>
            <label className="slider-control">
              <span>Integration steps <span className="mono">N = {orbitSteps}</span></span>
              <input type="range" min={40} max={400} step={20} value={orbitSteps} onChange={(e) => setOrbitSteps(Number(e.target.value))} />
            </label>
          </div>

          <div className="lab-grid-2">
            <div className="panel-box" style={{ minWidth: 0 }}>
              <div className="panel-box-title">Phase Space (q, p) — Exact Circle H = 0.5</div>
              <svg viewBox="0 0 270 250" style={{ width: '100%', maxWidth: 270, margin: '0 auto', display: 'block' }} role="img" aria-label="Phase space orbits showing Forward Euler spiraling out and Verlet staying bounded">
                <line x1="15" y1="125" x2="255" y2="125" stroke="var(--border)" />
                <line x1="135" y1="10" x2="135" y2="240" stroke="var(--border)" />
                <circle cx="135" cy="125" r="52" fill="none" stroke="var(--text-faint)" strokeDasharray="4 4" />
                <path d={orbitPath(sympData.qFe, sympData.pFe)} fill="none" stroke="var(--danger)" strokeWidth="1.3" opacity="0.65" />
                <path d={orbitPath(sympData.qRk, sympData.pRk)} fill="none" stroke="var(--warn)" strokeWidth="1.6" />
                <path d={orbitPath(sympData.qVv, sympData.pVv)} fill="none" stroke="var(--ok)" strokeWidth="2.0" />
              </svg>
            </div>
            <div className="panel-box" style={{ minWidth: 0 }}>
              <div className="panel-box-title">Energy Drift H(t) − H(0) (RK4 vs. Verlet)</div>
              <svg viewBox="0 0 370 250" style={{ width: '100%', display: 'block' }} role="img" aria-label="Energy drift over time comparing secular decay in RK4 to bounded oscillation in Verlet">
                <line x1="42" y1="125" x2="352" y2="125" stroke="var(--border-strong)" strokeDasharray="4 3" />
                <text x="36" y="129" textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-faint)">0</text>
                <path d={energyPath(sympData.eRk)} fill="none" stroke="var(--warn)" strokeWidth="2.1" />
                <path d={energyPath(sympData.eVv)} fill="none" stroke="var(--ok)" strokeWidth="2.2" />
                <text x="48" y="26" fontSize="10.5" fill="var(--ok)">
                  Verlet final ΔH = {(sympData.eVv[sympData.eVv.length - 1] - 0.5).toExponential(2)} (bounded!)
                </text>
                <text x="48" y="42" fontSize="10.5" fill="var(--warn)">
                  RK4 final ΔH = {(sympData.eRk[sympData.eRk.length - 1] - 0.5).toExponential(2)} (secular drift)
                </text>
                <text x="48" y="58" fontSize="10.5" fill="var(--danger)">
                  Euler final ΔH = {(sympData.eFe[sympData.eFe.length - 1] - 0.5).toExponential(2)} (explodes)
                </text>
              </svg>
            </div>
          </div>
        </div>
      )}

      {tab === 'cfl' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div className="lab-grid-3" style={{ alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: '0.35rem' }}>
              <button
                type="button"
                className={`step-btn ${pdeMode === 'heat' ? 'active' : ''}`}
                onClick={() => {
                  setPdeMode('heat');
                  setCflParam(0.48);
                }}
              >
                Heat (r ≤ 0.5)
              </button>
              <button
                type="button"
                className={`step-btn ${pdeMode === 'advection' ? 'active' : ''}`}
                onClick={() => {
                  setPdeMode('advection');
                  setCflParam(0.8);
                }}
              >
                Wave (ν ≤ 1.0)
              </button>
            </div>
            <label className="slider-control">
              <span>
                {pdeMode === 'heat' ? 'r = DΔt/Δx²' : 'ν = cΔt/Δx'} = <span className="mono">{cflParam.toFixed(2)}</span>
              </span>
              <input
                type="range"
                min={0.1}
                max={pdeMode === 'heat' ? 0.65 : 1.25}
                step={0.02}
                value={cflParam}
                onChange={(e) => setCflParam(Number(e.target.value))}
              />
            </label>
            <label className="slider-control">
              <span>Time steps <span className="mono">n = {pdeSteps}</span></span>
              <input type="range" min={1} max={50} step={1} value={pdeSteps} onChange={(e) => setPdeSteps(Number(e.target.value))} />
            </label>
          </div>

          <div className={`lab-banner ${pdeData.unstable ? 'lab-banner--danger' : 'lab-banner--ok'}`}>
            <span style={{ fontSize: '0.82rem' }}>
              {pdeData.unstable
                ? `CFL VIOLATED (${cflParam.toFixed(2)} > ${pdeData.limit.toFixed(1)}): high-frequency grid modes amplify every step!`
                : `CFL SATISFIED (${cflParam.toFixed(2)} ≤ ${pdeData.limit.toFixed(1)}): peak |u| = ${pdeData.maxAbs.toFixed(3)} (non-amplifying).`}
            </span>
          </div>

          <div className="panel-box">
            <svg viewBox="0 0 690 215" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="1D PDE finite-difference solution profile showing stability vs sawtooth CFL instability">
              <line x1="45" y1="155" x2="665" y2="155" stroke="var(--border-strong)" />
              <line x1="45" y1="80" x2="665" y2="80" stroke="var(--border)" strokeDasharray="3 3" />
              <text x="38" y="159" textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-faint)">0</text>
              <text x="38" y="84" textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-faint)">1</text>
              <path d={pdePath(pdeData.init)} fill="none" stroke="var(--text-faint)" strokeWidth="1.6" strokeDasharray="5 4" />
              <path
                d={pdePath(pdeData.u)}
                fill="none"
                stroke={pdeData.unstable ? 'var(--danger)' : 'var(--accent)'}
                strokeWidth="2.4"
                style={reducedMotion ? undefined : { transition: 'stroke 0.15s' }}
              />
              <text x="52" y="24" fontSize="10.5" fill="var(--text-muted)">Dashed: initial Gaussian u(x,0) · Solid: u(x, nΔt)</text>
            </svg>
          </div>
        </div>
      )}
    </CustomLab>
  );
}
