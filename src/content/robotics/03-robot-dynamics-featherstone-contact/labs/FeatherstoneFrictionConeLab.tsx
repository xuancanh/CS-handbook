import { useMemo, useState } from 'react';
import { RotateCcw, ShieldAlert, Scale, CheckCircle2 } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

export function FeatherstoneFrictionConeLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mu, setMu] = useState(0.6);
  const [fn, setFn] = useState(120); // Normal force (N)
  const [ft, setFt] = useState(48); // Tangential force (N)
  const [mass, setMass] = useState(12); // kg
  const [slopeDeg, setSlopeDeg] = useState(15);
  const [kp, setKp] = useState(250);
  const [kd, setKd] = useState(28);
  const [posErr, setPosErr] = useState(0.08);
  const velErr = 0.2;

  const calc = useMemo(() => {
    const g = 9.81;
    const rad = (slopeDeg * Math.PI) / 180;
    const gravN = mass * g * Math.cos(rad);
    const gravT = mass * g * Math.sin(rad);
    const limit = mu * fn;
    const slips = Math.abs(ft) > limit;
    const margin = limit - Math.abs(ft);
    const requiredMu = fn > 1 ? Math.abs(ft) / fn : 99;
    const pyramidOk = Math.abs(ft) <= (mu / Math.SQRT2) * fn;
    const tauImpedance = kp * posErr + kd * velErr;
    const motorLimit = 35; // typical QDD continuous torque (Nm)
    const gearRatio = 6;
    const effectiveInertiaRatio = gearRatio * gearRatio; // reflected rotor inertia ~ N^2
    return {
      gravN,
      gravT,
      limit,
      slips,
      margin,
      requiredMu,
      pyramidOk,
      tauImpedance,
      motorLimit,
      effectiveInertiaRatio,
    };
  }, [mu, fn, ft, mass, slopeDeg, kp, kd, posErr, velErr]);

  const applyPreset = (name: string) => {
    if (name === 'grip') {
      setMu(0.75);
      setFn(140);
      setFt(45);
      setSlopeDeg(12);
    } else if (name === 'slip') {
      setMu(0.35);
      setFn(110);
      setFt(62);
      setSlopeDeg(28);
    } else if (name === 'pyramid') {
      setMu(0.6);
      setFn(100);
      setFt(52); // inside circle (60) but outside inner inscribed square (~42.4)
      setSlopeDeg(20);
    }
  };

  // Cone SVG coords
  const W = 440;
  const H = 265;
  const ox = 220;
  const oy = 228;
  const maxForce = 180;
  const scale = 1.02;
  const coneTopY = oy - maxForce * scale;
  const coneHalfW = mu * maxForce * scale;
  const innerHalfW = (mu / Math.SQRT2) * maxForce * scale;

  const fx = ox + ft * scale;
  const fy = oy - fn * scale;

  return (
    <CustomLab
      title="Coulomb Friction Cone, Pyramid Linearization & QDD Impedance Explorer"
      badge="Interactive Dynamics Lab"
      actions={
        <button type="button" className="step-btn" onClick={() => applyPreset('grip')}>
          <RotateCcw size={13} /> Reset
        </button>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
          <button type="button" className="step-pill" onClick={() => applyPreset('grip')}>
            Stable Rubber Foot Grip
          </button>
          <button type="button" className="step-pill" onClick={() => applyPreset('slip')}>
            Ice Slip Violation
          </button>
          <button type="button" className="step-pill" onClick={() => applyPreset('pyramid')}>
            Inside Cone / Outside Inner Pyramid
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.2fr) minmax(0, 1fr)', gap: '0.85rem' }}>
          <div className="panel-box" style={{ padding: '0.55rem', minWidth: 0 }}>
            <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', textTransform: 'none' }}>
              <Scale size={13} /> 2D Contact Force Space (f_t vs. f_n) — μ = {mu.toFixed(2)}
            </div>
            <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
              <rect x={0} y={0} width={W} height={H} rx={8} fill="var(--bg-subtle)" stroke="var(--border)" />

              {/* Ground plane */}
              <line x1={25} y1={oy} x2={W - 25} y2={oy} stroke="var(--text-muted)" strokeWidth={2} />
              <line x1={ox} y1={oy + 10} x2={ox} y2={20} stroke="var(--border-strong)" strokeDasharray="4 4" />

              {/* True Coulomb friction cone */}
              <polygon
                points={`${ox},${oy} ${ox - coneHalfW},${coneTopY} ${ox + coneHalfW},${coneTopY}`}
                fill="var(--ok-soft)"
                stroke="var(--ok)"
                strokeWidth={2}
                opacity={0.75}
              />

              {/* Inscribed linearized pyramid (conservative) */}
              <polygon
                points={`${ox},${oy} ${ox - innerHalfW},${coneTopY} ${ox + innerHalfW},${coneTopY}`}
                fill="none"
                stroke="var(--accent)"
                strokeWidth={1.5}
                strokeDasharray="5 3"
              />

              {/* Contact force vector */}
              <line
                x1={ox}
                y1={oy}
                x2={fx}
                y2={fy}
                stroke={calc.slips ? 'var(--danger)' : 'var(--teal)'}
                strokeWidth={3.2}
                strokeLinecap="round"
                style={{ transition: reducedMotion ? 'none' : 'all 0.18s ease' }}
              />
              <circle cx={fx} cy={fy} r={6} fill={calc.slips ? 'var(--danger)' : 'var(--teal)'} stroke="var(--bg)" strokeWidth={1.5} />

              {/* Labels */}
              <text x={ox + 8} y={32} fontSize={10.5} fill="var(--text-muted)" fontFamily="var(--font-mono)">
                f_n (normal, N)
              </text>
              <text x={W - 88} y={oy + 17} fontSize={10.5} fill="var(--text-muted)" fontFamily="var(--font-mono)">
                f_t (shear)
              </text>
              <text x={14} y={24} fontSize={10} fill="var(--ok)" fontFamily="var(--font-mono)">
                Solid: |f_t| ≤ μ·f_n
              </text>
              <text x={14} y={39} fontSize={10} fill="var(--accent)" fontFamily="var(--font-mono)">
                Dash: (μ/√2)·f_n QP box
              </text>
              <text
                x={Math.min(W - 115, Math.max(12, fx + 10))}
                y={Math.max(55, fy - 6)}
                fontSize={10.5}
                fontWeight={700}
                fill={calc.slips ? 'var(--danger)' : 'var(--teal)'}
                fontFamily="var(--font-mono)"
              >
                ({ft} N, {fn} N)
              </text>
            </svg>
          </div>

          <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', minWidth: 0 }}>
            <div className="panel-box-title" style={{ textTransform: 'none' }}>
              Contact &amp; QDD Impedance Sliders
            </div>

            <label style={{ fontSize: '0.76rem', display: 'flex', flexDirection: 'column', gap: '0.12rem' }}>
              <span style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Friction coefficient μ</span>
                <strong className="mono">{mu.toFixed(2)}</strong>
              </span>
              <input type="range" min={0.1} max={1.2} step={0.05} value={mu} onChange={(e) => setMu(Number(e.target.value))} />
            </label>

            <label style={{ fontSize: '0.76rem', display: 'flex', flexDirection: 'column', gap: '0.12rem' }}>
              <span style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Normal force f_n</span>
                <strong className="mono">{fn} N</strong>
              </span>
              <input type="range" min={20} max={170} step={5} value={fn} onChange={(e) => setFn(Number(e.target.value))} />
            </label>

            <label style={{ fontSize: '0.76rem', display: 'flex', flexDirection: 'column', gap: '0.12rem' }}>
              <span style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Tangential shear force f_t</span>
                <strong className="mono">{ft} N</strong>
              </span>
              <input type="range" min={-130} max={130} step={2} value={ft} onChange={(e) => setFt(Number(e.target.value))} />
            </label>

            <label style={{ fontSize: '0.76rem', display: 'flex', flexDirection: 'column', gap: '0.12rem' }}>
              <span style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Impedance K_p / K_d &amp; error Δq</span>
                <strong className="mono">{kp} / {kd}, {posErr.toFixed(2)} rad</strong>
              </span>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.35rem' }}>
                <input type="range" min={50} max={500} step={10} value={kp} onChange={(e) => setKp(Number(e.target.value))} />
                <input type="range" min={5} max={60} step={1} value={kd} onChange={(e) => setKd(Number(e.target.value))} />
                <input type="range" min={0} max={0.2} step={0.01} value={posErr} onChange={(e) => setPosErr(Number(e.target.value))} />
              </div>
            </label>

            <label style={{ fontSize: '0.76rem', display: 'flex', flexDirection: 'column', gap: '0.12rem' }}>
              <span style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Robot mass &amp; ramp slope (gravity ref)</span>
                <strong className="mono">{mass} kg, {slopeDeg}°</strong>
              </span>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.35rem' }}>
                <input type="range" min={5} max={30} step={1} value={mass} onChange={(e) => setMass(Number(e.target.value))} />
                <input type="range" min={0} max={45} step={1} value={slopeDeg} onChange={(e) => setSlopeDeg(Number(e.target.value))} />
              </div>
            </label>

            <div className="kv-list" style={{ fontSize: '0.75rem', borderTop: '1px solid var(--border)', paddingTop: '0.4rem' }}>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>Cone Limit μ·f_n</span>
                <span className="mono">{calc.limit.toFixed(1)} N</span>
              </div>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>Slip Margin (μ·f_n − |f_t|)</span>
                <strong className="mono" style={{ color: calc.slips ? 'var(--danger)' : 'var(--ok)' }}>
                  {calc.margin.toFixed(1)} N
                </strong>
              </div>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>Gravity (f_n, f_t) on {slopeDeg}° slope</span>
                <span className="mono">({calc.gravN.toFixed(1)}, {calc.gravT.toFixed(1)}) N</span>
              </div>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>Impedance τ = K_pΔq + K_dΔq̇</span>
                <strong className="mono" style={{ color: calc.tauImpedance > calc.motorLimit ? 'var(--warn)' : 'var(--text)' }}>
                  {calc.tauImpedance.toFixed(1)} Nm {calc.tauImpedance > calc.motorLimit ? '(SAT)' : ''}
                </strong>
              </div>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>Inner QP Pyramid (μ/√2)</span>
                <span className="mono" style={{ color: calc.pyramidOk ? 'var(--ok)' : 'var(--warn)' }}>
                  {calc.pyramidOk ? 'FEASIBLE' : 'CONSERVATIVE REJECT'}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className={`lab-banner ${calc.slips ? 'lab-banner--danger' : calc.pyramidOk ? 'lab-banner--ok' : 'lab-banner--warn'}`}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.45rem' }}>
            {calc.slips ? (
              <ShieldAlert size={16} style={{ flexShrink: 0, marginTop: 2, color: 'var(--danger)' }} />
            ) : (
              <CheckCircle2 size={16} style={{ flexShrink: 0, marginTop: 2, color: 'var(--ok)' }} />
            )}
            <span>
              <strong>
                {calc.slips
                  ? `Slip! Required μ = ${calc.requiredMu.toFixed(2)} > ${mu.toFixed(2)}.`
                  : calc.pyramidOk
                  ? 'No-slip grip inside both SOC cone and linearized QP pyramid.'
                  : 'Physically sticks, but rejected by conservative inscribed pyramid.'}
              </strong>{' '}
              MPC solvers linearize the circular Coulomb cone into 4 linear faces (dashed) so they can use fast QPs
              instead of Second-Order Cone Programs (SOCP). With QDD (6:1 gear), reflected inertia scales as{' '}
              <code>N² = {calc.effectiveInertiaRatio}×</code>, far lower than 100:1 harmonic drives (<code>10,000×</code>).
            </span>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
