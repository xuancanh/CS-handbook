import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Box, Gauge, RotateCcw, Sparkles } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type LabMode = 'splat3dgs' | 'nerfray';

export function NerfVs3dgsSplattingLab() {
  const { reducedMotion } = useSlidePlayback();
  const stageRef = useRef<HTMLDivElement>(null);

  const [mode, setMode] = useState<LabMode>('splat3dgs');

  // 3DGS controls
  const [scaleX, setScaleX] = useState(1.8);
  const [scaleY, setScaleY] = useState(0.55);
  const [angleDeg, setAngleDeg] = useState(30);
  const [camDepthZ, setCamDepthZ] = useState(3.5);
  const [alphaFront, setAlphaFront] = useState(0.75);
  const [numSplatsK, setNumSplatsK] = useState(1200); // thousands

  // NeRF controls
  const [sigma1, setSigma1] = useState(0.4);
  const [sigma2, setSigma2] = useState(3.2);
  const [sigma3, setSigma3] = useState(1.0);
  const [coneRadius, setConeRadius] = useState(0.18);

  useGSAP(
    () => {
      if (reducedMotion || !stageRef.current) return;
      gsap.fromTo(
        stageRef.current,
        { opacity: 0.78, y: 4 },
        { opacity: 1, y: 0, duration: 0.2, ease: 'power2.out' }
      );
    },
    { dependencies: [mode] }
  );

  // 2D slice of 3DGS projection Sigma' = J * R * diag(sx^2, sy^2) * R^T * J^T
  // With focal f = 4.0 and camera depth z, J = diag(f/z, f/z).
  const splatCalc = useMemo(() => {
    const f = 4.0;
    const rad = (angleDeg * Math.PI) / 180;
    const c = Math.cos(rad);
    const s = Math.sin(rad);
    const vx = scaleX * scaleX;
    const vy = scaleY * scaleY;

    // R * S^2 * R^T in world (x, y)
    const sigXX = c * c * vx + s * s * vy;
    const sigXY = c * s * (vx - vy);
    const sigYY = s * s * vx + c * c * vy;

    // Project via J_scale = f / z (+ 0.3 pixel low-pass filter for EWA anti-aliasing)
    const j = f / camDepthZ;
    const covXX = j * j * sigXX + 0.04;
    const covXY = j * j * sigXY;
    const covYY = j * j * sigYY + 0.04;

    // Eigenvalues of 2x2 symmetric matrix for SVG ellipse radii
    const trace = covXX + covYY;
    const det = covXX * covYY - covXY * covXY;
    const disc = Math.sqrt(Math.max(0, (trace * trace) / 4 - det));
    const lam1 = trace / 2 + disc;
    const lam2 = Math.max(0.02, trace / 2 - disc);
    const rx = Math.min(72, Math.sqrt(lam1) * 26);
    const ry = Math.min(72, Math.sqrt(lam2) * 26);

    // Front-to-back alpha blending: Front splat (blue-teal) over Back splat (amber, alpha=0.90)
    const alphaBack = 0.9;
    const tAfterFront = 1 - alphaFront;
    const wFront = alphaFront;
    const wBack = tAfterFront * alphaBack;
    const bgWeight = tAfterFront * (1 - alphaBack);

    // Rough GPU FPS at 1080p on RTX 4090 / desktop GPU
    const gsFps = Math.max(28, Math.round(210000 / (numSplatsK + 350)));
    const nerfFps = 0.08;
    const instantNgpFps = 22;

    return {
      covXX,
      covXY,
      covYY,
      rx,
      ry,
      wFront,
      wBack,
      bgWeight,
      gsFps,
      nerfFps,
      instantNgpFps,
    };
  }, [scaleX, scaleY, angleDeg, camDepthZ, alphaFront, numSplatsK]);

  // NeRF 3-sample quadrature with step delta = 0.5
  const nerfCalc = useMemo(() => {
    const delta = 0.5;
    const sigmas = [sigma1, sigma2, sigma3];
    const colors = [
      { name: 'Sky/Air', hex: '#60a5fa', r: 96, g: 165, b: 250 },
      { name: 'Surface', hex: '#10b981', r: 16, g: 185, b: 129 },
      { name: 'Backdrop', hex: '#a855f7', r: 168, g: 85, b: 247 },
    ];
    let T = 1.0;
    const samples = sigmas.map((sig, i) => {
      const alpha = 1 - Math.exp(-sig * delta);
      const weight = T * alpha;
      const tBefore = T;
      T = T * (1 - alpha);
      return {
        idx: i + 1,
        sigma: sig,
        alpha,
        tBefore,
        weight,
        tAfter: T,
        color: colors[i],
      };
    });

    const outR = Math.round(samples.reduce((acc, s) => acc + s.weight * s.color.r, 0));
    const outG = Math.round(samples.reduce((acc, s) => acc + s.weight * s.color.g, 0));
    const outB = Math.round(samples.reduce((acc, s) => acc + s.weight * s.color.b, 0));

    // mip-NeRF IPE attenuation factor at frequency L=6: exp(-0.5 * (2^6)^2 * (coneRadius * 0.08)^2)
    const sigmaPos = coneRadius * 0.08;
    const ipeLow = Math.exp(-0.5 * Math.pow(4, 1) * sigmaPos * sigmaPos);
    const ipeHigh = Math.exp(-0.5 * Math.pow(4, 4) * sigmaPos * sigmaPos);

    return { samples, remainingT: T, outRgb: `rgb(${outR}, ${outG}, ${outB})`, ipeLow, ipeHigh };
  }, [sigma1, sigma2, sigma3, coneRadius]);

  const reset = () => {
    setScaleX(1.8);
    setScaleY(0.55);
    setAngleDeg(30);
    setCamDepthZ(3.5);
    setAlphaFront(0.75);
    setNumSplatsK(1200);
    setSigma1(0.4);
    setSigma2(3.2);
    setSigma3(1.0);
    setConeRadius(0.18);
  };

  return (
    <CustomLab
      title="Interactive Lab: NeRF Volume Integral vs. 3DGS Covariance Splatting"
      badge="Interactive Lab"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`step-btn ${mode === 'splat3dgs' ? 'active' : ''}`}
            onClick={() => setMode('splat3dgs')}
          >
            <Sparkles size={13} /> 1. 3DGS Projection &amp; FPS
          </button>
          <button
            type="button"
            className={`step-btn ${mode === 'nerfray' ? 'active' : ''}`}
            onClick={() => setMode('nerfray')}
          >
            <Box size={13} /> 2. NeRF Ray &amp; mip-NeRF IPE
          </button>
          <button type="button" className="step-btn" onClick={reset}>
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      <div ref={stageRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {mode === 'splat3dgs' ? (
          <>
            <div className="lab-grid-3">
              <div className="panel-box">
                <div className="panel-box-title">3D Ellipsoid Scale &amp; Rotation</div>
                <label className="slider-control">
                  <span>Scale <span className="mono">s_x = {scaleX.toFixed(2)}</span></span>
                  <input type="range" min={0.4} max={2.4} step={0.05} value={scaleX} onChange={(e) => setScaleX(Number(e.target.value))} />
                </label>
                <label className="slider-control" style={{ marginTop: '0.3rem' }}>
                  <span>Scale <span className="mono">s_y = {scaleY.toFixed(2)}</span></span>
                  <input type="range" min={0.3} max={2.0} step={0.05} value={scaleY} onChange={(e) => setScaleY(Number(e.target.value))} />
                </label>
                <label className="slider-control" style={{ marginTop: '0.3rem' }}>
                  <span>Rotation <span className="mono">θ = {angleDeg}°</span></span>
                  <input type="range" min={-90} max={90} step={5} value={angleDeg} onChange={(e) => setAngleDeg(Number(e.target.value))} />
                </label>
              </div>

              <div className="panel-box">
                <div className="panel-box-title">Camera Projection &amp; Alpha</div>
                <label className="slider-control">
                  <span>Camera Depth <span className="mono">z = {camDepthZ.toFixed(1)} m</span></span>
                  <input type="range" min={1.8} max={7.0} step={0.1} value={camDepthZ} onChange={(e) => setCamDepthZ(Number(e.target.value))} />
                </label>
                <label className="slider-control" style={{ marginTop: '0.3rem' }}>
                  <span>Front Splat Opacity <span className="mono">α₁ = {alphaFront.toFixed(2)}</span></span>
                  <input type="range" min={0.05} max={0.98} step={0.01} value={alphaFront} onChange={(e) => setAlphaFront(Number(e.target.value))} />
                </label>
                <label className="slider-control" style={{ marginTop: '0.3rem' }}>
                  <span>Scene Gaussians <span className="mono">{(numSplatsK / 1000).toFixed(2)}M</span></span>
                  <input type="range" min={200} max={3500} step={100} value={numSplatsK} onChange={(e) => setNumSplatsK(Number(e.target.value))} />
                </label>
              </div>

              <div className="panel-box">
                <div className="panel-box-title">Projected 2D Covariance &amp; Speed</div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>Screen <span className="mono">Σ&apos;_xx, Σ&apos;_yy</span></span>
                    <strong className="mono">{splatCalc.covXX.toFixed(2)}, {splatCalc.covYY.toFixed(2)}</strong>
                  </div>
                  <div className="kv-row">
                    <span>Off-diag <span className="mono">Σ&apos;_xy</span></span>
                    <strong className="mono">{splatCalc.covXY.toFixed(2)}</strong>
                  </div>
                  <div className="kv-row">
                    <span>Front Weight <span className="mono">w₁</span></span>
                    <strong className="mono" style={{ color: 'var(--accent)' }}>{splatCalc.wFront.toFixed(3)}</strong>
                  </div>
                  <div className="kv-row">
                    <span>Back Weight <span className="mono">T₁·α₂</span></span>
                    <strong className="mono" style={{ color: 'var(--warn)' }}>{splatCalc.wBack.toFixed(3)}</strong>
                  </div>
                  <div className="kv-row">
                    <span><Gauge size={12} style={{ verticalAlign: 'middle' }} /> 3DGS Render</span>
                    <strong className="mono" style={{ color: 'var(--ok)' }}>{splatCalc.gsFps} FPS (1080p)</strong>
                  </div>
                </div>
              </div>
            </div>

            <div className="panel-box">
              <div className="panel-box-title">Screen-Space 16×16 Tile Projection &amp; Front-to-Back Alpha Blending</div>
              <svg
                viewBox="0 0 780 175"
                style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
                role="img"
                aria-label="Projected 2D anisotropic Gaussian splat inside a 16 by 16 screen tile and front to back alpha blending weights"
              >
                {/* Tile box */}
                <rect x="24" y="14" width="230" height="148" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <text x="139" y="32" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  16×16 Screen Tile (Σ&apos; = J W Σ Wᵀ Jᵀ)
                </text>
                {/* Background splat */}
                <ellipse
                  cx={152}
                  cy={98}
                  rx={38}
                  ry={24}
                  fill="var(--warn-soft)"
                  stroke="var(--warn)"
                  strokeWidth="1.4"
                  opacity={0.85}
                />
                {/* Foreground anisotropic projected splat */}
                <g transform={`translate(132, 92) rotate(${-angleDeg})`}>
                  <ellipse
                    cx={0}
                    cy={0}
                    rx={splatCalc.rx}
                    ry={splatCalc.ry}
                    fill="var(--accent-soft)"
                    stroke="var(--accent)"
                    strokeWidth="2"
                    opacity={Math.max(0.25, alphaFront)}
                  />
                </g>
                <circle cx="132" cy="92" r="3" fill="var(--danger)" />
                <text x="139" y="152" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Front (blue, α₁={alphaFront.toFixed(2)}) occludes Back (amber)
                </text>

                {/* Compositing Bar */}
                <rect x="280" y="14" width="476" height="148" rx="8" fill="var(--bg-elevated)" stroke="var(--border)" />
                <text x="298" y="36" fontSize="9.5" fontWeight="700" fill="var(--text)">
                  Pixel Color Contribution Breakdown: C = w₁c₁ + w₂c₂ + T₂c_bg
                </text>

                <rect x="298" y="52" width={Math.max(4, splatCalc.wFront * 430)} height="26" rx="4" fill="var(--accent)" />
                <rect x={298 + splatCalc.wFront * 430} y="52" width={Math.max(4, splatCalc.wBack * 430)} height="26" rx="4" fill="var(--warn)" />
                <rect
                  x={298 + (splatCalc.wFront + splatCalc.wBack) * 430}
                  y="52"
                  width={Math.max(2, splatCalc.bgWeight * 430)}
                  height="26"
                  rx="4"
                  fill="var(--bg-muted)"
                />

                <text x="298" y="102" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--accent)">
                  Front w₁ = {(splatCalc.wFront * 100).toFixed(1)}%
                </text>
                <text x="460" y="102" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--warn)">
                  Back w₂ = {(splatCalc.wBack * 100).toFixed(1)}%
                </text>
                <text x="615" y="102" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Bg = {(splatCalc.bgWeight * 100).toFixed(1)}%
                </text>

                <text x="298" y="132" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--ok)">
                  Speedup vs. Vanilla NeRF (0.08 FPS): {Math.round(splatCalc.gsFps / splatCalc.nerfFps).toLocaleString()}× faster!
                </text>
                <text x="298" y="148" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Early ray termination: tile rasterizer halts once accumulated T &lt; 0.0001
                </text>
              </svg>
            </div>
          </>
        ) : (
          <>
            <div className="lab-grid-2">
              <div className="panel-box">
                <div className="panel-box-title">Ray Sample Densities (δ = 0.50 m step)</div>
                <label className="slider-control">
                  <span>Sample 1 (Sky/Air) <span className="mono">σ₁ = {sigma1.toFixed(1)}</span></span>
                  <input type="range" min={0} max={5} step={0.1} value={sigma1} onChange={(e) => setSigma1(Number(e.target.value))} />
                </label>
                <label className="slider-control" style={{ marginTop: '0.3rem' }}>
                  <span>Sample 2 (Surface) <span className="mono">σ₂ = {sigma2.toFixed(1)}</span></span>
                  <input type="range" min={0} max={6} step={0.1} value={sigma2} onChange={(e) => setSigma2(Number(e.target.value))} />
                </label>
                <label className="slider-control" style={{ marginTop: '0.3rem' }}>
                  <span>Sample 3 (Backdrop) <span className="mono">σ₃ = {sigma3.toFixed(1)}</span></span>
                  <input type="range" min={0} max={5} step={0.1} value={sigma3} onChange={(e) => setSigma3(Number(e.target.value))} />
                </label>
              </div>

              <div className="panel-box">
                <div className="panel-box-title">mip-NeRF Cone Radius &amp; IPE Frequency Damping</div>
                <label className="slider-control">
                  <span>Cone footprint radius <span className="mono">ṙ·t = {coneRadius.toFixed(2)}</span></span>
                  <input type="range" min={0.02} max={0.6} step={0.02} value={coneRadius} onChange={(e) => setConeRadius(Number(e.target.value))} />
                </label>
                <div className="kv-list" style={{ marginTop: '0.5rem' }}>
                  <div className="kv-row">
                    <span>Low-freq band (l=1) amplitude</span>
                    <strong className="mono">{(nerfCalc.ipeLow * 100).toFixed(1)}%</strong>
                  </div>
                  <div className="kv-row">
                    <span>High-freq band (l=4) amplitude</span>
                    <strong className="mono" style={{ color: nerfCalc.ipeHigh < 0.5 ? 'var(--warn)' : 'var(--ok)' }}>
                      {(nerfCalc.ipeHigh * 100).toFixed(1)}%
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Remaining Transmittance <span className="mono">T_end</span></span>
                    <strong className="mono">{nerfCalc.remainingT.toFixed(3)}</strong>
                  </div>
                </div>
              </div>
            </div>

            <div className="panel-box">
              <div className="panel-box-title">Ray Quadrature Weights w_i = T_i · (1 − exp(−σ_i δ))</div>
              <div className="lab-grid-4">
                {nerfCalc.samples.map((s) => (
                  <div key={s.idx} className="panel-box" style={{ padding: '0.65rem' }}>
                    <div style={{ fontWeight: 700, fontSize: '0.82rem', color: s.color.hex }}>
                      Sample {s.idx}: {s.color.name}
                    </div>
                    <div className="kv-list" style={{ marginTop: '0.3rem', fontSize: '0.77rem' }}>
                      <div className="kv-row">
                        <span>T_{s.idx}</span>
                        <span className="mono">{s.tBefore.toFixed(3)}</span>
                      </div>
                      <div className="kv-row">
                        <span>α_{s.idx}</span>
                        <span className="mono">{s.alpha.toFixed(3)}</span>
                      </div>
                      <div className="kv-row">
                        <span>Weight w_{s.idx}</span>
                        <strong className="mono">{s.weight.toFixed(3)}</strong>
                      </div>
                    </div>
                  </div>
                ))}
                <div className="panel-box" style={{ padding: '0.65rem', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
                  <div style={{ width: 42, height: 42, borderRadius: 8, background: nerfCalc.outRgb, border: '1px solid var(--border-strong)' }} />
                  <div className="mono" style={{ fontSize: '0.74rem', marginTop: '0.35rem' }}>
                    Blended Pixel
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </CustomLab>
  );
}
