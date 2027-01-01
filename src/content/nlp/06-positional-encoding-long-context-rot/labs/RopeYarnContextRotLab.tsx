import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { Compass, RotateCcw, Sparkles } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type ScalingMethod = 'unscaled' | 'pi' | 'ntk' | 'yarn';

const L_TRAIN = 4096;
const BASE = 10000;
const D_HEAD = 128; // 64 complex pairs (k = 0..63)

interface BandSpec {
  id: string;
  label: string;
  k: number;
  role: string;
  color: string;
}

const BANDS: BandSpec[] = [
  { id: 'fast', label: 'High-Freq (k = 0)', k: 0, role: 'Local syntax & adjacency (1-5 tok)', color: 'var(--accent)' },
  { id: 'mid', label: 'Mid-Freq (k = 28)', k: 28, role: 'Clause & paragraph links (~300 tok)', color: 'var(--purple)' },
  { id: 'slow', label: 'Low-Freq (k = 58)', k: 58, role: 'Document-scale distance (>4k tok)', color: 'var(--teal)' },
];

function computeEffectiveTheta(k: number, method: ScalingMethod, scale: number): { theta: number; tempFactor: number } {
  const rawTheta = Math.pow(BASE, (-2 * k) / D_HEAD);
  if (method === 'unscaled' || scale === 1) {
    return { theta: rawTheta, tempFactor: 1.0 };
  }
  if (method === 'pi') {
    // Position Interpolation: divides ALL frequencies uniformly by s
    return { theta: rawTheta / scale, tempFactor: 1.0 };
  }
  if (method === 'ntk') {
    // NTK-aware scaling: scales base by s^(d/(d-2))
    const newBase = BASE * Math.pow(scale, D_HEAD / (D_HEAD - 2));
    return { theta: Math.pow(newBase, (-2 * k) / D_HEAD), tempFactor: 1.0 };
  }
  // YaRN ("by parts" ramp + attention temperature 1/sqrt(t) where sqrt(1/t) = 0.1*ln(s)+1)
  // Wavelength lambda_k = 2*pi / rawTheta; partition on r = L_train / lambda_k
  const lambda = (2 * Math.PI) / rawTheta;
  const r = L_TRAIN / lambda;
  const alpha = 1;
  const beta = 32;
  let gamma = 0; // 0 = full interpolation (1/s), 1 = no scaling (raw)
  if (r <= alpha) gamma = 0;
  else if (r >= beta) gamma = 1;
  else gamma = (r - alpha) / (beta - alpha);

  const theta = (1 - gamma) * (rawTheta / scale) + gamma * rawTheta;
  const invSqrtT = 0.1 * Math.log(scale) + 1.0;
  return { theta, tempFactor: invSqrtT * invSqrtT };
}

export function RopeYarnContextRotLab() {
  const { reducedMotion } = useSlidePlayback();
  const [method, setMethod] = useState<ScalingMethod>('yarn');
  const [scale, setScale] = useState<number>(4); // 4x -> 16,384 target
  const [delta, setDelta] = useState<number>(6144); // beyond 4k!
  const [pinSinks, setPinSinks] = useState<boolean>(true);
  const rootRef = useRef<HTMLDivElement>(null);

  const targetCtx = L_TRAIN * scale;

  const bandReadings = useMemo(() => {
    return BANDS.map((b) => {
      const rawTheta = Math.pow(BASE, (-2 * b.k) / D_HEAD);
      const { theta, tempFactor } = computeEffectiveTheta(b.k, method, scale);
      const angle = delta * theta;
      const trainMaxAngle = L_TRAIN * rawTheta;
      const oodPhase = angle > trainMaxAngle && method === 'unscaled';
      const localSquashed = b.k === 0 && method === 'pi' && scale > 1;
      return {
        ...b,
        rawTheta,
        theta,
        angle,
        cosVal: Math.cos(angle),
        trainMaxAngle,
        oodPhase,
        localSquashed,
        tempFactor,
      };
    });
  }, [method, scale, delta]);

  // Lost-in-the-middle U-curve & RULER multi-hop curve
  const depthCurve = useMemo(() => {
    const depths = [0, 20, 40, 50, 60, 80, 100];
    return depths.map((pct) => {
      const distFromEdge = Math.min(pct, 100 - pct) / 50; // 0 at edges, 1 in dead middle
      const methodPenalty =
        method === 'unscaled' && targetCtx > L_TRAIN
          ? 52
          : method === 'pi'
          ? 14
          : method === 'ntk'
          ? 9
          : 4;
      const sinkBonus = pinSinks ? 0 : 28;
      const niah = Math.max(
        5,
        Math.min(99, Math.round(98 - distFromEdge * (14 + methodPenalty * 0.45) - methodPenalty * 0.55 - sinkBonus * 0.5))
      );
      const ruler = Math.max(
        3,
        Math.min(96, Math.round(niah - 14 - distFromEdge * 18 - (scale > 4 ? 8 : 0)))
      );
      return { pct, niah, ruler };
    });
  }, [method, targetCtx, pinSinks, scale]);

  useEffect(() => {
    if (reducedMotion || !rootRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-clock-needle="true"]',
        { opacity: 0.5 },
        { opacity: 1, duration: 0.25, ease: 'power2.out' }
      );
    }, rootRef);
    return () => ctx.revert();
  }, [method, scale, delta, reducedMotion]);

  const methodNames: Record<ScalingMethod, string> = {
    unscaled: 'Unscaled RoPE (4k)',
    pi: 'Linear PI (÷s)',
    ntk: 'NTK-Aware Base',
    yarn: 'YaRN (3-Band + Temp)',
  };

  return (
    <CustomLab
      title="RoPE Frequency Clocks, YaRN Extrapolation & Context Rot Lab"
      badge="Interactive Lab"
      actions={
        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
          {[1, 4, 8].map((s) => (
            <button
              key={s}
              type="button"
              className={`step-btn ${scale === s ? 'active' : ''}`}
              onClick={() => {
                setScale(s);
                setDelta(Math.min(s * L_TRAIN, Math.max(256, delta)));
              }}
            >
              Target {s * 4}k ({s}×)
            </button>
          ))}
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setMethod('yarn');
              setScale(4);
              setDelta(6144);
              setPinSinks(true);
            }}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      <div ref={rootRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {/* Method & Sink Bar */}
        <div className="lab-banner">
          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
            {(['unscaled', 'pi', 'ntk', 'yarn'] as ScalingMethod[]).map((m) => (
              <button
                key={m}
                type="button"
                className={`step-btn ${method === m ? 'primary' : ''}`}
                onClick={() => setMethod(m)}
              >
                {methodNames[m]}
              </button>
            ))}
          </div>
          <button
            type="button"
            className={`step-btn ${pinSinks ? 'active' : ''}`}
            onClick={() => setPinSinks((v) => !v)}
          >
            StreamingLLM Sink Tokens (4 pinned): {pinSinks ? 'ON' : 'OFF'}
          </button>
        </div>

        {/* Relative distance slider */}
        <div className="panel-box">
          <div className="slider-control">
            <div className="kv-row">
              <span style={{ fontWeight: 600 }}>
                Relative Offset Δ = m − n (between Query at m and Key at n)
              </span>
              <span className="mono" style={{ color: delta > L_TRAIN ? 'var(--warn)' : 'var(--ok)', fontWeight: 700 }}>
                Δ = {delta.toLocaleString()} tokens {delta > L_TRAIN ? '(beyond 4k L_train!)' : '(within 4k L_train)'}
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={targetCtx}
              step={Math.max(1, Math.floor(targetCtx / 128))}
              value={delta}
              onChange={(e) => setDelta(parseInt(e.target.value, 10))}
            />
          </div>
        </div>

        {/* 3 Complex Plane Clocks */}
        <div className="lab-grid-3">
          {bandReadings.map((b) => {
            const rad = b.angle;
            const cx = 62;
            const cy = 58;
            const r = 40;
            const px = cx + r * Math.cos(rad);
            const py = cy - r * Math.sin(rad); // counter-clockwise math angle
            const badgeColor = b.oodPhase || b.localSquashed ? 'var(--danger)' : b.color;
            return (
              <div key={b.id} className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <div className="panel-box-title" style={{ color: badgeColor, marginBottom: 0 }}>
                  {b.label}
                </div>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>{b.role}</div>
                <svg viewBox="0 0 124 116" style={{ width: '100%', maxWidth: 145, margin: '0 auto', display: 'block' }}>
                  <circle cx={cx} cy={cy} r={r} fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
                  <line x1={cx - r - 4} y1={cy} x2={cx + r + 4} y2={cy} stroke="var(--border)" strokeWidth="1" />
                  <line x1={cx} y1={cy - r - 4} x2={cx} y2={cy + r + 4} stroke="var(--border)" strokeWidth="1" />
                  {/* Query reference vector at 0 rad */}
                  <line x1={cx} y1={cy} x2={cx + r} y2={cy} stroke="var(--text-faint)" strokeWidth="1.5" strokeDasharray="3 2" />
                  {/* Rotated Key vector */}
                  <line
                    data-clock-needle="true"
                    x1={cx}
                    y1={cy}
                    x2={px}
                    y2={py}
                    stroke={badgeColor}
                    strokeWidth="2.4"
                  />
                  <circle cx={px} cy={py} r="4.2" fill={badgeColor} />
                  <text x={cx} y={110} textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    Δθ = {b.angle.toFixed(2)} rad (cos {b.cosVal.toFixed(2)})
                  </text>
                </svg>
                <div style={{ fontSize: '0.74rem', fontFamily: 'var(--font-mono)', color: badgeColor }}>
                  {b.oodPhase
                    ? '⚠ OOD angle > train max!'
                    : b.localSquashed
                    ? `⚠ High-freq squashed ÷${scale}!`
                    : `✓ θ' = ${b.theta.toExponential(2)}`}
                </div>
              </div>
            );
          })}
        </div>

        {/* Context Rot U-Curve + Sink Status */}
        <div className="panel-box">
          <div className="panel-box-title">
            Lost-in-the-Middle Retrieval Accuracy vs. Needle Depth ({targetCtx.toLocaleString()} ctx · {methodNames[method]})
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0, 1fr))', gap: '0.4rem', alignItems: 'end', height: 110, paddingTop: '0.4rem' }}>
            {depthCurve.map((pt) => (
              <div key={pt.pct} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.2rem', height: '100%', justifyContent: 'flex-end' }}>
                <div style={{ display: 'flex', gap: '3px', alignItems: 'flex-end', height: 74, width: '100%', justifyContent: 'center' }}>
                  <div
                    title={`NIAH: ${pt.niah}%`}
                    style={{
                      width: '38%',
                      height: `${Math.max(6, pt.niah * 0.72)}px`,
                      background: 'var(--accent)',
                      borderRadius: '3px 3px 0 0',
                    }}
                  />
                  <div
                    title={`RULER Multi-Hop: ${pt.ruler}%`}
                    style={{
                      width: '38%',
                      height: `${Math.max(6, pt.ruler * 0.72)}px`,
                      background: pt.ruler < 45 ? 'var(--danger)' : 'var(--teal)',
                      borderRadius: '3px 3px 0 0',
                    }}
                  />
                </div>
                <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
                  {pt.pct}%
                </div>
                <div className="mono" style={{ fontSize: '0.66rem', color: 'var(--text-secondary)' }}>
                  {pt.niah}/{pt.ruler}
                </div>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.45rem' }}>
            <span>
              <strong style={{ color: 'var(--accent)' }}>Blue bar:</strong> Single-Needle NIAH (%) ·{' '}
              <strong style={{ color: 'var(--teal)' }}>Teal/Red bar:</strong> Multi-Hop RULER (%)
            </span>
            <span>
              <Compass size={12} style={{ verticalAlign: 'middle' }} /> 0% = Primacy (Start) · 50% = Dead Middle · 100% = Recency (End)
            </span>
          </div>
        </div>

        <div className={`lab-banner ${method === 'yarn' && pinSinks ? 'lab-banner--ok' : 'lab-banner--warn'}`} style={{ fontSize: '0.8rem' }}>
          <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'flex-start' }}>
            <Sparkles size={15} style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              {!pinSinks ? (
                <>
                  <strong>Sink Eviction Collapse:</strong> Evicting the first 4 tokens breaks StreamingLLM attention
                  sinks—softmax mass has nowhere safe to dump idle probability, causing perplexity explosion!
                </>
              ) : method === 'unscaled' && scale > 1 ? (
                <>
                  <strong>Unscaled Extrapolation Fault:</strong> Low-frequency dimension <code>k=58</code> rotates past
                  any angle ever observed during 4k training, collapsing attention scores beyond 4,096 tokens.
                </>
              ) : method === 'pi' && scale > 1 ? (
                <>
                  <strong>Uniform PI Tradeoff:</strong> Dividing all frequencies by <code>{scale}×</code> keeps slow
                  clocks in-range, but compresses high-frequency local clock <code>k=0</code> by <code>{scale}×</code>,
                  blurring adjacent token order until fine-tuned.
                </>
              ) : method === 'ntk' ? (
                <>
                  <strong>NTK-Aware Base Scaling:</strong> Raising base <code>10,000 → {Math.round(BASE * Math.pow(scale, D_HEAD / (D_HEAD - 2))).toLocaleString()}</code>{' '}
                  protects high-frequency syntax better than PI, though mid/low bands still drift slightly at 8× without temperature scaling.
                </>
              ) : (
                <>
                  <strong>YaRN Optimum:</strong> High-frequency pairs stay unscaled (preserving local syntax), low-frequency
                  pairs interpolate by <code>1/{scale}</code>, middle bands ramp smoothly, and attention temperature{' '}
                  <code>t = {bandReadings[0].tempFactor.toFixed(2)}</code> preserves sharp retrieval!
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
