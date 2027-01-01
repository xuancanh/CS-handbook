import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { RotateCcw } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabMode = 'stereo' | 'sgm';

// 5-pixel scanline matching costs across disparities d = 0..4 (column = d, row = pixel x=0..4)
// Textureless middle pixels (x=1,2,3) have near-flat noisy cost across d, while edges x=0 and x=4 strongly prefer d=2!
const SCANLINE_COSTS: number[][] = [
  [24, 18, 2, 16, 25], // x=0: strong edge prefers d=2
  [9, 8, 10, 7, 11],   // x=1: textureless wall (noisy WTA picks d=3!)
  [8, 11, 10, 9, 7],   // x=2: textureless wall (noisy WTA picks d=4!)
  [7, 10, 9, 11, 8],   // x=3: textureless wall (noisy WTA picks d=0!)
  [26, 19, 3, 17, 22], // x=4: strong edge prefers d=2
];

function run1DSgm(p1: number, p2: number): { wta: number[]; sgm: number[]; totalCostWta: number; totalCostSgm: number } {
  const nPix = SCANLINE_COSTS.length;
  const nDisp = SCANLINE_COSTS[0].length;
  const wta = SCANLINE_COSTS.map((row) => {
    let bestD = 0;
    for (let d = 1; d < nDisp; d++) if (row[d] < row[bestD]) bestD = d;
    return bestD;
  });

  // 1D Forward DP L(x, d) = C(x, d) + min_k (L(x-1, k) + V(d, k)) - min_k L(x-1, k)
  const L: number[][] = Array.from({ length: nPix }, () => Array(nDisp).fill(0));
  const back: number[][] = Array.from({ length: nPix }, () => Array(nDisp).fill(0));
  for (let d = 0; d < nDisp; d++) L[0][d] = SCANLINE_COSTS[0][d];

  for (let x = 1; x < nPix; x++) {
    const prevMin = Math.min(...L[x - 1]);
    for (let d = 0; d < nDisp; d++) {
      let bestPrev = Infinity;
      let bestK = 0;
      for (let k = 0; k < nDisp; k++) {
        const diff = Math.abs(d - k);
        const pen = diff === 0 ? 0 : diff === 1 ? p1 : p2;
        const cand = L[x - 1][k] + pen;
        if (cand < bestPrev) {
          bestPrev = cand;
          bestK = k;
        }
      }
      L[x][d] = SCANLINE_COSTS[x][d] + bestPrev - prevMin;
      back[x][d] = bestK;
    }
  }
  const sgm = Array(nPix).fill(0);
  let lastD = 0;
  for (let d = 1; d < nDisp; d++) if (L[nPix - 1][d] < L[nPix - 1][lastD]) lastD = d;
  sgm[nPix - 1] = lastD;
  for (let x = nPix - 1; x > 0; x--) {
    sgm[x - 1] = back[x][sgm[x]];
  }

  const evalPath = (path: number[]) => {
    let cost = 0;
    for (let x = 0; x < nPix; x++) {
      cost += SCANLINE_COSTS[x][path[x]];
      if (x > 0) {
        const diff = Math.abs(path[x] - path[x - 1]);
        cost += diff === 0 ? 0 : diff === 1 ? p1 : p2;
      }
    }
    return cost;
  };

  return { wta, sgm, totalCostWta: evalPath(wta), totalCostSgm: evalPath(sgm) };
}

export function EpipolarStereoDisparityLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<LabMode>('stereo');
  const [baseline, setBaseline] = useState<number>(0.25); // meters
  const [focalPx, setFocalPx] = useState<number>(600);
  const [depthZ, setDepthZ] = useState<number>(4.0);
  const [worldX, setWorldX] = useState<number>(0.3);
  const [p1, setP1] = useState<number>(4);
  const [p2, setP2] = useState<number>(16);
  const panelRef = useRef<HTMLDivElement>(null);

  const stereoStats = useMemo(() => {
    // Left camera at (0,0,0), Right camera at (B, 0, 0)
    // u_L = cx + f * (X / Z); u_R = cx + f * ((X - B) / Z)
    const cx = 130;
    const xNormL = worldX / depthZ;
    const xNormR = (worldX - baseline) / depthZ;
    const uL = cx + 180 * xNormL;
    const uR = cx + 180 * xNormR;
    const disp = (focalPx * baseline) / depthZ; // px
    const dispError05 = (depthZ * depthZ * 0.5) / (focalPx * baseline); // sigma_Z for sigma_d = 0.5 px
    return { uL, uR, disp, dispError05 };
  }, [baseline, focalPx, depthZ, worldX]);

  const sgmResult = useMemo(() => run1DSgm(p1, p2), [p1, p2]);

  useEffect(() => {
    if (reducedMotion || !panelRef.current) return;
    gsap.fromTo(panelRef.current, { opacity: 0.9 }, { opacity: 1, duration: 0.18, ease: 'power1.out' });
  }, [mode, baseline, focalPx, depthZ, worldX, p1, p2, reducedMotion]);

  const reset = () => {
    setBaseline(0.25);
    setFocalPx(600);
    setDepthZ(4.0);
    setWorldX(0.3);
    setP1(4);
    setP2(16);
  };

  return (
    <CustomLab
      title="Rectified Stereo Disparity (Z = fB/d) & SGM Smoothness Lab"
      badge="Interactive Lab"
      actions={
        <button type="button" className="step-btn" onClick={reset}>
          <RotateCcw size={13} /> Reset
        </button>
      }
    >
      <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
        <button
          type="button"
          className={`step-pill ${mode === 'stereo' ? 'active' : ''}`}
          onClick={() => setMode('stereo')}
        >
          Mode A: Triangulation &amp; Depth Error (Z = fB/d)
        </button>
        <button
          type="button"
          className={`step-pill ${mode === 'sgm' ? 'active' : ''}`}
          onClick={() => setMode('sgm')}
        >
          Mode B: SGM 1D Dynamic Programming (WTA vs. P1/P2)
        </button>
      </div>

      <div ref={panelRef}>
        {mode === 'stereo' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <div className="lab-grid-4">
              <label className="slider-control panel-box">
                <div className="kv-row">
                  <span>Baseline B</span>
                  <span className="mono">{baseline.toFixed(2)} m</span>
                </div>
                <input
                  type="range"
                  min={0.08}
                  max={1.0}
                  step={0.02}
                  value={baseline}
                  onChange={(e) => setBaseline(parseFloat(e.target.value))}
                />
              </label>

              <label className="slider-control panel-box">
                <div className="kv-row">
                  <span>Focal Length f</span>
                  <span className="mono">{focalPx} px</span>
                </div>
                <input
                  type="range"
                  min={250}
                  max={1200}
                  step={25}
                  value={focalPx}
                  onChange={(e) => setFocalPx(parseInt(e.target.value, 10))}
                />
              </label>

              <label className="slider-control panel-box">
                <div className="kv-row">
                  <span>True Depth Z</span>
                  <span className="mono">{depthZ.toFixed(1)} m</span>
                </div>
                <input
                  type="range"
                  min={1.2}
                  max={25.0}
                  step={0.4}
                  value={depthZ}
                  onChange={(e) => setDepthZ(parseFloat(e.target.value))}
                />
              </label>

              <label className="slider-control panel-box">
                <div className="kv-row">
                  <span>Lateral X</span>
                  <span className="mono">{worldX.toFixed(2)} m</span>
                </div>
                <input
                  type="range"
                  min={-1.0}
                  max={1.2}
                  step={0.05}
                  value={worldX}
                  onChange={(e) => setWorldX(parseFloat(e.target.value))}
                />
              </label>
            </div>

            <div className="lab-grid-2">
              <div className="panel-box">
                <svg
                  viewBox="0 0 580 185"
                  style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 580, margin: '0 auto' }}
                  role="img"
                  aria-label="Rectified left and right stereo camera views showing horizontal epipolar scanline and disparity d = xL - xR"
                >
                  {/* Left Image */}
                  <rect x="20" y="28" width="240" height="135" rx="8" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.6" />
                  <text x="140" y="18" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
                    Left Rectified Image (u_L)
                  </text>
                  <line x1="20" y1="95" x2="260" y2="95" stroke="var(--purple)" strokeWidth="1.4" strokeDasharray="4 3" />
                  <circle cx={Math.max(30, Math.min(250, 20 + stereoStats.uL))} cy="95" r="6" fill="var(--ok)" />
                  <text x={Math.max(45, Math.min(230, 20 + stereoStats.uL))} y="82" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
                    x_L
                  </text>

                  {/* Right Image */}
                  <rect x="320" y="28" width="240" height="135" rx="8" fill="var(--bg-subtle)" stroke="var(--teal)" strokeWidth="1.6" />
                  <text x="440" y="18" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--teal)">
                    Right Rectified Image (u_R)
                  </text>
                  <line x1="320" y1="95" x2="560" y2="95" stroke="var(--purple)" strokeWidth="1.4" strokeDasharray="4 3" />
                  {/* Ghost of uL in right view to visualize disparity shift */}
                  <circle cx={Math.max(330, Math.min(550, 320 + stereoStats.uL))} cy="95" r="4" fill="none" stroke="var(--text-muted)" strokeDasharray="2 2" />
                  <circle cx={Math.max(330, Math.min(550, 320 + stereoStats.uR))} cy="95" r="6" fill="var(--ok)" />
                  <text x={Math.max(345, Math.min(535, 320 + stereoStats.uR))} y="82" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
                    x_R
                  </text>
                  <text x="440" y="152" textAnchor="middle" fontSize="9.5" fill="var(--purple)">
                    Horizontal Epipolar Line (y_L = y_R)
                  </text>
                </svg>
              </div>

              <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div className="panel-box-title">Stereo Triangulation &amp; Quadratic Depth Error</div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span style={{ color: 'var(--text-muted)' }}>Disparity d = f*B / Z:</span>
                    <span className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>
                      {stereoStats.disp.toFixed(1)} px
                    </span>
                  </div>
                  <div className="kv-row">
                    <span style={{ color: 'var(--text-muted)' }}>Depth Error (for 0.5 px match noise):</span>
                    <span
                      className="mono"
                      style={{
                        fontWeight: 700,
                        color: stereoStats.dispError05 > 0.8 ? 'var(--danger)' : 'var(--ok)',
                      }}
                    >
                      ±{stereoStats.dispError05.toFixed(2)} m
                    </span>
                  </div>
                </div>
                <div
                  className={`lab-banner ${stereoStats.dispError05 > 0.8 ? 'lab-banner--warn' : 'lab-banner--ok'}`}
                  style={{ marginTop: 'auto', fontSize: '0.77rem' }}
                >
                  {stereoStats.dispError05 > 0.8
                    ? `Notice how delta_Z = (Z^2 / fB) * delta_d grows QUADRATICALLY with Z! At Z=${depthZ.toFixed(1)}m and B=${baseline.toFixed(2)}m, 0.5 px disparity jitter causes ±${stereoStats.dispError05.toFixed(2)}m range error. Widen baseline B or focal f!`
                    : `Healthy stereo triangulation: 0.5 px matching uncertainty yields tight ±${stereoStats.dispError05.toFixed(2)}m metric depth precision.`}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <div className="lab-grid-2">
              <label className="slider-control panel-box">
                <div className="kv-row">
                  <span>Small Jump Penalty P1 (|d_x - d_x-1| = 1)</span>
                  <span className="mono">{p1}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={10}
                  step={1}
                  value={p1}
                  onChange={(e) => setP1(parseInt(e.target.value, 10))}
                />
              </label>

              <label className="slider-control panel-box">
                <div className="kv-row">
                  <span>Large Jump Penalty P2 (|d_x - d_x-1| &gt;= 2)</span>
                  <span className="mono">{p2}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={30}
                  step={2}
                  value={p2}
                  onChange={(e) => setP2(parseInt(e.target.value, 10))}
                />
              </label>
            </div>

            <div className="panel-box">
              <div className="panel-box-title" style={{ textTransform: 'none' }}>
                5-Pixel Scanline Matching Cost C(x, d) — Textureless Wall Between Two Strong Edges (True Disparity = 2)
              </div>
              <div style={{ overflowX: 'auto' }}>
                <table className="state-trace-table" style={{ width: '100%', textAlign: 'center' }}>
                  <thead>
                    <tr>
                      <th>Pixel x</th>
                      {[0, 1, 2, 3, 4].map((d) => (
                        <th key={d}>d = {d}</th>
                      ))}
                      <th>WTA Choice</th>
                      <th>SGM Choice</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SCANLINE_COSTS.map((row, x) => (
                      <tr key={x}>
                        <td className="mono" style={{ fontWeight: 700 }}>
                          x={x} {x === 0 || x === 4 ? '(edge)' : '(flat)'}
                        </td>
                        {row.map((cost, d) => {
                          const isWta = sgmResult.wta[x] === d;
                          const isSgm = sgmResult.sgm[x] === d;
                          return (
                            <td
                              key={d}
                              className="mono"
                              style={{
                                background: isSgm
                                  ? 'var(--ok-soft)'
                                  : isWta
                                  ? 'var(--danger-soft)'
                                  : undefined,
                                fontWeight: isSgm || isWta ? 700 : 400,
                                border: isSgm ? '2px solid var(--ok)' : undefined,
                              }}
                            >
                              {cost}
                            </td>
                          );
                        })}
                        <td className="mono" style={{ color: sgmResult.wta[x] === 2 ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                          d={sgmResult.wta[x]}
                        </td>
                        <td className="mono" style={{ color: sgmResult.sgm[x] === 2 ? 'var(--ok)' : 'var(--warn)', fontWeight: 700 }}>
                          d={sgmResult.sgm[x]}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="lab-banner lab-banner--ok" style={{ marginTop: '0.6rem' }}>
                WTA total energy = <strong className="mono">{sgmResult.totalCostWta}</strong> (noisy jumps across flat wall: [{sgmResult.wta.join(', ')}]).
                SGM 1D DP energy = <strong className="mono">{sgmResult.totalCostSgm}</strong> (smoothly propagates d=2 from edges across the textureless wall: [{sgmResult.sgm.join(', ')}]).
                Set P2 = 0 to watch SGM collapse back into noisy WTA!
              </div>
            </div>
          </div>
        )}
      </div>
    </CustomLab>
  );
}
