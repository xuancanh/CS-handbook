import { useMemo, useState } from 'react';
import { RotateCcw, Sun, Layers } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabMode = 'shadows' | 'shading';

interface CascadeSplit {
  index: number;
  nearM: number;
  farM: number;
  spanM: number;
  texelCm: number;
  color: string;
}

const CASCADE_COLORS = ['var(--accent)', 'var(--teal)', 'var(--purple)', 'var(--warn)'];

function computeCascades(nearM: number, farM: number, lambda: number, res: number): CascadeSplit[] {
  const count = 4;
  const splits: CascadeSplit[] = [];
  let prev = nearM;
  for (let i = 1; i <= count; i++) {
    const p = i / count;
    const logS = nearM * Math.pow(farM / nearM, p);
    const uniS = nearM + (farM - nearM) * p;
    const d = lambda * logS + (1 - lambda) * uniS;
    const span = Math.max(0.1, d - prev);
    // Approximate ortho width roughly proportional to slice far distance at 60deg FOV
    const approxWidthM = span * 1.4 + prev * 0.55;
    const texelCm = (approxWidthM / res) * 100;
    splits.push({
      index: i - 1,
      nearM: prev,
      farM: d,
      spanM: span,
      texelCm,
      color: CASCADE_COLORS[i - 1],
    });
    prev = d;
  }
  return splits;
}

export function ShadowCascadeDeferredLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<LabMode>('shadows');

  // Shadow & CSM state
  const [biasMm, setBiasMm] = useState(14);
  const [slopeDeg, setSlopeDeg] = useState(55);
  const [lightSizeM, setLightSizeM] = useState(0.45);
  const [blockerDistM, setBlockerDistM] = useState(2.2);
  const [receiverDistM, setReceiverDistM] = useState(6.0);
  const [lambda, setLambda] = useState(0.75);
  const [shadowRes, setShadowRes] = useState(2048);

  // Shading bandwidth state
  const [resPreset, setResPreset] = useState<'1080p' | '1440p' | '4k'>('1440p');
  const [lightCount, setLightCount] = useState(128);
  const [overdraw, setOverdraw] = useState(2.4);
  const [gBufferBytes, setGBufferBytes] = useState(24);
  const [msaa, setMsaa] = useState<1 | 4>(1);

  const reset = () => {
    setBiasMm(14);
    setSlopeDeg(55);
    setLightSizeM(0.45);
    setBlockerDistM(2.2);
    setReceiverDistM(6.0);
    setLambda(0.75);
    setShadowRes(2048);
    setResPreset('1440p');
    setLightCount(128);
    setOverdraw(2.4);
    setGBufferBytes(24);
    setMsaa(1);
  };

  // Shadow diagnostics
  const thetaRad = (slopeDeg * Math.PI) / 180;
  const tanTheta = Math.min(8, Math.tan(thetaRad));
  const texelWorldMm = (24000 / shadowRes); // 24m near frustum mapped to shadowRes
  const neededBiasMm = texelWorldMm * 0.5 * (1 + tanTheta * 0.6);
  const shadowStatus =
    biasMm < neededBiasMm * 0.7
      ? { label: 'Shadow Acne (Self-Occlusion)', tone: 'danger' as const }
      : biasMm > neededBiasMm * 2.4 + 28
        ? { label: 'Peter Panning (Detached Shadow)', tone: 'warn' as const }
        : { label: 'Balanced Bias Window', tone: 'ok' as const };

  const penumbraWorldM =
    receiverDistM > blockerDistM
      ? ((receiverDistM - blockerDistM) / Math.max(0.2, blockerDistM)) * lightSizeM
      : 0;
  const pcssKernelPx = Math.max(1, Math.min(31, Math.round(penumbraWorldM * 12 + 1)));

  const cascades = useMemo(
    () => computeCascades(0.5, 160, lambda, shadowRes),
    [lambda, shadowRes]
  );

  // Shading cost estimates
  const dims =
    resPreset === '1080p'
      ? { w: 1920, h: 1080 }
      : resPreset === '1440p'
        ? { w: 2560, h: 1440 }
        : { w: 3840, h: 2160 };
  const pixelsM = (dims.w * dims.h) / 1_000_000;
  const clusterLightsAvg = Math.max(2, Math.min(lightCount, Math.round(lightCount * 0.14 + 3)));

  // Bandwidth in MB/frame (simplified transparent model)
  const forwardBwMB = pixelsM * overdraw * (4 + 8) + pixelsM * 8; // depth+color+overdraw
  const forwardAluM = pixelsM * overdraw * lightCount;

  const deferredBwMB = pixelsM * msaa * (gBufferBytes + 4) * (1 + 0.35 * overdraw) + pixelsM * msaa * (gBufferBytes + 8);
  const deferredAluM = pixelsM * msaa * lightCount * 0.45; // assuming scissor/volume culling

  const clusteredBwMB = pixelsM * msaa * (4 + 8) + 16 * 9 * 24 * 0.08;
  const clusteredAluM = pixelsM * msaa * clusterLightsAvg;

  const maxAlu = Math.max(forwardAluM, deferredAluM, clusteredAluM, 1);
  const maxBw = Math.max(forwardBwMB, deferredBwMB, clusteredBwMB, 1);

  const transitionStyle = reducedMotion ? 'none' : 'all 180ms ease';

  return (
    <CustomLab
      title="Shadow Bias, CSM Splits & Shading Bandwidth Lab"
      badge="Interactive Lab"
      actions={
        <>
          <button
            type="button"
            className={`step-btn ${mode === 'shadows' ? 'primary' : ''}`}
            onClick={() => setMode('shadows')}
          >
            <Sun size={13} /> Shadows &amp; CSM
          </button>
          <button
            type="button"
            className={`step-btn ${mode === 'shading' ? 'primary' : ''}`}
            onClick={() => setMode('shading')}
          >
            <Layers size={13} /> Forward vs. Deferred
          </button>
          <button type="button" className="step-btn" onClick={reset}>
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      {mode === 'shadows' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className={`lab-banner lab-banner--${shadowStatus.tone}`}>
            <span>
              <strong>{shadowStatus.label}</strong> — Depth bias: <code>{biasMm} mm</code> |
              Minimum slope-adjusted bias: <code>{neededBiasMm.toFixed(1)} mm</code> |
              PCSS penumbra: <code>{penumbraWorldM.toFixed(2)} m</code> ({pcssKernelPx}×{pcssKernelPx} tap kernel)
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12 }}>
            <div className="panel-box" style={{ minWidth: 0 }}>
              <div className="panel-box-title">Bias, Acne &amp; PCSS Controls</div>
              <div style={{ display: 'grid', gap: 8, fontSize: 12 }}>
                <label style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <span>Constant Depth Bias: <strong>{biasMm} mm</strong></span>
                  <input type="range" min={0} max={90} value={biasMm} onChange={(e) => setBiasMm(Number(e.target.value))} />
                </label>
                <label style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <span>Surface Slope Angle θ: <strong>{slopeDeg}°</strong> (tan θ = {tanTheta.toFixed(2)})</span>
                  <input type="range" min={5} max={80} value={slopeDeg} onChange={(e) => setSlopeDeg(Number(e.target.value))} />
                </label>
                <label style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <span>Area Light Width w_L: <strong>{lightSizeM.toFixed(2)} m</strong></span>
                  <input type="range" min={5} max={150} value={Math.round(lightSizeM * 100)} onChange={(e) => setLightSizeM(Number(e.target.value) / 100)} />
                </label>
                <label style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <span>Blocker Distance d_b / Receiver d_r: <strong>{blockerDistM.toFixed(1)} m / {receiverDistM.toFixed(1)} m</strong></span>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 6 }}>
                    <input type="range" min={5} max={55} value={Math.round(blockerDistM * 10)} onChange={(e) => setBlockerDistM(Number(e.target.value) / 10)} />
                    <input type="range" min={10} max={120} value={Math.round(receiverDistM * 10)} onChange={(e) => setReceiverDistM(Number(e.target.value) / 10)} />
                  </div>
                </label>
              </div>
            </div>

            <div className="panel-box" style={{ minWidth: 0 }}>
              <div className="panel-box-title">Bias Cross-Section &amp; PCSS Penumbra</div>
              <svg viewBox="0 0 360 170" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Shadow map stair-step bias and penumbra diagram">
                <rect x="0" y="0" width="360" height="170" rx="6" fill="var(--bg-code)" stroke="var(--border)" />
                {/* Sloped surface */}
                <line x1="25" y1="142" x2="335" y2={Math.max(58, 142 - slopeDeg * 1.05)} stroke="var(--text)" strokeWidth="2.2" />
                {/* Stair-step shadow texels */}
                {[0, 1, 2, 3, 4, 5].map((i) => {
                  const x0 = 30 + i * 50;
                  const yBase = 142 - ((x0 + 25 - 25) / 310) * Math.min(84, slopeDeg * 1.05);
                  const biasShift = biasMm * 0.42;
                  const acne = biasMm < neededBiasMm * 0.7 && i % 2 === 1;
                  return (
                    <g key={i}>
                      <line
                        x1={x0}
                        y1={yBase + biasShift}
                        x2={x0 + 48}
                        y2={yBase + biasShift}
                        stroke={acne ? 'var(--danger)' : 'var(--accent)'}
                        strokeWidth="2.4"
                        style={{ transition: transitionStyle }}
                      />
                      {acne && (
                        <circle cx={x0 + 14} cy={yBase} r="4" fill="var(--danger)" />
                      )}
                    </g>
                  );
                })}
                {/* Box caster floating visual when Peter Panning */}
                <rect x="40" y="34" width="44" height="58" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
                <text x="62" y="67" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--purple)">Caster</text>
                {/* Detached shadow indicator */}
                <line
                  x1={84 + Math.max(0, (biasMm - neededBiasMm * 1.5) * 0.45)}
                  y1={120}
                  x2={84 + Math.max(0, (biasMm - neededBiasMm * 1.5) * 0.45) + 40 + penumbraWorldM * 18}
                  y2={112}
                  stroke={shadowStatus.tone === 'warn' ? 'var(--warn)' : 'var(--text-secondary)'}
                  strokeWidth="6"
                  strokeOpacity="0.45"
                  strokeLinecap="round"
                  style={{ transition: transitionStyle }}
                />
                <text x="16" y="20" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {biasMm < neededBiasMm * 0.7 ? 'Red dots: texel depth < surface (ACNE)' : biasMm > neededBiasMm * 2.4 + 28 ? 'Gap under caster: PETER PANNING' : 'Shadow plane cleanly offset below surface'}
                </text>
                <text x="16" y="159" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--teal)">
                  w_penumbra = ((d_r - d_b) / d_b) * w_L = {penumbraWorldM.toFixed(2)} m
                </text>
              </svg>
            </div>
          </div>

          <div className="panel-box">
            <div className="panel-box-title">Practical Split Scheme — 4-Cascade Shadow Map (0.5 m → 160 m)</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center', marginBottom: 10, fontSize: 12 }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span>Split λ (0 uniform → 1 log): <strong>{lambda.toFixed(2)}</strong></span>
                <input type="range" min={0} max={100} value={Math.round(lambda * 100)} onChange={(e) => setLambda(Number(e.target.value) / 100)} />
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span>Map Resolution:</span>
                {[1024, 2048, 4096].map((r) => (
                  <button
                    key={r}
                    type="button"
                    className={`step-btn ${shadowRes === r ? 'active' : ''}`}
                    onClick={() => setShadowRes(r)}
                  >
                    {r}²
                  </button>
                ))}
              </label>
            </div>
            {/* Stacked split bar */}
            <div style={{ display: 'flex', height: 26, borderRadius: 6, overflow: 'hidden', border: '1px solid var(--border)' }}>
              {cascades.map((c) => {
                const pct = (c.spanM / (160 - 0.5)) * 100;
                return (
                  <div
                    key={c.index}
                    style={{
                      width: `${Math.max(4, pct)}%`,
                      background: c.color,
                      color: '#fff',
                      fontSize: 10,
                      fontWeight: 700,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transition: transitionStyle,
                    }}
                    title={`Cascade ${c.index}: ${c.nearM.toFixed(1)}m – ${c.farM.toFixed(1)}m`}
                  >
                    C{c.index}
                  </div>
                );
              })}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 8, marginTop: 10, fontSize: 11.5 }}>
              {cascades.map((c) => (
                <div key={c.index} style={{ padding: '6px 8px', borderRadius: 6, background: 'var(--bg-subtle)', border: '1px solid var(--border)', minWidth: 0 }}>
                  <div style={{ fontWeight: 700, color: c.color }}>Cascade {c.index}</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5 }}>{c.nearM.toFixed(1)}–{c.farM.toFixed(1)} m</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: 10.5 }}>~{c.texelCm.toFixed(2)} cm/texel</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12 }}>
            <div className="panel-box" style={{ minWidth: 0 }}>
              <div className="panel-box-title">Scene &amp; G-Buffer Parameters</div>
              <div style={{ display: 'grid', gap: 8, fontSize: 12 }}>
                <div style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
                  <span>Resolution:</span>
                  {(['1080p', '1440p', '4k'] as const).map((r) => (
                    <button key={r} type="button" className={`step-btn ${resPreset === r ? 'active' : ''}`} onClick={() => setResPreset(r)}>
                      {r}
                    </button>
                  ))}
                  <span style={{ marginLeft: 8 }}>MSAA:</span>
                  {([1, 4] as const).map((m) => (
                    <button key={m} type="button" className={`step-btn ${msaa === m ? 'active' : ''}`} onClick={() => setMsaa(m)}>
                      {m}×
                    </button>
                  ))}
                </div>
                <label style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <span>Active Dynamic Lights: <strong>{lightCount}</strong></span>
                  <input type="range" min={8} max={512} step={8} value={lightCount} onChange={(e) => setLightCount(Number(e.target.value))} />
                </label>
                <label style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <span>Geometry Overdraw: <strong>{overdraw.toFixed(1)}×</strong></span>
                  <input type="range" min={10} max={50} value={Math.round(overdraw * 10)} onChange={(e) => setOverdraw(Number(e.target.value) / 10)} />
                </label>
                <label style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <span>G-Buffer Fatness: <strong>{gBufferBytes} B/px</strong></span>
                  <input type="range" min={16} max={48} step={4} value={gBufferBytes} onChange={(e) => setGBufferBytes(Number(e.target.value))} />
                </label>
              </div>
            </div>

            <div className="panel-box" style={{ minWidth: 0 }}>
              <div className="panel-box-title">Estimated Cost per Frame ({pixelsM.toFixed(2)} MP)</div>
              {[
                { name: 'Classic Forward', alu: forwardAluM, bw: forwardBwMB, color: 'var(--danger)' },
                { name: 'Deferred G-Buffer', alu: deferredAluM, bw: deferredBwMB, color: 'var(--warn)' },
                { name: 'Clustered Forward+', alu: clusteredAluM, bw: clusteredBwMB, color: 'var(--ok)' },
              ].map((row) => (
                <div key={row.name} style={{ marginBottom: 10 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, marginBottom: 3 }}>
                    <span style={{ fontWeight: 700 }}>{row.name}</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5 }}>
                      {row.alu.toFixed(0)}M light-evals · {row.bw.toFixed(0)} MB DRAM
                    </span>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
                    <div style={{ height: 10, background: 'var(--bg-muted)', borderRadius: 4, overflow: 'hidden' }} title="ALU Light Evaluations">
                      <div style={{ width: `${Math.max(3, (row.alu / maxAlu) * 100)}%`, height: '100%', background: row.color, transition: transitionStyle }} />
                    </div>
                    <div style={{ height: 10, background: 'var(--bg-muted)', borderRadius: 4, overflow: 'hidden' }} title="DRAM Traffic MB">
                      <div style={{ width: `${Math.max(3, (row.bw / maxBw) * 100)}%`, height: '100%', background: 'var(--accent)', transition: transitionStyle }} />
                    </div>
                  </div>
                </div>
              ))}
              <div style={{ fontSize: 10.5, color: 'var(--text-muted)' }}>
                Left bar = shading ALU evaluations; Right bar = approximate framebuffer DRAM traffic (MB/frame).
                Notice how 4× MSAA explodes Deferred G-Buffer bandwidth while Clustered Forward+ keeps memory lean.
              </div>
            </div>
          </div>
        </div>
      )}
    </CustomLab>
  );
}
