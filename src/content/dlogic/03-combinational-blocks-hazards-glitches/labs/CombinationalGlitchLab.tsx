import { useMemo, useState } from 'react';
import { Activity, RotateCcw, ShieldCheck, Zap } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type HazardMode = 'static1' | 'static0' | 'dynamic';

interface WaveSample {
  t: number;
  vals: Record<string, number>;
}

/** Evaluates a step-based digital timing waveform over 0..T_MAX ps. */
function simulateTiming(
  mode: HazardMode,
  tInv: number,
  tAnd1: number,
  tAnd2: number,
  tAnd3: number,
  tOr: number,
  useConsensus: boolean,
  edgeTime = 120
) {
  const tMax = 680;
  const step = 4;

  // Input A transition
  const aAt = (t: number): number => {
    if (mode === 'static1') return t < edgeTime ? 1 : 0; // A: 1 -> 0 with B=1, C=1
    if (mode === 'static0') return t < edgeTime ? 0 : 1; // A: 0 -> 1 with B=0, C=0
    return t < edgeTime ? 1 : 0; // Dynamic: F = (A + A_del1) & A_del2 style 1->0->1->0
  };

  const samples: WaveSample[] = [];
  let glitchSamples = 0;
  let glitchStart = -1;
  let glitchEnd = -1;
  let edges = 0;
  let prevF = -1;

  for (let t = 0; t <= tMax; t += step) {
    if (mode === 'static1') {
      // F = A*B + A'*C (+ B*C) with B=1, C=1
      const A = aAt(t);
      const An = aAt(t - tInv) ^ 1; // inverted delayed A
      const T1 = aAt(t - tAnd1) & 1; // A*B
      const T2 = (aAt(t - tInv - tAnd2) ^ 1) & 1; // A'*C
      const T3 = useConsensus ? 1 : 0; // B*C stays 1 steadily!
      const t1AtOr = aAt(t - tOr - tAnd1) & 1;
      const t2AtOr = (aAt(t - tOr - tInv - tAnd2) ^ 1) & 1;
      const t3AtOr = useConsensus ? (t - tOr - tAnd3 >= -999 ? 1 : 0) : 0;
      const F = t1AtOr | t2AtOr | t3AtOr;

      if (F === 0) {
        glitchSamples++;
        if (glitchStart === -1) glitchStart = t;
        glitchEnd = t + step;
      }
      if (prevF !== -1 && F !== prevF) edges++;
      prevF = F;
      samples.push({ t, vals: { A, "A'": An, 'A·B': T1, "A'·C": T2, 'B·C': T3, F } });
    } else if (mode === 'static0') {
      // Dual POS: F = (A + B)(A' + C)(+ B + C) with B=0, C=0, A: 0 -> 1
      const A = aAt(t);
      const An = aAt(t - tInv) ^ 1;
      const S1 = aAt(t - tAnd1) | 0; // A+B
      const S2 = (aAt(t - tInv - tAnd2) ^ 1) | 0; // A'+C
      const S3 = useConsensus ? 0 : 1; // (B+C)=0 holds output 0!
      const s1At = aAt(t - tOr - tAnd1) | 0;
      const s2At = (aAt(t - tOr - tInv - tAnd2) ^ 1) | 0;
      const s3At = useConsensus ? 0 : 1;
      const F = s1At & s2At & s3At;

      if (F === 1) {
        glitchSamples++;
        if (glitchStart === -1) glitchStart = t;
        glitchEnd = t + step;
      }
      if (prevF !== -1 && F !== prevF) edges++;
      prevF = F;
      samples.push({ t, vals: { A, "A'": An, 'A+B': S1, "A'+C": S2, 'B+C': S3, F } });
    } else {
      // Dynamic hazard: unbalanced reconvergent fanout on A: 1 -> 0
      // Path 1 (fast): A (delay tAnd1)
      // Path 2 (mid): A' (delay tInv)
      // Path 3 (slow): A (delay tAnd1 + tAnd2 + tAnd3)
      // F = (P1 | P2) & P3  — intended steady transition 1 -> 0, glitches 1 -> 0 -> 1 -> 0!
      const A = aAt(t);
      const fastA = aAt(t - tAnd1);
      const midAn = aAt(t - tInv - tAnd2) ^ 1;
      const slowA = aAt(t - tAnd1 - tAnd2 - tAnd3 - 80);
      const pre = fastA | midAn;
      const F = pre & slowA;
      // Compute intended F = A delayed (if paths balanced)
      const ideal = aAt(t - tOr - tAnd1 - tAnd2);
      if (prevF !== -1 && F !== prevF) edges++;
      if (t > edgeTime && edges > 1 && F !== ideal && glitchStart === -1) {
        glitchStart = t;
      }
      if (edges > 1 && F !== prevF) glitchEnd = t;
      prevF = F;
      samples.push({ t, vals: { A, 'Fast A': fastA, "Mid A'": midAn, 'Slow A': slowA, 'P1+P2': pre, F } });
    }
  }

  const glitchWidth = glitchSamples * step;
  const hasHazard = mode === 'dynamic' ? edges >= 3 : glitchWidth > 0;
  return {
    samples,
    tMax,
    hasHazard,
    glitchWidth: mode === 'dynamic' ? Math.max(0, glitchEnd - glitchStart) : glitchWidth,
    edges,
    glitchStart,
    glitchEnd,
  };
}

function buildWavePath(samples: WaveSample[], key: string, xOf: (t: number) => number, yBase: number, amp: number): string {
  let d = '';
  for (let i = 0; i < samples.length; i++) {
    const x = xOf(samples[i].t);
    const y = yBase - samples[i].vals[key] * amp;
    if (i === 0) {
      d += `M ${x.toFixed(1)} ${y.toFixed(1)}`;
    } else {
      const prevY = yBase - samples[i - 1].vals[key] * amp;
      if (prevY !== y) d += ` L ${x.toFixed(1)} ${prevY.toFixed(1)}`;
      d += ` L ${x.toFixed(1)} ${y.toFixed(1)}`;
    }
  }
  return d;
}

export function CombinationalGlitchLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<HazardMode>('static1');
  const [tInv, setTInv] = useState(90);
  const [tAnd1, setTAnd1] = useState(60);
  const [tAnd2, setTAnd2] = useState(60);
  const [tAnd3, setTAnd3] = useState(70);
  const [tOr, setTOr] = useState(40);
  const [useConsensus, setUseConsensus] = useState(false);

  const sim = useMemo(
    () => simulateTiming(mode, tInv, tAnd1, tAnd2, tAnd3, tOr, useConsensus),
    [mode, tInv, tAnd1, tAnd2, tAnd3, tOr, useConsensus]
  );

  const rows =
    mode === 'static1'
      ? [
          { key: 'A', label: 'A (1→0)', color: 'var(--text)' },
          { key: "A'", label: "A' (inv)", color: 'var(--purple)' },
          { key: 'A·B', label: 'A·B', color: 'var(--accent)' },
          { key: "A'·C", label: "A'·C", color: 'var(--teal)' },
          { key: 'B·C', label: 'B·C (cons.)', color: 'var(--ok)' },
          { key: 'F', label: 'Out F', color: sim.hasHazard ? 'var(--danger)' : 'var(--ok)' },
        ]
      : mode === 'static0'
      ? [
          { key: 'A', label: 'A (0→1)', color: 'var(--text)' },
          { key: "A'", label: "A' (inv)", color: 'var(--purple)' },
          { key: 'A+B', label: 'A+B', color: 'var(--accent)' },
          { key: "A'+C", label: "A'+C", color: 'var(--teal)' },
          { key: 'B+C', label: 'B+C (cons.)', color: 'var(--ok)' },
          { key: 'F', label: 'Out F', color: sim.hasHazard ? 'var(--danger)' : 'var(--ok)' },
        ]
      : [
          { key: 'A', label: 'A (1→0)', color: 'var(--text)' },
          { key: 'Fast A', label: 'Fast A', color: 'var(--accent)' },
          { key: "Mid A'", label: "Mid A'", color: 'var(--purple)' },
          { key: 'Slow A', label: 'Slow A', color: 'var(--warn)' },
          { key: 'P1+P2', label: 'P1+P2', color: 'var(--teal)' },
          { key: 'F', label: 'Out F', color: sim.hasHazard ? 'var(--danger)' : 'var(--ok)' },
        ];

  const svgW = 640;
  const svgH = 290;
  const padL = 96;
  const padR = 20;
  const plotW = svgW - padL - padR;
  const xOf = (t: number) => padL + (t / sim.tMax) * plotW;

  const transitionStyle = reducedMotion ? 'none' : 'all 0.16s ease';

  return (
    <CustomLab
      title="Combinational Hazard & Consensus-Term Timing Simulator"
      badge="Waveform Lab"
      actions={
        <>
          <button
            type="button"
            className={`step-btn ${mode === 'static1' ? 'active' : ''}`}
            onClick={() => {
              setMode('static1');
              setTInv(90);
              setTAnd1(60);
              setTAnd2(60);
            }}
          >
            Static-1 Hazard
          </button>
          <button
            type="button"
            className={`step-btn ${mode === 'static0' ? 'active' : ''}`}
            onClick={() => {
              setMode('static0');
              setTInv(90);
              setTAnd1(60);
              setTAnd2(60);
            }}
          >
            Static-0 Hazard
          </button>
          <button
            type="button"
            className={`step-btn ${mode === 'dynamic' ? 'active' : ''}`}
            onClick={() => {
              setMode('dynamic');
              setTInv(100);
              setTAnd1(40);
              setTAnd2(60);
              setTAnd3(80);
            }}
          >
            Dynamic Hazard
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setMode('static1');
              setTInv(90);
              setTAnd1(60);
              setTAnd2(60);
              setTAnd3(70);
              setTOr(40);
              setUseConsensus(false);
            }}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      <div
        className={`lab-banner ${sim.hasHazard ? 'lab-banner--danger' : 'lab-banner--ok'}`}
        style={{ fontSize: '0.85rem' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
          {sim.hasHazard ? (
            <Zap size={15} style={{ color: 'var(--danger)' }} />
          ) : (
            <ShieldCheck size={15} style={{ color: 'var(--ok)' }} />
          )}
          <span>
            {mode === 'static1' && (
              <>
                <strong>F = AB + A&apos;C{useConsensus ? ' + BC' : ''}</strong> (B=1, C=1, A: 1→0) ·{' '}
                {sim.hasHazard
                  ? `STATIC-1 GLITCH DETECTED! Output dips to 0 for ${sim.glitchWidth} ps!`
                  : 'Hazard-Free! Output stays solidly at 1.'}
              </>
            )}
            {mode === 'static0' && (
              <>
                <strong>F = (A+B)(A&apos;+C){useConsensus ? '(B+C)' : ''}</strong> (B=0, C=0, A: 0→1) ·{' '}
                {sim.hasHazard
                  ? `STATIC-0 GLITCH DETECTED! Output spikes to 1 for ${sim.glitchWidth} ps!`
                  : 'Hazard-Free! Output stays solidly at 0.'}
              </>
            )}
            {mode === 'dynamic' && (
              <>
                <strong>Reconvergent Fanout (1→0 expected)</strong> ·{' '}
                {sim.hasHazard
                  ? `DYNAMIC HAZARD! Output bounced ${sim.edges} times before settling!`
                  : 'Clean single transition (1 edge).'}
              </>
            )}
          </span>
        </div>
        {mode !== 'dynamic' && (
          <button
            type="button"
            className={`step-btn ${useConsensus ? 'active' : 'primary'}`}
            onClick={() => setUseConsensus((v) => !v)}
          >
            {useConsensus
              ? mode === 'static1'
                ? 'Remove Consensus (B·C)'
                : 'Remove Consensus (B+C)'
              : mode === 'static1'
              ? 'Add Consensus Term (B·C)'
              : 'Add Consensus Term (B+C)'}
          </button>
        )}
      </div>

      <div className="lab-grid-2">
        <div className="panel-box" style={{ minWidth: 0, gridColumn: '1 / -1' }}>
          <div className="panel-box-title">
            <Activity size={12} style={{ marginRight: 5, verticalAlign: 'middle' }} />
            Logic Analyzer Timing Diagram (0 – {sim.tMax} ps)
          </div>
          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            style={{ width: '100%', height: 'auto', display: 'block' }}
            role="img"
            aria-label="Digital logic timing waveform showing gate propagation delays and output glitch pulse"
          >
            {/* Time grid lines */}
            {[0, 120, 240, 360, 480, 600].map((t) => (
              <g key={t}>
                <line
                  x1={xOf(t)}
                  y1={14}
                  x2={xOf(t)}
                  y2={svgH - 24}
                  stroke={t === 120 ? 'var(--accent)' : 'var(--border)'}
                  strokeWidth={t === 120 ? 1.2 : 0.8}
                  strokeDasharray={t === 120 ? '4 3' : '2 4'}
                />
                <text x={xOf(t)} y={svgH - 8} textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {t} ps
                </text>
              </g>
            ))}

            {/* Highlight glitch region */}
            {sim.hasHazard && sim.glitchStart >= 0 && sim.glitchEnd > sim.glitchStart && (
              <rect
                x={xOf(sim.glitchStart)}
                y={14}
                width={Math.max(4, xOf(sim.glitchEnd) - xOf(sim.glitchStart))}
                height={svgH - 38}
                fill="var(--danger-soft)"
                opacity={0.75}
                style={{ transition: transitionStyle }}
              />
            )}

            {/* Wave rows */}
            {rows.map((row, idx) => {
              const yBase = 48 + idx * 41;
              const isOut = row.key === 'F';
              return (
                <g key={row.key}>
                  <text
                    x={padL - 10}
                    y={yBase - 8}
                    textAnchor="end"
                    fontSize={isOut ? 11.5 : 10.5}
                    fontWeight={isOut ? 800 : 600}
                    fontFamily="var(--font-mono)"
                    fill={row.color}
                  >
                    {row.label}
                  </text>
                  <line x1={padL} y1={yBase} x2={svgW - padR} y2={yBase} stroke="var(--border)" strokeWidth="0.6" />
                  <path
                    d={buildWavePath(sim.samples, row.key, xOf, yBase, 24)}
                    fill="none"
                    stroke={row.color}
                    strokeWidth={isOut ? 2.8 : 1.9}
                    strokeLinejoin="miter"
                    style={{ transition: transitionStyle }}
                  />
                </g>
              );
            })}
          </svg>
        </div>

        <div className="panel-box" style={{ minWidth: 0, gridColumn: '1 / -1' }}>
          <div className="panel-box-title">Gate Propagation Delays (ps)</div>
          <div className="lab-grid-4">
            <label className="slider-control">
              <div className="kv-row"><span>NOT (t_inv)</span><span className="mono">{tInv} ps</span></div>
              <input type="range" min="0" max="180" step="10" value={tInv} onChange={(e) => setTInv(Number(e.target.value))} />
            </label>
            <label className="slider-control">
              <div className="kv-row"><span>Gate 1 (t_g1)</span><span className="mono">{tAnd1} ps</span></div>
              <input type="range" min="10" max="160" step="10" value={tAnd1} onChange={(e) => setTAnd1(Number(e.target.value))} />
            </label>
            <label className="slider-control">
              <div className="kv-row"><span>Gate 2 (t_g2)</span><span className="mono">{tAnd2} ps</span></div>
              <input type="range" min="10" max="160" step="10" value={tAnd2} onChange={(e) => setTAnd2(Number(e.target.value))} />
            </label>
            <label className="slider-control">
              <div className="kv-row"><span>{mode === 'dynamic' ? 'Slow Path Extra' : 'Final OR/AND (t_out)'}</span><span className="mono">{mode === 'dynamic' ? tAnd3 : tOr} ps</span></div>
              <input
                type="range"
                min="10"
                max="160"
                step="10"
                value={mode === 'dynamic' ? tAnd3 : tOr}
                onChange={(e) => (mode === 'dynamic' ? setTAnd3(Number(e.target.value)) : setTOr(Number(e.target.value)))}
              />
            </label>
          </div>
          <div style={{ marginTop: '0.5rem', fontSize: '0.79rem', color: 'var(--text-muted)' }}>
            Tip: Set <strong>t_inv = 0 ps</strong> (impossible in real silicon!) to see the glitch vanish — then
            restore <code>t_inv = 90 ps</code> and click <strong>Add Consensus Term</strong> to prove why the redundant
            gate eliminates the hazard across <em>every</em> finite delay!
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
