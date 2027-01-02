import { useMemo, useState } from 'react';
import { RotateCcw, MousePointer2, Compass, ListOrdered } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabMode = 'fitts' | 'steering' | 'hick';

const PRESET_FITTS = [
  { label: 'Tiny Toolbar Icon', distance: 640, width: 16, edgePinned: false },
  { label: 'Comfortable CTA', distance: 260, width: 140, edgePinned: false },
  { label: 'macOS Top Menu Edge', distance: 520, width: 28, edgePinned: true },
];

export function FittsHickSteeringLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<LabMode>('fitts');

  // Fitts parameters (Shannon form: T = a + b * log2(1 + D / W))
  const [distance, setDistance] = useState<number>(400);
  const [targetW, setTargetW] = useState<number>(40);
  const [edgePinned, setEdgePinned] = useState<boolean>(false);
  const [fittsA] = useState<number>(120); // ms intercept (reaction / press overhead)
  const [fittsB] = useState<number>(150); // ms/bit slope (inverse throughput ~6.67 bits/s)

  // Steering parameters (Accot-Zhai: T = a + b * (A / W))
  const [tunnelLen, setTunnelLen] = useState<number>(280);
  const [tunnelW, setTunnelW] = useState<number>(28);

  // Hick-Hyman parameters (T = a_h + b_h * log2(N + 1))
  const [numChoices, setNumChoices] = useState<number>(8);
  const [uniformProb, setUniformProb] = useState<boolean>(true);
  const [hickA] = useState<number>(200);
  const [hickB] = useState<number>(155);

  const fittsMetrics = useMemo(() => {
    const effectiveW = edgePinned ? 4000 : targetW; // clamped edge overshoot acts like huge effective W
    const id = Math.log2(1 + distance / effectiveW);
    const timeMs = fittsA + fittsB * id;
    const throughput = id > 0 ? id / (timeMs / 1000) : 0;
    const normalId = Math.log2(1 + distance / targetW);
    const normalMs = fittsA + fittsB * normalId;
    return { id, timeMs, throughput, normalId, normalMs, savedMs: normalMs - timeMs };
  }, [distance, targetW, edgePinned, fittsA, fittsB]);

  const steeringMetrics = useMemo(() => {
    const id = tunnelLen / tunnelW;
    const timeMs = 150 + 110 * id;
    const fittsSameRatioMs = fittsA + fittsB * Math.log2(1 + id);
    return { id, timeMs, fittsSameRatioMs, ratio: timeMs / fittsSameRatioMs };
  }, [tunnelLen, tunnelW, fittsA, fittsB]);

  const hickMetrics = useMemo(() => {
    // Non-uniform realistic distribution: top 1 item p=0.50, rest share 0.50
    let entropy = Math.log2(numChoices + 1);
    if (!uniformProb && numChoices > 1) {
      const pTop = 0.5;
      const pRest = 0.5 / (numChoices - 1);
      entropy = -(pTop * Math.log2(pTop) + (numChoices - 1) * pRest * Math.log2(pRest));
    }
    const timeMs = hickA + hickB * entropy;
    const menuDepthTwo = Math.ceil(Math.sqrt(numChoices));
    const twoLevelMs = 2 * (hickA + hickB * Math.log2(menuDepthTwo + 1));
    return { entropy, timeMs, menuDepthTwo, twoLevelMs };
  }, [numChoices, uniformProb, hickA, hickB]);

  const reset = () => {
    setDistance(400);
    setTargetW(40);
    setEdgePinned(false);
    setTunnelLen(280);
    setTunnelW(28);
    setNumChoices(8);
    setUniformProb(true);
  };

  const transition = reducedMotion ? 'none' : 'all 180ms ease';

  return (
    <CustomLab
      title="Quantitative Motor & Decision Law Explorer"
      badge="Interactive Lab"
      actions={
        <button type="button" className="step-btn" onClick={reset}>
          <RotateCcw size={13} /> Reset Defaults
        </button>
      }
    >
      <div className="step-pills">
        <button type="button" className={`step-pill ${mode === 'fitts' ? 'active' : ''}`} onClick={() => setMode('fitts')}>
          <MousePointer2 size={12} style={{ verticalAlign: -2, marginRight: 4 }} />
          Fitts&apos;s Law (Pointing)
        </button>
        <button type="button" className={`step-pill ${mode === 'steering' ? 'active' : ''}`} onClick={() => setMode('steering')}>
          <Compass size={12} style={{ verticalAlign: -2, marginRight: 4 }} />
          Accot–Zhai Steering Law
        </button>
        <button type="button" className={`step-pill ${mode === 'hick' ? 'active' : ''}`} onClick={() => setMode('hick')}>
          <ListOrdered size={12} style={{ verticalAlign: -2, marginRight: 4 }} />
          Hick–Hyman Law (Choice)
        </button>
      </div>

      {mode === 'fitts' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
          <div className="panel-box" style={{ minWidth: 0 }}>
            <div className="panel-box-title" style={{ textTransform: 'none' }}>
              Target Geometry (a = 120 ms, b = 150 ms/bit)
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '0.65rem' }}>
              {PRESET_FITTS.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  className="step-btn"
                  onClick={() => {
                    setDistance(p.distance);
                    setTargetW(p.width);
                    setEdgePinned(p.edgePinned);
                  }}
                >
                  {p.label}
                </button>
              ))}
            </div>

            <label style={{ display: 'block', fontSize: '0.8rem', marginBottom: '0.55rem' }}>
              Distance D: <strong className="mono">{distance} px</strong>
              <input
                type="range"
                min={40}
                max={800}
                step={20}
                value={distance}
                onChange={(e) => setDistance(Number(e.target.value))}
                style={{ width: '100%', marginTop: 4 }}
              />
            </label>

            <label style={{ display: 'block', fontSize: '0.8rem', marginBottom: '0.55rem' }}>
              Target Width W: <strong className="mono">{targetW} px</strong>
              <input
                type="range"
                min={8}
                max={200}
                step={4}
                value={targetW}
                onChange={(e) => setTargetW(Number(e.target.value))}
                style={{ width: '100%', marginTop: 4 }}
              />
            </label>

            <button
              type="button"
              className={`step-btn ${edgePinned ? 'active' : ''}`}
              onClick={() => setEdgePinned((v) => !v)}
              style={{ width: '100%', justifyContent: 'space-between' }}
            >
              <span>Pin target to screen edge (infinite W in depth)</span>
              <span className="mono">{edgePinned ? 'ON' : 'OFF'}</span>
            </button>
          </div>

          <div className="panel-box" style={{ minWidth: 0 }}>
            <div className="panel-box-title" style={{ textTransform: 'none' }}>
              Shannon Fitts Prediction
            </div>
            <svg viewBox="0 0 380 110" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Fitts Law distance and target width diagram">
              <rect x="6" y="8" width="368" height="94" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
              {/* Start cursor */}
              <circle cx="32" cy="56" r="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
              <text x="32" y="80" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Start</text>
              {/* Distance line */}
              <line x1="42" y1="56" x2={Math.min(342, 42 + (distance / 800) * 280)} y2="56" stroke="var(--accent)" strokeWidth="2" strokeDasharray="5 3" style={{ transition }} />
              <text x="155" y="46" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--accent)">D = {distance} px</text>
              {/* Target */}
              {(() => {
                const visualW = Math.max(8, Math.min(72, targetW * 0.42));
                const centerX = Math.min(358 - visualW / 2, 42 + (distance / 800) * 280);
                const x = edgePinned ? 366 - visualW : centerX - visualW / 2;
                return (
                  <g>
                    {edgePinned && (
                      <line x1="368" y1="12" x2="368" y2="98" stroke="var(--ok)" strokeWidth="4" />
                    )}
                    <rect
                      x={x}
                      y="32"
                      width={visualW}
                      height="48"
                      rx="4"
                      fill={edgePinned ? 'var(--ok-soft)' : 'var(--purple-soft)'}
                      stroke={edgePinned ? 'var(--ok)' : 'var(--purple)'}
                      strokeWidth="2"
                      style={{ transition }}
                    />
                    <text x={x + visualW / 2} y="92" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                      {edgePinned ? 'Edge ∞' : `W=${targetW}`}
                    </text>
                  </g>
                );
              })()}
            </svg>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.45rem', marginTop: '0.6rem' }}>
              <div style={{ padding: '0.45rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-subtle)' }}>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Index of Diff.</div>
                <div className="mono" style={{ fontSize: '0.96rem', fontWeight: 700, color: 'var(--accent)' }}>
                  {fittsMetrics.id.toFixed(2)} bits
                </div>
              </div>
              <div style={{ padding: '0.45rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-subtle)' }}>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Predicted Time</div>
                <div className="mono" style={{ fontSize: '0.96rem', fontWeight: 700, color: edgePinned ? 'var(--ok)' : 'var(--purple)' }}>
                  {Math.round(fittsMetrics.timeMs)} ms
                </div>
              </div>
              <div style={{ padding: '0.45rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-subtle)' }}>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Edge Savings</div>
                <div className="mono" style={{ fontSize: '0.96rem', fontWeight: 700, color: edgePinned ? 'var(--ok)' : 'var(--text-muted)' }}>
                  {edgePinned ? `-${Math.round(fittsMetrics.savedMs)} ms` : '0 ms'}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {mode === 'steering' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
          <div className="panel-box" style={{ minWidth: 0 }}>
            <div className="panel-box-title" style={{ textTransform: 'none' }}>
              Cascading Menu Tunnel (A / W Linear Growth)
            </div>
            <label style={{ display: 'block', fontSize: '0.8rem', marginBottom: '0.6rem' }}>
              Tunnel Length A (submenu travel): <strong className="mono">{tunnelLen} px</strong>
              <input
                type="range"
                min={60}
                max={480}
                step={20}
                value={tunnelLen}
                onChange={(e) => setTunnelLen(Number(e.target.value))}
                style={{ width: '100%', marginTop: 4 }}
              />
            </label>
            <label style={{ display: 'block', fontSize: '0.8rem' }}>
              Tunnel Height / Width W (menu row height): <strong className="mono">{tunnelW} px</strong>
              <input
                type="range"
                min={14}
                max={64}
                step={2}
                value={tunnelW}
                onChange={(e) => setTunnelW(Number(e.target.value))}
                style={{ width: '100%', marginTop: 4 }}
              />
            </label>
            <div className="lab-banner lab-banner--warn" style={{ marginTop: '0.7rem', fontSize: '0.79rem' }}>
              Steering cost grows <strong>linearly</strong> with A/W, unlike Fitts pointing which grows only <strong>logarithmically</strong> with log₂(1 + D/W).
            </div>
          </div>

          <div className="panel-box" style={{ minWidth: 0 }}>
            <div className="panel-box-title" style={{ textTransform: 'none' }}>
              Steering vs. Pointing Cost Comparison
            </div>
            <svg viewBox="0 0 380 96" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Accot-Zhai steering tunnel diagram">
              <rect x="10" y={48 - tunnelW * 0.45} width={Math.min(350, (tunnelLen / 480) * 340)} height={tunnelW * 0.9} rx="4" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="2" style={{ transition }} />
              <line x1="20" y1="48" x2={Math.min(345, 20 + (tunnelLen / 480) * 320)} y2="48" stroke="var(--warn)" strokeWidth="2" strokeDasharray="4 3" style={{ transition }} />
              <text x="180" y="90" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                ID_steer = A / W = {steeringMetrics.id.toFixed(1)}
              </text>
            </svg>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', marginTop: '0.5rem' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem' }}>
                  <span>Accot–Zhai Steering</span>
                  <span className="mono" style={{ fontWeight: 700, color: 'var(--danger)' }}>{Math.round(steeringMetrics.timeMs)} ms</span>
                </div>
                <div className="metric-track">
                  <div className="metric-fill" style={{ width: `${Math.min(100, (steeringMetrics.timeMs / 4000) * 100)}%`, background: 'var(--danger)', transition }} />
                </div>
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem' }}>
                  <span>Fitts Pointing (same ratio)</span>
                  <span className="mono" style={{ fontWeight: 700, color: 'var(--ok)' }}>{Math.round(steeringMetrics.fittsSameRatioMs)} ms</span>
                </div>
                <div className="metric-track">
                  <div className="metric-fill" style={{ width: `${Math.min(100, (steeringMetrics.fittsSameRatioMs / 4000) * 100)}%`, background: 'var(--ok)', transition }} />
                </div>
              </div>
              <div style={{ fontSize: '0.77rem', color: 'var(--text-muted)' }}>
                Steering penalty multiplier: <strong className="mono">{steeringMetrics.ratio.toFixed(2)}×</strong> slower than pointing across the same ratio.
              </div>
            </div>
          </div>
        </div>
      )}

      {mode === 'hick' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
          <div className="panel-box" style={{ minWidth: 0 }}>
            <div className="panel-box-title" style={{ textTransform: 'none' }}>
              Choice Set & Probability Skew
            </div>
            <label style={{ display: 'block', fontSize: '0.8rem', marginBottom: '0.6rem' }}>
              Number of choices N: <strong className="mono">{numChoices}</strong>
              <input
                type="range"
                min={2}
                max={64}
                step={1}
                value={numChoices}
                onChange={(e) => setNumChoices(Number(e.target.value))}
                style={{ width: '100%', marginTop: 4 }}
              />
            </label>
            <div style={{ display: 'flex', gap: '0.4rem' }}>
              <button
                type="button"
                className={`step-btn ${uniformProb ? 'active' : ''}`}
                onClick={() => setUniformProb(true)}
                style={{ flex: 1 }}
              >
                Equal Prob. (1/N)
              </button>
              <button
                type="button"
                className={`step-btn ${!uniformProb ? 'active' : ''}`}
                onClick={() => setUniformProb(false)}
                style={{ flex: 1 }}
              >
                Skewed (Top p=0.50)
              </button>
            </div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.55rem', lineHeight: 1.48 }}>
              Hyman&apos;s generalization replaces log₂(N+1) with Shannon entropy H = −Σ pᵢ log₂ pᵢ. Making frequent actions obvious lowers entropy and speeds decisions.
            </div>
          </div>

          <div className="panel-box" style={{ minWidth: 0 }}>
            <div className="panel-box-title" style={{ textTransform: 'none' }}>
              Flat Menu vs. 2-Level Grouping
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.45rem' }}>
              <div style={{ padding: '0.45rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-subtle)' }}>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Entropy H</div>
                <div className="mono" style={{ fontSize: '0.96rem', fontWeight: 700, color: 'var(--accent)' }}>
                  {hickMetrics.entropy.toFixed(2)} bits
                </div>
              </div>
              <div style={{ padding: '0.45rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-subtle)' }}>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Flat List RT</div>
                <div className="mono" style={{ fontSize: '0.96rem', fontWeight: 700, color: 'var(--ok)' }}>
                  {Math.round(hickMetrics.timeMs)} ms
                </div>
              </div>
              <div style={{ padding: '0.45rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-subtle)' }}>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>2-Level ({hickMetrics.menuDepthTwo}×{hickMetrics.menuDepthTwo})</div>
                <div className="mono" style={{ fontSize: '0.96rem', fontWeight: 700, color: 'var(--warn)' }}>
                  {Math.round(hickMetrics.twoLevelMs)} ms
                </div>
              </div>
            </div>
            <div className={`lab-banner ${hickMetrics.timeMs < hickMetrics.twoLevelMs ? 'lab-banner--ok' : 'lab-banner--warn'}`} style={{ marginTop: '0.65rem', fontSize: '0.79rem' }}>
              {hickMetrics.timeMs < hickMetrics.twoLevelMs
                ? `A flat list wins by ${Math.round(hickMetrics.twoLevelMs - hickMetrics.timeMs)} ms because splitting into 2 decisions pays the fixed intercept a = 200 ms twice.`
                : 'Deeply skewed items or memory-scanning costs make grouping worthwhile despite paying the extra decision step.'}
            </div>
          </div>
        </div>
      )}
    </CustomLab>
  );
}
