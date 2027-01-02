import { useMemo, useState } from 'react';
import { Activity, Play, RotateCcw, Shuffle } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'latch' | 'lfsr';

function buildWavePath(samples: Array<{ t: number; v: number }>, xOf: (t: number) => number, yBase: number, amp: number): string {
  let d = '';
  for (let i = 0; i < samples.length; i++) {
    const x = xOf(samples[i].t);
    const y = yBase - samples[i].v * amp;
    if (i === 0) d += `M ${x.toFixed(1)} ${y.toFixed(1)}`;
    else {
      const prevY = yBase - samples[i - 1].v * amp;
      if (prevY !== y) d += ` L ${x.toFixed(1)} ${prevY.toFixed(1)}`;
      d += ` L ${x.toFixed(1)} ${y.toFixed(1)}`;
    }
  }
  return d;
}

const LFSR_PRESETS = [
  {
    id: '4max',
    label: '4-bit Maximal (x⁴+x³+1)',
    width: 4,
    taps: [3, 2], // 0-indexed MSB=3: Q3 ^ Q2 (standard x^4+x^3+1 Fibonacci)
    expected: 15,
    seed: 0b0001,
  },
  {
    id: '4bad',
    label: '4-bit Short Cycle (x⁴+x²+1)',
    width: 4,
    taps: [3, 1], // reducible polynomial -> short period!
    expected: 6,
    seed: 0b0001,
  },
  {
    id: '8max',
    label: '8-bit Maximal (x⁸+x⁶+x⁵+x⁴+1)',
    width: 8,
    taps: [7, 5, 4, 3],
    expected: 255,
    seed: 0b00000001,
  },
];

function stepLfsr(state: number, width: number, taps: number[]): { next: number; fb: number } {
  let fb = 0;
  for (const t of taps) {
    fb ^= (state >> t) & 1;
  }
  const mask = (1 << width) - 1;
  const next = ((state << 1) | fb) & mask;
  return { next, fb };
}

export function LatchVsEdgeFlipFlopLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('latch');

  // Latch vs D-FF simulator state
  const [midGlitch, setMidGlitch] = useState(true);
  const [feedbackRace, setFeedbackRace] = useState(false);
  const [edgeOffset, setEdgeOffset] = useState(-45); // ps relative to CLK rising edge (setup=-20, hold=+15)
  const tSetup = 20;
  const tHold = 15;

  // LFSR state
  const [presetIdx, setPresetIdx] = useState(0);
  const preset = LFSR_PRESETS[presetIdx];
  const [lfsrState, setLfsrState] = useState<number>(preset.seed);
  const [history, setHistory] = useState<number[]>([preset.seed]);

  const sim = useMemo(() => {
    const tMax = 400;
    const step = 4;
    const clkEdge1 = 80;
    const clkFall1 = 220;
    const clkEdge2 = 340;
    const dChangeTime = clkEdge1 + edgeOffset;

    const clkSamples: Array<{ t: number; v: number }> = [];
    const dSamples: Array<{ t: number; v: number }> = [];
    const qLatchSamples: Array<{ t: number; v: number }> = [];
    const qFfSamples: Array<{ t: number; v: number }> = [];

    let qLatch = 0;
    let qFf = 0;
    let prevClk = 0;
    let raceOscCount = 0;

    for (let t = 0; t <= tMax; t += step) {
      const clk = (t >= clkEdge1 && t < clkFall1) || t >= clkEdge2 ? 1 : 0;
      let d = t >= Math.max(0, dChangeTime) ? 1 : 0;
      if (midGlitch && !feedbackRace && t >= 132 && t < 176) {
        d = 0; // spurious mid-cycle glitch while CLK=1
      }
      if (feedbackRace && clk === 1) {
        // Simulating Q -> ~D inverter feedback oscillation while transparent!
        d = qLatch ^ 1;
        qLatch = d;
        raceOscCount++;
      } else if (feedbackRace && clk === 0) {
        d = qLatch ^ 1;
      } else if (clk === 1) {
        qLatch = d; // transparent!
      }

      // Edge-triggered D-FF samples ONLY on rising edge clk: 0 -> 1
      if (prevClk === 0 && clk === 1) {
        if (feedbackRace) {
          qFf = qFf ^ 1; // clean divide-by-2 toggle!
        } else {
          // Setup/Hold check uses D just before edge
          qFf = d;
        }
      }
      prevClk = clk;

      clkSamples.push({ t, v: clk });
      dSamples.push({ t, v: d });
      qLatchSamples.push({ t, v: qLatch });
      qFfSamples.push({ t, v: qFf });
    }

    const setupViolation = !feedbackRace && edgeOffset > -tSetup && edgeOffset <= 0;
    const holdViolation = !feedbackRace && edgeOffset > 0 && edgeOffset < tHold;
    const timingViolation = setupViolation || holdViolation;

    return {
      tMax,
      clkEdge1,
      clkFall1,
      clkEdge2,
      clkSamples,
      dSamples,
      qLatchSamples,
      qFfSamples,
      raceOscCount,
      setupViolation,
      holdViolation,
      timingViolation,
    };
  }, [midGlitch, feedbackRace, edgeOffset]);

  const lfsrInfo = useMemo(() => {
    const mask = (1 << preset.width) - 1;
    const nextRes = stepLfsr(lfsrState, preset.width, preset.taps);
    const seen = new Set<number>();
    let cur = preset.seed;
    let period = 0;
    while (!seen.has(cur) && period < 300) {
      seen.add(cur);
      cur = stepLfsr(cur, preset.width, preset.taps).next;
      period++;
    }
    return {
      nextBit: nextRes.fb,
      nextState: nextRes.next,
      period,
      isMaximal: period === (1 << preset.width) - 1,
      isLocked: (lfsrState & mask) === 0,
    };
  }, [preset, lfsrState]);

  const selectPreset = (idx: number) => {
    setPresetIdx(idx);
    const p = LFSR_PRESETS[idx];
    setLfsrState(p.seed);
    setHistory([p.seed]);
  };

  const advanceLfsr = (steps = 1) => {
    let cur = lfsrState;
    const added: number[] = [];
    for (let i = 0; i < steps; i++) {
      cur = stepLfsr(cur, preset.width, preset.taps).next;
      added.push(cur);
    }
    setLfsrState(cur);
    setHistory((h) => [...h, ...added].slice(-20));
  };

  const svgW = 620;
  const svgH = 225;
  const padL = 104;
  const padR = 20;
  const plotW = svgW - padL - padR;
  const xOf = (t: number) => padL + (t / sim.tMax) * plotW;
  const transitionStyle = reducedMotion ? 'none' : 'all 0.16s ease';

  return (
    <CustomLab
      title="Transparent Latch vs. Edge-Triggered D-FF & LFSR Explorer"
      badge="Sequential Lab"
      actions={
        <>
          <button type="button" className={`step-btn ${tab === 'latch' ? 'active' : ''}`} onClick={() => setTab('latch')}>
            <Activity size={13} /> Latch vs. Edge D-FF
          </button>
          <button type="button" className={`step-btn ${tab === 'lfsr' ? 'active' : ''}`} onClick={() => setTab('lfsr')}>
            <Shuffle size={13} /> LFSR Feedback Lab
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setMidGlitch(true);
              setFeedbackRace(false);
              setEdgeOffset(-45);
              selectPreset(0);
            }}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      {tab === 'latch' ? (
        <>
          <div
            className={`lab-banner ${
              feedbackRace || sim.timingViolation
                ? 'lab-banner--danger'
                : midGlitch
                ? 'lab-banner--warn'
                : 'lab-banner--ok'
            }`}
            style={{ fontSize: '0.84rem' }}
          >
            <span>
              {feedbackRace ? (
                <>
                  <strong>TRANSPARENCY RACE!</strong> With <code>D = ~Q</code>, the D-latch oscillates uncontrollably
                  throughout <code>CLK=1</code>! The Edge D-FF cleanly toggles <strong>once per rising edge</strong>.
                </>
              ) : sim.timingViolation ? (
                <>
                  <strong>
                    {sim.setupViolation ? 'SETUP VIOLATION!' : 'HOLD VIOLATION!'}
                  </strong>{' '}
                  <code>D</code> switched at <span className="mono">{edgeOffset >= 0 ? `+${edgeOffset}` : edgeOffset} ps</span>{' '}
                  inside the forbidden aperture <code>[−{tSetup}, +{tHold}] ps</code> → risk of{' '}
                  <strong>metastability!</strong>
                </>
              ) : midGlitch ? (
                <>
                  <strong>Mid-Cycle Glitch Exposed:</strong> The transparent D-latch leaks the dip during{' '}
                  <code>CLK=1</code> straight to <code>Q_latch</code>, while <code>Q_ff</code> stays rock-steady!
                </>
              ) : (
                <>
                  <strong>Clean Capture:</strong> Both setup and hold margins satisfied around <code>CLK ↑</code>.
                </>
              )}
            </span>
          </div>

          <div className="panel-box" style={{ minWidth: 0 }}>
            <div className="panel-box-title">Timing Comparison: CLK, Data D, Level-Sensitive D-Latch vs. Rising-Edge D-FF</div>
            <svg
              viewBox={`0 0 ${svgW} ${svgH}`}
              style={{ width: '100%', height: 'auto', display: 'block' }}
              role="img"
              aria-label="Waveform comparing transparent D-latch against rising-edge-triggered D flip-flop"
            >
              {/* Setup/Hold forbidden aperture around first rising edge */}
              <rect
                x={xOf(sim.clkEdge1 - tSetup)}
                y={12}
                width={xOf(sim.clkEdge1 + tHold) - xOf(sim.clkEdge1 - tSetup)}
                height={svgH - 34}
                fill={sim.timingViolation ? 'var(--danger-soft)' : 'var(--warn-soft)'}
                opacity="0.7"
              />
              {/* CLK high window shading */}
              <rect
                x={xOf(sim.clkEdge1)}
                y={12}
                width={xOf(sim.clkFall1) - xOf(sim.clkEdge1)}
                height={svgH - 34}
                fill="var(--accent-soft)"
                opacity="0.28"
              />
              <line x1={xOf(sim.clkEdge1)} y1={12} x2={xOf(sim.clkEdge1)} y2={svgH - 22} stroke="var(--accent)" strokeWidth="1.2" strokeDasharray="4 3" />
              <line x1={xOf(sim.clkEdge2)} y1={12} x2={xOf(sim.clkEdge2)} y2={svgH - 22} stroke="var(--accent)" strokeWidth="1.2" strokeDasharray="4 3" />
              <text x={xOf(sim.clkEdge1)} y={svgH - 7} textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">CLK↑ (80ps)</text>
              <text x={xOf(sim.clkFall1)} y={svgH - 7} textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">CLK↓</text>
              <text x={xOf(sim.clkEdge2)} y={svgH - 7} textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">CLK↑ (340ps)</text>

              {[
                { lbl: 'CLK', data: sim.clkSamples, color: 'var(--accent)', y: 48 },
                { lbl: 'D (Input)', data: sim.dSamples, color: 'var(--text)', y: 95 },
                { lbl: 'Q_latch', data: sim.qLatchSamples, color: feedbackRace || midGlitch ? 'var(--danger)' : 'var(--warn)', y: 142 },
                { lbl: 'Q_edge_FF', data: sim.qFfSamples, color: 'var(--ok)', y: 189 },
              ].map((row) => (
                <g key={row.lbl}>
                  <text x={padL - 10} y={row.y - 9} textAnchor="end" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill={row.color}>
                    {row.lbl}
                  </text>
                  <line x1={padL} y1={row.y} x2={svgW - padR} y2={row.y} stroke="var(--border)" strokeWidth="0.6" />
                  <path
                    d={buildWavePath(row.data, xOf, row.y, 26)}
                    fill="none"
                    stroke={row.color}
                    strokeWidth={row.lbl === 'Q_edge_FF' ? 2.6 : 2.1}
                    style={{ transition: transitionStyle }}
                  />
                </g>
              ))}
            </svg>
          </div>

          <div className="lab-grid-3">
            <button type="button" className={`step-btn ${midGlitch && !feedbackRace ? 'active' : ''}`} onClick={() => { setFeedbackRace(false); setMidGlitch((v) => !v); }}>
              {midGlitch ? '✓ Mid-Cycle Glitch ON' : 'Inject Mid-Cycle Glitch'}
            </button>
            <button type="button" className={`step-btn ${feedbackRace ? 'danger-active' : ''}`} onClick={() => setFeedbackRace((v) => !v)}>
              {feedbackRace ? 'Stop Feedback Race (D=~Q)' : 'Enable Feedback Race (D=~Q)'}
            </button>
            <label className="slider-control">
              <div className="kv-row">
                <span>D edge vs. CLK↑</span>
                <span className="mono">{edgeOffset >= 0 ? `+${edgeOffset}` : edgeOffset} ps</span>
              </div>
              <input type="range" min="-60" max="35" step="5" value={edgeOffset} onChange={(e) => setEdgeOffset(Number(e.target.value))} />
            </label>
          </div>
        </>
      ) : (
        <div className="lab-grid-2">
          <div className="panel-box" style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            <div className="panel-box-title">Fibonacci LFSR Shift Register &amp; XOR Feedback</div>
            <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
              {LFSR_PRESETS.map((p, idx) => (
                <button key={p.id} type="button" className={`step-btn ${presetIdx === idx ? 'active' : ''}`} onClick={() => selectPreset(idx)}>
                  {p.label}
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '0.35rem', justifyContent: 'center', flexWrap: 'wrap', padding: '0.5rem 0' }}>
              {Array.from({ length: preset.width }).map((_, i) => {
                const bitIdx = preset.width - 1 - i;
                const val = (lfsrState >> bitIdx) & 1;
                const isTap = preset.taps.includes(bitIdx);
                return (
                  <div
                    key={bitIdx}
                    style={{
                      width: preset.width === 8 ? 38 : 54,
                      padding: '0.45rem 0.2rem',
                      borderRadius: 7,
                      border: `2px solid ${isTap ? 'var(--purple)' : 'var(--border-strong)'}`,
                      background: val ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                      textAlign: 'center',
                      fontFamily: 'var(--font-mono)',
                      transition: transitionStyle,
                    }}
                  >
                    <div style={{ fontSize: '0.62rem', color: isTap ? 'var(--purple)' : 'var(--text-faint)' }}>
                      Q{bitIdx}{isTap ? '⊕' : ''}
                    </div>
                    <div style={{ fontSize: '1.15rem', fontWeight: 800, color: val ? 'var(--accent)' : 'var(--text-faint)' }}>
                      {val}
                    </div>
                  </div>
                );
              })}
            </div>

            <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              <button type="button" className="step-btn primary" onClick={() => advanceLfsr(1)}>
                <Play size={13} /> Step 1 CLK
              </button>
              <button type="button" className="step-btn" onClick={() => advanceLfsr(5)}>
                Step +5
              </button>
              <button
                type="button"
                className="step-btn danger-active"
                onClick={() => {
                  setLfsrState(0);
                  setHistory([0]);
                }}
              >
                Load All-0s Lockup!
              </button>
              <button type="button" className="step-btn" onClick={() => { setLfsrState(preset.seed); setHistory([preset.seed]); }}>
                Reset Seed
              </button>
            </div>

            <div
              className={`lab-banner ${
                lfsrInfo.isLocked ? 'lab-banner--danger' : lfsrInfo.isMaximal ? 'lab-banner--ok' : 'lab-banner--warn'
              }`}
              style={{ fontSize: '0.8rem' }}
            >
              {lfsrInfo.isLocked ? (
                <span><strong>ALL-ZERO LOCKUP!</strong> XOR of all zeros is forever 0 — the LFSR is permanently stuck!</span>
              ) : (
                <span>
                  Next feedback bit = <strong className="mono">{lfsrInfo.nextBit}</strong> · Period ={' '}
                  <strong className="mono">{lfsrInfo.period}</strong> / {(1 << preset.width) - 1} non-zero states (
                  {lfsrInfo.isMaximal ? 'MAXIMAL-LENGTH PRBS!' : 'Sub-maximal / reducible taps'})
                </span>
              )}
            </div>
          </div>

          <div className="panel-box" style={{ minWidth: 0 }}>
            <div className="panel-box-title">Recent Sequence History (last {history.length} states)</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
              {history.map((s, idx) => (
                <span
                  key={`${idx}-${s}`}
                  className="mono"
                  style={{
                    padding: '0.28rem 0.5rem',
                    borderRadius: 5,
                    fontSize: '0.78rem',
                    fontWeight: idx === history.length - 1 ? 800 : 500,
                    background: idx === history.length - 1 ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                    border: `1px solid ${idx === history.length - 1 ? 'var(--accent)' : 'var(--border)'}`,
                    color: s === 0 ? 'var(--danger)' : idx === history.length - 1 ? 'var(--accent)' : 'var(--text-secondary)',
                  }}
                >
                  {s.toString(2).padStart(preset.width, '0')} ({s})
                </span>
              ))}
            </div>
            <p style={{ marginTop: '0.75rem', fontSize: '0.79rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
              Compare <strong>4-bit Maximal (x⁴+x³+1)</strong> (visits all <strong>15</strong> non-zero states!) against{' '}
              <strong>4-bit Short Cycle (x⁴+x²+1)</strong> (loops after only 6 states!). Choosing a{' '}
              <strong>primitive polynomial</strong> over GF(2) guarantees full <MathFormulaHint /> period.
            </p>
          </div>
        </div>
      )}
    </CustomLab>
  );
}

function MathFormulaHint() {
  return <span className="mono">2^N − 1</span>;
}
