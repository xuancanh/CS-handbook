import { useMemo, useState } from 'react';
import { GitGraph, ShieldAlert, CheckCircle2, RotateCcw } from 'lucide-react';
import { CustomLab } from '@/primitives';

type Kernel = 'L2' | 'HUBER' | 'CAUCHY';

function weightForResidual(r: number, kernel: Kernel, delta: number): number {
  const ar = Math.abs(r);
  if (kernel === 'L2') return 1.0;
  if (kernel === 'HUBER') return ar <= delta ? 1.0 : delta / ar;
  // Cauchy / Lorentzian IRLS weight: 1 / (1 + (r/delta)^2)
  return 1 / (1 + (r / delta) * (r / delta));
}

export function FactorGraphLoopClosureLab() {
  const [falseLoop, setFalseLoop] = useState(true);
  const [kernel, setKernel] = useState<Kernel>('L2');
  const [delta, setDelta] = useState(0.5);
  const [odomDrift, setOdomDrift] = useState(0.55);

  const solve = useMemo(() => {
    // 1D ring of 6 poses x0..x5 anchored at x0 = 0
    // Odometry says each step is +1.0 m, true ring circumference returns x5 -> x0 = -5.0 m
    // With drift, raw odometry ends at x5 = 5 + odomDrift
    const n = 6;
    const x: number[] = [0, 1 + odomDrift / 5, 2 + (2 * odomDrift) / 5, 3 + (3 * odomDrift) / 5, 4 + (4 * odomDrift) / 5, 5 + odomDrift];
    const trueX = [0, 1, 2, 3, 4, 5];

    const edges: { i: number; j: number; z: number; info: number; isLoop: boolean; isOutlier: boolean }[] = [
      { i: 0, j: 1, z: 1 + odomDrift / 5, info: 10, isLoop: false, isOutlier: false },
      { i: 1, j: 2, z: 1 + odomDrift / 5, info: 10, isLoop: false, isOutlier: false },
      { i: 2, j: 3, z: 1 + odomDrift / 5, info: 10, isLoop: false, isOutlier: false },
      { i: 3, j: 4, z: 1 + odomDrift / 5, info: 10, isLoop: false, isOutlier: false },
      { i: 4, j: 5, z: 1 + odomDrift / 5, info: 10, isLoop: false, isOutlier: false },
      // True loop closure between x5 and x0 (true x5 - x0 = 5)
      { i: 0, j: 5, z: 5.0, info: 8, isLoop: true, isOutlier: false },
    ];
    if (falseLoop) {
      // Perceptual aliasing false loop claims pose 2 and pose 5 are at the same spot (z = 0 instead of 3)
      edges.push({ i: 2, j: 5, z: 0.0, info: 8, isLoop: true, isOutlier: true });
    }

    // Simple damped Gauss-Newton / IRLS coordinate relaxation (anchor x0 = 0)
    const cur = [...x];
    const lastWeights: number[] = edges.map(() => 1);
    const lastResiduals: number[] = edges.map(() => 0);

    for (let iter = 0; iter < 35; iter++) {
      for (let idx = 0; idx < edges.length; idx++) {
        const e = edges[idx];
        const r = cur[e.j] - cur[e.i] - e.z;
        const w = e.isLoop ? weightForResidual(r, kernel, delta) : 1.0;
        lastResiduals[idx] = r;
        lastWeights[idx] = w;
      }

      // Build gradient and diagonal Hessian (Gauss-Jacobi damped step)
      const g = new Array(n).fill(0);
      const h = new Array(n).fill(1e-6);
      for (let idx = 0; idx < edges.length; idx++) {
        const e = edges[idx];
        const wEff = e.info * lastWeights[idx];
        const r = cur[e.j] - cur[e.i] - e.z;
        g[e.j] += wEff * r;
        g[e.i] -= wEff * r;
        h[e.j] += wEff;
        h[e.i] += wEff;
      }
      for (let node = 1; node < n; node++) {
        cur[node] -= 0.45 * (g[node] / h[node]);
      }
    }

    const ate = Math.sqrt(cur.reduce((acc, v, i) => acc + (v - trueX[i]) ** 2, 0) / n);
    const outlierWeight = falseLoop ? lastWeights[lastWeights.length - 1] : 0;
    return { cur, trueX, rawOdom: x, edges, lastWeights, lastResiduals, ate, outlierWeight };
  }, [falseLoop, kernel, delta, odomDrift]);

  const W = 560;
  const H = 195;
  const toX = (v: number) => 48 + (v / 6.2) * (W - 96);

  return (
    <CustomLab
      title="Pose-Graph Optimization: False Loop Closure & Robust M-Estimators (IRLS)"
      badge="Interactive SLAM Lab"
      actions={
        <button
          type="button"
          className="step-btn"
          onClick={() => {
            setFalseLoop(true);
            setKernel('L2');
            setDelta(0.5);
            setOdomDrift(0.55);
          }}
        >
          <RotateCcw size={13} /> Reset
        </button>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <button type="button" className={`step-pill ${kernel === 'L2' ? 'active' : ''}`} onClick={() => setKernel('L2')}>
            Standard L₂ (Quadratic)
          </button>
          <button type="button" className={`step-pill ${kernel === 'HUBER' ? 'active' : ''}`} onClick={() => setKernel('HUBER')}>
            Huber Loss (Linear Tail)
          </button>
          <button type="button" className={`step-pill ${kernel === 'CAUCHY' ? 'active' : ''}`} onClick={() => setKernel('CAUCHY')}>
            Cauchy M-Estimator (Redescending)
          </button>
          <label style={{ fontSize: '0.76rem', display: 'flex', alignItems: 'center', gap: '0.35rem', marginLeft: 'auto', cursor: 'pointer' }}>
            <input type="checkbox" checked={falseLoop} onChange={(e) => setFalseLoop(e.target.checked)} />
            Inject False Loop (x₂ ↔ x₅)
          </label>
        </div>

        <div className="panel-box" style={{ padding: '0.55rem' }}>
          <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <GitGraph size={13} /> 6-Pose Factor Graph (Ground Truth vs. Optimized Poses)
          </div>
          <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
            <rect x={0} y={0} width={W} height={H} rx={8} fill="var(--bg-subtle)" stroke="var(--border)" />

            {/* Ground truth row */}
            <text x={14} y={44} fontSize={10} fill="var(--text-muted)" fontFamily="var(--font-mono)">Ground Truth</text>
            <line x1={toX(0)} y1={58} x2={toX(5)} y2={58} stroke="var(--ok)" strokeWidth={1.6} strokeDasharray="4 3" />
            {solve.trueX.map((v, i) => (
              <g key={`t-${i}`}>
                <circle cx={toX(v)} cy={58} r={6} fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth={1.8} />
                <text x={toX(v)} y={46} textAnchor="middle" fontSize={9.5} fill="var(--ok)" fontFamily="var(--font-mono)">x{i}</text>
              </g>
            ))}

            {/* Optimized row */}
            <text x={14} y={120} fontSize={10} fill="var(--text-muted)" fontFamily="var(--font-mono)">Optimized Graph</text>
            {/* Loop closure arc: true x0-x5 */}
            <path
              d={`M ${toX(solve.cur[0])} 138 Q ${(toX(solve.cur[0]) + toX(solve.cur[5])) / 2} 188 ${toX(solve.cur[5])} 138`}
              fill="none"
              stroke="var(--accent)"
              strokeWidth={2}
              strokeDasharray="5 3"
            />
            <text x={(toX(solve.cur[0]) + toX(solve.cur[5])) / 2} y={180} textAnchor="middle" fontSize={9.5} fill="var(--accent)" fontFamily="var(--font-mono)">
              True Loop z(0→5)=5.0m (w={solve.lastWeights[5].toFixed(2)})
            </text>

            {/* False loop arc: x2-x5 */}
            {falseLoop && (
              <g>
                <path
                  d={`M ${toX(solve.cur[2])} 138 Q ${(toX(solve.cur[2]) + toX(solve.cur[5])) / 2} 84 ${toX(solve.cur[5])} 138`}
                  fill="none"
                  stroke="var(--danger)"
                  strokeWidth={1 + solve.outlierWeight * 2.5}
                  opacity={Math.max(0.25, solve.outlierWeight)}
                />
                <text x={(toX(solve.cur[2]) + toX(solve.cur[5])) / 2} y={102} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="var(--danger)" fontFamily="var(--font-mono)">
                  False Loop (w={solve.outlierWeight.toFixed(2)})
                </text>
              </g>
            )}

            {/* Odometry chain */}
            {solve.cur.slice(0, -1).map((v, i) => (
              <line key={`e-${i}`} x1={toX(v)} y1={138} x2={toX(solve.cur[i + 1])} y2={138} stroke="var(--text-muted)" strokeWidth={2.2} />
            ))}
            {solve.cur.map((v, i) => (
              <g key={`o-${i}`}>
                <circle cx={toX(v)} cy={138} r={7.5} fill="var(--accent)" stroke="var(--bg)" strokeWidth={1.6} />
                <text x={toX(v)} y={156} textAnchor="middle" fontSize={9.5} fill="var(--text)" fontFamily="var(--font-mono)">
                  {v.toFixed(2)}
                </text>
              </g>
            ))}
          </svg>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.65rem' }}>
          <label className="panel-box" style={{ fontSize: '0.75rem', padding: '0.5rem 0.65rem', minWidth: 0 }}>
            <span style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.2rem' }}>
              <span>Kernel Scale δ</span>
              <strong className="mono">{delta.toFixed(2)} m</strong>
            </span>
            <input type="range" min={0.15} max={1.5} step={0.05} value={delta} onChange={(e) => setDelta(Number(e.target.value))} style={{ width: '100%' }} />
          </label>
          <label className="panel-box" style={{ fontSize: '0.75rem', padding: '0.5rem 0.65rem', minWidth: 0 }}>
            <span style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.2rem' }}>
              <span>Odometry Drift</span>
              <strong className="mono">{odomDrift.toFixed(2)} m</strong>
            </span>
            <input type="range" min={0} max={1.5} step={0.05} value={odomDrift} onChange={(e) => setOdomDrift(Number(e.target.value))} style={{ width: '100%' }} />
          </label>
          <div className="panel-box" style={{ fontSize: '0.75rem', padding: '0.5rem 0.65rem', display: 'flex', flexDirection: 'column', justifyContent: 'center', minWidth: 0 }}>
            <div className="kv-row">
              <span style={{ color: 'var(--text-muted)' }}>ATE RMSE</span>
              <strong className="mono" style={{ color: solve.ate > 0.35 ? 'var(--danger)' : 'var(--ok)' }}>
                {solve.ate.toFixed(3)} m
              </strong>
            </div>
            <div className="kv-row">
              <span style={{ color: 'var(--text-muted)' }}>False-Loop Weight</span>
              <strong className="mono">{falseLoop ? solve.outlierWeight.toFixed(3) : 'N/A'}</strong>
            </div>
          </div>
        </div>

        <div className={`lab-banner ${solve.ate > 0.35 ? 'lab-banner--danger' : 'lab-banner--ok'}`}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.45rem' }}>
            {solve.ate > 0.35 ? (
              <ShieldAlert size={16} style={{ flexShrink: 0, marginTop: 2, color: 'var(--danger)' }} />
            ) : (
              <CheckCircle2 size={16} style={{ flexShrink: 0, marginTop: 2, color: 'var(--ok)' }} />
            )}
            <span>
              <strong>
                {solve.ate > 0.35
                  ? `Map Corrupted! ATE = ${solve.ate.toFixed(2)} m.`
                  : `Consistent Map! ATE = ${solve.ate.toFixed(2)} m.`}
              </strong>{' '}
              Under standard L₂ loss, a single false loop closure exerts unbounded linear gradient pull (weight stays 1.0),
              folding the entire corridor onto itself. Switching to redescending <strong>Cauchy</strong> drops the outlier
              weight near zero while keeping the true loop closure intact.
            </span>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
