import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Play,
  Pause,
  StepForward,
  RotateCcw,
  Zap,
  ShieldCheck,
  Cpu,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type EncodingMode = 'binary' | 'gray' | 'onehot';
type MealyState = 'S0' | 'S1' | 'S2';
type MooreState = 'M0' | 'M1' | 'M2' | 'M3';

interface CycleSample {
  cycle: number;
  xAtEdge: 0 | 1;
  xMid: 0 | 1;
  mealyState: MealyState;
  mealyOutAtEdge: 0 | 1;
  mealyOutMid: 0 | 1;
  mealyGlitch: boolean;
  mooreState: MooreState;
  mooreOut: 0 | 1;
}

const ENCODING_INFO: Record<
  EncodingMode,
  {
    label: string;
    ffs: number;
    maxHamming: number;
    codes: Record<MooreState, string>;
    summary: string;
  }
> = {
  binary: {
    label: 'Binary (Compact)',
    ffs: 2,
    maxHamming: 2,
    codes: { M0: '00', M1: '01', M2: '10', M3: '11' },
    summary: 'Minimum FFs (ceil(log2 N)), but M1→M2 flips 2 bits simultaneously.',
  },
  gray: {
    label: 'Gray (1-Bit Step)',
    ffs: 2,
    maxHamming: 1,
    codes: { M0: '00', M1: '01', M2: '11', M3: '10' },
    summary: 'Adjacent sequence transitions flip 1 bit, reducing dynamic switching glitch.',
  },
  onehot: {
    label: 'One-Hot (FPGA)',
    ffs: 4,
    maxHamming: 2,
    codes: { M0: '0001', M1: '0010', M2: '0100', M3: '1000' },
    summary: '1 FF per state; next-state logic uses tiny LUTs with lowest combinational depth.',
  },
};

function nextMealy(s: MealyState, x: 0 | 1): { next: MealyState; y: 0 | 1 } {
  if (s === 'S0') return x === 1 ? { next: 'S1', y: 0 } : { next: 'S0', y: 0 };
  if (s === 'S1') return x === 0 ? { next: 'S2', y: 0 } : { next: 'S1', y: 0 };
  // S2: saw "10"
  return x === 1 ? { next: 'S1', y: 1 } : { next: 'S0', y: 0 };
}

function nextMoore(s: MooreState, x: 0 | 1): MooreState {
  if (s === 'M0') return x === 1 ? 'M1' : 'M0';
  if (s === 'M1') return x === 0 ? 'M2' : 'M1';
  if (s === 'M2') return x === 1 ? 'M3' : 'M0';
  // M3: saw "101", output is 1; overlapping next bit 0 -> "10" (M2), 1 -> "1" (M1)
  return x === 0 ? 'M2' : 'M1';
}

function mooreOutput(s: MooreState): 0 | 1 {
  return s === 'M3' ? 1 : 0;
}

const PRESETS: { label: string; bits: string }[] = [
  { label: '101 Overlap', bits: '10101101' },
  { label: 'Double 101', bits: '11010100' },
  { label: 'False Start', bits: '11100101' },
];

export function MealyMooreFsmLab() {
  const { reducedMotion } = useSlidePlayback();
  const [seq, setSeq] = useState('10101101');
  const [cycle, setCycle] = useState(0);
  const [encoding, setEncoding] = useState<EncodingMode>('onehot');
  const [injectGlitch, setInjectGlitch] = useState(true);
  const [autoPlay, setAutoPlay] = useState(false);
  const timerRef = useRef<number | null>(null);

  const bits = useMemo<(0 | 1)[]>(() => {
    const cleaned = seq.replace(/[^01]/g, '').slice(0, 12);
    return (cleaned.length > 0 ? cleaned : '101').split('').map((c) => (c === '1' ? 1 : 0));
  }, [seq]);

  const history = useMemo<CycleSample[]>(() => {
    const rows: CycleSample[] = [];
    let ms: MealyState = 'S0';
    let os: MooreState = 'M0';
    for (let i = 0; i < bits.length; i++) {
      const x = bits[i];
      // Mid-cycle noise glitch injected on a cycle where Mealy is in S2 (sensitive to x!)
      const isGlitchCycle = injectGlitch && ms === 'S2' && x === 0;
      const xMid: 0 | 1 = isGlitchCycle ? 1 : x;
      const midOut = nextMealy(ms, xMid).y;
      const { next: mNext, y: mY } = nextMealy(ms, x);
      const oNext = nextMoore(os, x);
      rows.push({
        cycle: i + 1,
        xAtEdge: x,
        xMid,
        mealyState: ms,
        mealyOutAtEdge: mY,
        mealyOutMid: midOut,
        mealyGlitch: midOut !== mY,
        mooreState: os,
        mooreOut: mooreOutput(os),
      });
      ms = mNext;
      os = oNext;
    }
    return rows;
  }, [bits, injectGlitch]);

  const clampedCycle = Math.min(cycle, history.length);
  const active = clampedCycle > 0 ? history[clampedCycle - 1] : null;
  const enc = ENCODING_INFO[encoding];

  useEffect(() => {
    if (!autoPlay) {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
      timerRef.current = null;
      return;
    }
    timerRef.current = window.setInterval(() => {
      setCycle((prev) => {
        if (prev >= history.length) {
          setAutoPlay(false);
          return prev;
        }
        return prev + 1;
      });
    }, reducedMotion ? 900 : 700);
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
    };
  }, [autoPlay, history.length, reducedMotion]);

  const reset = () => {
    setAutoPlay(false);
    setCycle(0);
  };

  const stepForward = () => {
    setAutoPlay(false);
    setCycle((c) => (c >= history.length ? 0 : c + 1));
  };

  const currentMooreOut = clampedCycle === 0
    ? 0
    : mooreOutput(
        history
          .slice(0, clampedCycle)
          .reduce<MooreState>((acc, row) => nextMoore(acc, row.xAtEdge), 'M0')
      );

  const currentMealyState: MealyState = clampedCycle === 0
    ? 'S0'
    : history
        .slice(0, clampedCycle)
        .reduce<MealyState>((acc, row) => nextMealy(acc, row.xAtEdge).next, 'S0');

  const currentMooreState: MooreState = clampedCycle === 0
    ? 'M0'
    : history
        .slice(0, clampedCycle)
        .reduce<MooreState>((acc, row) => nextMoore(acc, row.xAtEdge), 'M0');

  const glitchCount = history.slice(0, clampedCycle).filter((h) => h.mealyGlitch).length;

  return (
    <CustomLab
      title="Mealy vs. Moore Overlapping 101 Detector"
      badge="Interactive FSM Lab"
      actions={
        <>
          <button
            type="button"
            className="step-btn primary"
            onClick={() => setAutoPlay((p) => !p)}
          >
            {autoPlay ? <Pause size={13} /> : <Play size={13} />}
            {autoPlay ? 'Pause' : 'Auto'}
          </button>
          <button type="button" className="step-btn" onClick={stepForward}>
            <StepForward size={13} /> Step
          </button>
          <button type="button" className="step-btn" onClick={reset}>
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      <div style={{ display: 'grid', gap: 14 }}>
        {/* Controls strip */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 10,
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '10px 12px',
            borderRadius: 8,
            background: 'var(--bg-subtle)',
            border: '1px solid var(--border)',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
            <label
              htmlFor="fsm-seq-input"
              style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-muted)' }}
            >
              Input x:
            </label>
            <input
              id="fsm-seq-input"
              type="text"
              value={seq}
              onChange={(e) => {
                setSeq(e.target.value.replace(/[^01]/g, '').slice(0, 12));
                setCycle(0);
                setAutoPlay(false);
              }}
              className="mono"
              style={{
                width: 132,
                padding: '4px 8px',
                fontSize: '0.82rem',
                borderRadius: 6,
                border: '1px solid var(--border-strong)',
                background: 'var(--bg-elevated)',
                color: 'var(--text)',
              }}
              placeholder="10101101"
            />
            {PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                className={`step-btn ${seq === p.bits ? 'active' : ''}`}
                style={{ fontSize: '0.72rem', padding: '4px 8px' }}
                onClick={() => {
                  setSeq(p.bits);
                  setCycle(0);
                  setAutoPlay(false);
                }}
              >
                {p.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            className={`step-btn ${injectGlitch ? 'active' : ''}`}
            style={{
              fontSize: '0.74rem',
              borderColor: injectGlitch ? 'var(--warn)' : undefined,
              color: injectGlitch ? 'var(--warn)' : undefined,
            }}
            onClick={() => setInjectGlitch((v) => !v)}
          >
            <Zap size={13} /> Mid-Cycle Glitch: {injectGlitch ? 'ON' : 'OFF'}
          </button>
        </div>

        {/* Side-by-side Machine Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            gap: 12,
          }}
        >
          {/* Mealy Panel */}
          <div
            style={{
              minWidth: 0,
              padding: 12,
              borderRadius: 10,
              border: `1.5px solid ${active?.mealyGlitch ? 'var(--warn)' : 'var(--accent-border)'}`,
              background: 'var(--bg-elevated)',
              transition: reducedMotion ? 'none' : 'border-color 0.2s ease',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <span style={{ fontWeight: 700, fontSize: '0.86rem', color: 'var(--accent)' }}>
                Mealy Machine (3 states)
              </span>
              <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                y = λ(s, x)
              </span>
            </div>
            <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
              {(['S0', 'S1', 'S2'] as MealyState[]).map((st) => {
                const isCur = currentMealyState === st;
                return (
                  <div
                    key={st}
                    style={{
                      flex: 1,
                      padding: '8px 6px',
                      borderRadius: 8,
                      textAlign: 'center',
                      border: `1.5px solid ${isCur ? 'var(--accent)' : 'var(--border)'}`,
                      background: isCur ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                      transition: reducedMotion ? 'none' : 'all 0.2s ease',
                    }}
                  >
                    <div className="mono" style={{ fontWeight: 700, fontSize: '0.82rem', color: isCur ? 'var(--accent)' : 'var(--text)' }}>
                      {st}
                    </div>
                    <div style={{ fontSize: '0.67rem', color: 'var(--text-muted)' }}>
                      {st === 'S0' ? 'idle' : st === 'S1' ? 'got 1' : 'got 10'}
                    </div>
                  </div>
                );
              })}
            </div>
            <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
              Asserts <span className="mono">y=1</span> immediately during the 3rd bit (<strong>0-cycle latency</strong>).{' '}
              {active?.mealyGlitch ? (
                <span style={{ color: 'var(--warn)', fontWeight: 600 }}>
                  Glitch! In S2, mid-cycle noise on x pulsed y=1 before the clock edge.
                </span>
              ) : (
                <span>Output responds directly to combinational input x.</span>
              )}
            </div>
          </div>

          {/* Moore Panel */}
          <div
            style={{
              minWidth: 0,
              padding: 12,
              borderRadius: 10,
              border: '1.5px solid var(--ok-border)',
              background: 'var(--bg-elevated)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <span style={{ fontWeight: 700, fontSize: '0.86rem', color: 'var(--ok)' }}>
                Moore Machine (4 states)
              </span>
              <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                y = λ(s)
              </span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 6, marginBottom: 8 }}>
              {(['M0', 'M1', 'M2', 'M3'] as MooreState[]).map((st) => {
                const isCur = currentMooreState === st;
                return (
                  <div
                    key={st}
                    style={{
                      minWidth: 0,
                      padding: '6px 4px',
                      borderRadius: 8,
                      textAlign: 'center',
                      border: `1.5px solid ${isCur ? 'var(--ok)' : 'var(--border)'}`,
                      background: isCur ? 'var(--ok-soft)' : 'var(--bg-subtle)',
                      transition: reducedMotion ? 'none' : 'all 0.2s ease',
                    }}
                  >
                    <div className="mono" style={{ fontWeight: 700, fontSize: '0.78rem', color: isCur ? 'var(--ok)' : 'var(--text)' }}>
                      {st}
                    </div>
                    <div className="mono" style={{ fontSize: '0.63rem', color: 'var(--text-muted)' }}>
                      {enc.codes[st]}
                    </div>
                    <div className="mono" style={{ fontSize: '0.63rem', color: st === 'M3' ? 'var(--ok)' : 'var(--text-faint)' }}>
                      y={mooreOutput(st)}
                    </div>
                  </div>
                );
              })}
            </div>
            <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
              <ShieldCheck size={12} style={{ verticalAlign: '-2px', color: 'var(--ok)', marginRight: 4 }} />
              Current registered <span className="mono">y={currentMooreOut}</span>. Output changes <strong>only on clock edges</strong> (1-cycle latency, immune to input x glitches).
            </div>
          </div>
        </div>

        {/* Timing Waveform Table */}
        <div
          style={{
            overflowX: 'auto',
            borderRadius: 8,
            border: '1px solid var(--border)',
            background: 'var(--bg-code)',
            padding: '10px 12px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
            <span style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
              Cycle-Accurate Trace (Cycle {clampedCycle} / {history.length})
            </span>
            <span className="mono" style={{ fontSize: '0.72rem', color: glitchCount > 0 ? 'var(--warn)' : 'var(--ok)' }}>
              Mealy glitches seen: {glitchCount}
            </span>
          </div>
          <svg
            viewBox={`0 0 ${Math.max(480, 120 + history.length * 60)} 132`}
            style={{ width: '100%', height: 'auto', display: 'block', minWidth: 420 }}
            role="img"
            aria-label="Comparison waveform of clock, input x, Mealy output with glitch pulse, and registered Moore output"
          >
            {/* Labels */}
            <text x="8" y="24" fontSize="10.5" fontWeight="700" fill="var(--text-muted)">Cycle</text>
            <text x="8" y="50" fontSize="10.5" fontWeight="700" fill="var(--text-secondary)">Input x</text>
            <text x="8" y="84" fontSize="10.5" fontWeight="700" fill="var(--accent)">Mealy y</text>
            <text x="8" y="118" fontSize="10.5" fontWeight="700" fill="var(--ok)">Moore y</text>

            {history.map((h, i) => {
              const x0 = 96 + i * 60;
              const visited = i < clampedCycle;
              const isCur = i === clampedCycle - 1;
              return (
                <g key={h.cycle} opacity={visited ? 1 : 0.28}>
                  {isCur && (
                    <rect
                      x={x0}
                      y={4}
                      width={56}
                      height={124}
                      rx={5}
                      fill="var(--accent-soft)"
                      stroke="var(--accent-border)"
                      strokeWidth="1"
                    />
                  )}
                  <text x={x0 + 28} y={24} textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    C{h.cycle}
                  </text>
                  {/* Input bit */}
                  <rect
                    x={x0 + 10}
                    y={34}
                    width={36}
                    height={20}
                    rx={4}
                    fill={h.xAtEdge === 1 ? 'var(--purple-soft)' : 'var(--bg-subtle)'}
                    stroke={h.mealyGlitch ? 'var(--warn)' : 'var(--border-strong)'}
                    strokeWidth={h.mealyGlitch ? '1.5' : '1'}
                  />
                  <text
                    x={x0 + 28}
                    y={48}
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={h.xAtEdge === 1 ? 'var(--purple)' : 'var(--text)'}
                  >
                    {h.xAtEdge}
                  </text>

                  {/* Mealy waveform segment */}
                  <path
                    d={
                      h.mealyGlitch
                        ? `M ${x0 + 2} 90 L ${x0 + 14} 90 L ${x0 + 14} 68 L ${x0 + 30} 68 L ${x0 + 30} 90 L ${x0 + 54} 90`
                        : h.mealyOutAtEdge === 1
                          ? `M ${x0 + 2} 90 L ${x0 + 2} 68 L ${x0 + 54} 68 L ${x0 + 54} 90`
                          : `M ${x0 + 2} 90 L ${x0 + 54} 90`
                    }
                    fill="none"
                    stroke={h.mealyGlitch ? 'var(--warn)' : 'var(--accent)'}
                    strokeWidth="2.4"
                  />
                  {h.mealyGlitch && (
                    <text x={x0 + 28} y={64} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--warn)">
                      GLITCH
                    </text>
                  )}

                  {/* Moore waveform (delayed 1 cycle: shows M3 entered at end of prev cycle) */}
                  {(() => {
                    const nextM = nextMoore(h.mooreState, h.xAtEdge);
                    const yShown = mooreOutput(nextM);
                    return (
                      <path
                        d={
                          yShown === 1
                            ? `M ${x0 + 10} 122 L ${x0 + 10} 102 L ${x0 + 54} 102 L ${x0 + 54} 122`
                            : `M ${x0 + 2} 122 L ${x0 + 54} 122`
                        }
                        fill="none"
                        stroke="var(--ok)"
                        strokeWidth="2.4"
                      />
                    );
                  })()}
                </g>
              );
            })}
          </svg>
        </div>

        {/* Encoding Selector */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 10,
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '8px 12px',
            borderRadius: 8,
            border: '1px solid var(--border)',
            background: 'var(--bg-subtle)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
            <Cpu size={14} style={{ color: 'var(--purple)' }} />
            <span style={{ fontSize: '0.76rem', fontWeight: 700 }}>Moore State Encoding:</span>
            {(['binary', 'gray', 'onehot'] as EncodingMode[]).map((mode) => (
              <button
                key={mode}
                type="button"
                className={`step-btn ${encoding === mode ? 'active' : ''}`}
                style={{ fontSize: '0.72rem', padding: '3px 8px' }}
                onClick={() => setEncoding(mode)}
              >
                {ENCODING_INFO[mode].label}
              </button>
            ))}
          </div>
          <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
            <strong className="mono">{enc.ffs} FFs</strong> · max Hamming dist <strong className="mono">{enc.maxHamming}</strong> · {enc.summary}
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
