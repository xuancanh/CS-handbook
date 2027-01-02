import { useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  GitBranch,
  RotateCcw,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabMode = 'sta' | 'fifo';

const FIFO_DEPTH = 4; // addr bits = 2, ptr bits = 3 (MSB wrap bit)
const PTR_MOD = FIFO_DEPTH * 2; // 8

function binToGray3(b: number): number {
  const v = b & 0x7;
  return v ^ (v >> 1);
}

function fmt3(v: number): string {
  return (v & 0x7).toString(2).padStart(3, '0');
}

function popcount(n: number): number {
  let c = 0;
  let x = n;
  while (x > 0) {
    c += x & 1;
    x >>= 1;
  }
  return c;
}

export function StaSlackGrayCdcFifoLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<LabMode>('sta');

  // STA sliders (in picoseconds)
  const [tClk, setTClk] = useState(1000);
  const [tClkToQ, setTClkToQ] = useState(120);
  const [tCombMax, setTCombMax] = useState(640);
  const [tCombMin, setTCombMin] = useState(90);
  const [tSetup, setTSetup] = useState(110);
  const [tHold, setTHold] = useState(140);
  const [tSkew, setTSkew] = useState(60); // positive = capture clock arrives later
  const [tJitter, setTJitter] = useState(40);

  const sta = useMemo(() => {
    const dataArrivalSetup = tClkToQ + tCombMax;
    const dataRequiredSetup = tClk + tSkew - tSetup - tJitter;
    const setupSlack = dataRequiredSetup - dataArrivalSetup;

    const dataArrivalHold = tClkToQ + tCombMin;
    const dataRequiredHold = tSkew + tHold + tJitter;
    const holdSlack = dataArrivalHold - dataRequiredHold;

    const minPeriod = Math.max(100, tClkToQ + tCombMax + tSetup + tJitter - tSkew);
    const fMaxGhz = 1000 / minPeriod;
    return {
      dataArrivalSetup,
      dataRequiredSetup,
      setupSlack,
      dataArrivalHold,
      dataRequiredHold,
      holdSlack,
      minPeriod,
      fMaxGhz,
    };
  }, [tClk, tClkToQ, tCombMax, tCombMin, tSetup, tHold, tSkew, tJitter]);

  // Gray-coded Async FIFO state
  const [wPtr, setWPtr] = useState(0); // 0..7
  const [rPtr, setRPtr] = useState(0); // 0..7
  const [wGraySync1, setWGraySync1] = useState(0);
  const [wGraySync2, setWGraySync2] = useState(0);
  const [rGraySync1, setRGraySync1] = useState(0);
  const [rGraySync2, setRGraySync2] = useState(0);
  const [prevWGray, setPrevWGray] = useState(0);
  const [lastBinHamming, setLastBinHamming] = useState(0);
  const [lastGrayHamming, setLastGrayHamming] = useState(0);
  const [skewInjected, setSkewInjected] = useState(false);

  const wGray = binToGray3(wPtr);
  const rGray = binToGray3(rPtr);
  // Full when top 2 bits inverted and lower bits equal
  const isFull =
    (wGray ^ 0x6) === rGraySync2; // flips bit[2] and bit[1] for 3-bit Gray
  const isEmpty = rGray === wGraySync2;
  const occupancy = (wPtr - rPtr + PTR_MOD) % PTR_MOD;

  const pushWrite = () => {
    if (isFull) return;
    const nextW = (wPtr + 1) % PTR_MOD;
    const nextG = binToGray3(nextW);
    setPrevWGray(wGray);
    setLastBinHamming(popcount(wPtr ^ nextW));
    setLastGrayHamming(popcount(wGray ^ nextG));
    setWPtr(nextW);
    setSkewInjected(false);
  };

  const popRead = () => {
    if (isEmpty) return;
    setRPtr((p) => (p + 1) % PTR_MOD);
  };

  const tickSyncReadClk = () => {
    // 2-FF sync of write Gray ptr into read domain
    setWGraySync2(wGraySync1);
    setWGraySync1(wGray);
  };

  const tickSyncWriteClk = () => {
    // 2-FF sync of read Gray ptr into write domain
    setRGraySync2(rGraySync1);
    setRGraySync1(rGray);
  };

  const simulateBinarySkew = () => {
    // Jump wPtr from 011 (3) -> 100 (4) to showcase 3-bit binary transition vs 1-bit Gray
    setWPtr(4);
    setPrevWGray(binToGray3(3));
    setLastBinHamming(popcount(3 ^ 4)); // 3 bits!
    setLastGrayHamming(popcount(binToGray3(3) ^ binToGray3(4))); // 1 bit!
    setSkewInjected(true);
  };

  const resetFifo = () => {
    setWPtr(0);
    setRPtr(0);
    setWGraySync1(0);
    setWGraySync2(0);
    setRGraySync1(0);
    setRGraySync2(0);
    setPrevWGray(0);
    setLastBinHamming(0);
    setLastGrayHamming(0);
    setSkewInjected(false);
  };

  const barScale = Math.max(tClk + 250, sta.dataArrivalSetup + 150, 1200);
  const toX = (ps: number) => 110 + Math.min(1, Math.max(0, ps / barScale)) * 550;

  return (
    <CustomLab
      title="STA Slack & Gray-Coded Async FIFO Explorer"
      badge="Timing & CDC Lab"
      actions={
        <div style={{ display: 'flex', gap: 6 }}>
          <button
            type="button"
            className={`step-btn ${mode === 'sta' ? 'active' : ''}`}
            onClick={() => setMode('sta')}
          >
            <Activity size={13} /> STA Slack
          </button>
          <button
            type="button"
            className={`step-btn ${mode === 'fifo' ? 'active' : ''}`}
            onClick={() => setMode('fifo')}
          >
            <GitBranch size={13} /> Gray Async FIFO
          </button>
        </div>
      }
    >
      {mode === 'sta' ? (
        <div style={{ display: 'grid', gap: 14 }}>
          {/* Readout Pills */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 10 }}>
            <div
              style={{
                minWidth: 0,
                padding: '10px 12px',
                borderRadius: 8,
                border: `1.5px solid ${sta.setupSlack >= 0 ? 'var(--ok-border)' : 'var(--danger-border)'}`,
                background: sta.setupSlack >= 0 ? 'var(--ok-soft)' : 'var(--danger-soft)',
              }}
            >
              <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                Setup Slack (Max Path)
              </div>
              <div
                className="mono"
                style={{
                  fontSize: '1.15rem',
                  fontWeight: 800,
                  color: sta.setupSlack >= 0 ? 'var(--ok)' : 'var(--danger)',
                }}
              >
                {sta.setupSlack >= 0 ? '+' : ''}
                {sta.setupSlack} ps
              </div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                {sta.setupSlack >= 0 ? (
                  <><CheckCircle2 size={11} style={{ verticalAlign: '-2px' }} /> MET (Req {sta.dataRequiredSetup} − Arr {sta.dataArrivalSetup})</>
                ) : (
                  <><AlertTriangle size={11} style={{ verticalAlign: '-2px' }} /> VIOLATION! Lower f_clk or cut t_comb</>
                )}
              </div>
            </div>

            <div
              style={{
                minWidth: 0,
                padding: '10px 12px',
                borderRadius: 8,
                border: `1.5px solid ${sta.holdSlack >= 0 ? 'var(--ok-border)' : 'var(--danger-border)'}`,
                background: sta.holdSlack >= 0 ? 'var(--ok-soft)' : 'var(--danger-soft)',
              }}
            >
              <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                Hold Slack (Min Path)
              </div>
              <div
                className="mono"
                style={{
                  fontSize: '1.15rem',
                  fontWeight: 800,
                  color: sta.holdSlack >= 0 ? 'var(--ok)' : 'var(--danger)',
                }}
              >
                {sta.holdSlack >= 0 ? '+' : ''}
                {sta.holdSlack} ps
              </div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                {sta.holdSlack >= 0 ? (
                  <><CheckCircle2 size={11} style={{ verticalAlign: '-2px' }} /> MET (Arr {sta.dataArrivalHold} − Req {sta.dataRequiredHold})</>
                ) : (
                  <><AlertTriangle size={11} style={{ verticalAlign: '-2px' }} /> VIOLATION! Add delay buffers (clk independent)</>
                )}
              </div>
            </div>

            <div
              style={{
                minWidth: 0,
                padding: '10px 12px',
                borderRadius: 8,
                border: '1.5px solid var(--accent-border)',
                background: 'var(--accent-soft)',
              }}
            >
              <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                Max Clock Frequency
              </div>
              <div className="mono" style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--accent)' }}>
                {sta.fMaxGhz.toFixed(2)} GHz
              </div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                T_min = {sta.minPeriod} ps · skew = {tSkew >= 0 ? '+' : ''}{tSkew} ps
              </div>
            </div>
          </div>

          {/* Timing Budget SVG */}
          <svg
            viewBox="0 0 700 132"
            style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 8, background: 'var(--bg-code)', border: '1px solid var(--border)' }}
            role="img"
            aria-label="Static timing analysis bar showing launch clock, arrival time, setup window, and slack"
          >
            <text x="14" y="28" fontSize="10.5" fontWeight="700" fill="var(--text-secondary)">Setup Budget</text>
            <text x="14" y="84" fontSize="10.5" fontWeight="700" fill="var(--text-secondary)">Hold Race</text>

            {/* Launch axis */}
            <line x1={toX(0)} y1={12} x2={toX(0)} y2={116} stroke="var(--text-muted)" strokeWidth="1.5" strokeDasharray="3 3" />
            <text x={toX(0)} y={126} textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">0 ps</text>

            {/* Capture edge (T_clk + skew) */}
            <line x1={toX(tClk + tSkew)} y1={12} x2={toX(tClk + tSkew)} y2={58} stroke="var(--purple)" strokeWidth="2" />
            <text x={toX(tClk + tSkew)} y={10} textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--purple)">
              Capture ({tClk + tSkew})
            </text>

            {/* Setup t_clk-to-Q + t_comb_max */}
            <rect
              x={toX(0)}
              y={18}
              width={Math.max(4, toX(tClkToQ) - toX(0))}
              height={22}
              rx={3}
              fill="var(--accent)"
              style={{ transition: reducedMotion ? 'none' : 'all 0.15s ease' }}
            />
            <rect
              x={toX(tClkToQ)}
              y={18}
              width={Math.max(4, toX(tClkToQ + tCombMax) - toX(tClkToQ))}
              height={22}
              rx={3}
              fill="var(--teal)"
              style={{ transition: reducedMotion ? 'none' : 'all 0.15s ease' }}
            />
            <text
              x={(toX(tClkToQ) + toX(tClkToQ + tCombMax)) / 2}
              y={33}
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="700"
              fill="#fff"
            >
              t_comb ({tCombMax})
            </text>

            {/* Setup+Jitter guardband before capture edge */}
            <rect
              x={toX(sta.dataRequiredSetup)}
              y={18}
              width={Math.max(4, toX(tClk + tSkew) - toX(sta.dataRequiredSetup))}
              height={22}
              rx={3}
              fill="var(--warn-soft)"
              stroke="var(--warn)"
              strokeWidth="1.2"
            />
            <text
              x={toX(sta.dataRequiredSetup) - 6}
              y={52}
              textAnchor="end"
              fontSize="9"
              fontFamily="var(--font-mono)"
              fill={sta.setupSlack >= 0 ? 'var(--ok)' : 'var(--danger)'}
            >
              Slack: {sta.setupSlack >= 0 ? '+' : ''}{sta.setupSlack} ps
            </text>

            {/* Hold row */}
            <rect
              x={toX(0)}
              y={74}
              width={Math.max(4, toX(sta.dataRequiredHold) - toX(0))}
              height={20}
              rx={3}
              fill="var(--danger-soft)"
              stroke="var(--danger)"
              strokeWidth="1.2"
            />
            <rect
              x={toX(0)}
              y={96}
              width={Math.max(4, toX(sta.dataArrivalHold) - toX(0))}
              height={10}
              rx={3}
              fill={sta.holdSlack >= 0 ? 'var(--ok)' : 'var(--danger)'}
            />
            <text
              x={Math.max(toX(sta.dataArrivalHold), toX(sta.dataRequiredHold)) + 8}
              y={88}
              fontSize="9.5"
              fontFamily="var(--font-mono)"
              fill={sta.holdSlack >= 0 ? 'var(--ok)' : 'var(--danger)'}
            >
              Min arr {sta.dataArrivalHold} vs req {sta.dataRequiredHold} ps
            </text>
          </svg>

          {/* Sliders grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '8px 18px' }}>
            {[
              { label: 'Clock Period T_clk', val: tClk, min: 400, max: 1600, step: 20, set: setTClk },
              { label: 'Clock Skew (cap − launch)', val: tSkew, min: -250, max: 300, step: 10, set: setTSkew },
              { label: 't_comb (max / setup)', val: tCombMax, min: 200, max: 1200, step: 20, set: setTCombMax },
              { label: 't_comb (min / hold)', val: tCombMin, min: 0, max: 400, step: 10, set: setTCombMin },
              { label: 't_clk-to-Q', val: tClkToQ, min: 40, max: 260, step: 10, set: setTClkToQ },
              { label: 't_setup', val: tSetup, min: 40, max: 260, step: 10, set: setTSetup },
              { label: 't_hold', val: tHold, min: 40, max: 300, step: 10, set: setTHold },
              { label: 'Jitter / Uncertainty', val: tJitter, min: 0, max: 160, step: 10, set: setTJitter },
            ].map((s) => (
              <label key={s.label} style={{ display: 'grid', gap: 2, fontSize: '0.75rem', minWidth: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>{s.label}</span>
                  <span className="mono" style={{ fontWeight: 700 }}>{s.val} ps</span>
                </div>
                <input
                  type="range"
                  min={s.min}
                  max={s.max}
                  step={s.step}
                  value={s.val}
                  onChange={(e) => s.set(Number(e.target.value))}
                />
              </label>
            ))}
          </div>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: 14 }}>
          {/* Action bar */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
            <button type="button" className="step-btn primary" disabled={isFull} onClick={pushWrite}>
              Write +1 (wclk)
            </button>
            <button type="button" className="step-btn" onClick={tickSyncReadClk}>
              Sync wptr → rclk
            </button>
            <button type="button" className="step-btn" disabled={isEmpty} onClick={popRead}>
              Read +1 (rclk)
            </button>
            <button type="button" className="step-btn" onClick={tickSyncWriteClk}>
              Sync rptr → wclk
            </button>
            <button
              type="button"
              className="step-btn"
              style={{ borderColor: 'var(--warn)', color: 'var(--warn)' }}
              onClick={simulateBinarySkew}
            >
              Jump 011→100 Hazard
            </button>
            <button type="button" className="step-btn" onClick={resetFifo}>
              <RotateCcw size={13} /> Reset
            </button>
          </div>

          {/* Domain Visualization */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 10 }}>
            <div style={{ minWidth: 0, padding: 12, borderRadius: 8, border: '1.5px solid var(--accent-border)', background: 'var(--bg-elevated)' }}>
              <div style={{ fontWeight: 700, fontSize: '0.8rem', color: 'var(--accent)', marginBottom: 6 }}>
                Write Domain (wclk)
              </div>
              <div className="mono" style={{ fontSize: '0.78rem', display: 'grid', gap: 4 }}>
                <div>wptr (bin): <strong>{fmt3(wPtr)}</strong> ({wPtr})</div>
                <div>wgray: <strong style={{ color: 'var(--ok)' }}>{fmt3(wGray)}</strong></div>
                <div>rgray_sync2: <strong>{fmt3(rGraySync2)}</strong></div>
                <div style={{ marginTop: 4, color: isFull ? 'var(--danger)' : 'var(--ok)', fontWeight: 700 }}>
                  full = {isFull ? '1 (STALL)' : '0'}
                </div>
              </div>
            </div>

            <div style={{ minWidth: 0, padding: 12, borderRadius: 8, border: '1.5px solid var(--border-strong)', background: 'var(--bg-subtle)' }}>
              <div style={{ fontWeight: 700, fontSize: '0.8rem', marginBottom: 6, textAlign: 'center' }}>
                FIFO Memory (Depth {FIFO_DEPTH})
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 4 }}>
                {[0, 1, 2, 3].map((slot) => {
                  const hasData =
                    ((slot - (rPtr % FIFO_DEPTH) + FIFO_DEPTH) % FIFO_DEPTH) < occupancy;
                  const isW = (wPtr % FIFO_DEPTH) === slot;
                  const isR = (rPtr % FIFO_DEPTH) === slot;
                  return (
                    <div
                      key={slot}
                      style={{
                        padding: '8px 2px',
                        borderRadius: 6,
                        textAlign: 'center',
                        border: `1.5px solid ${hasData ? 'var(--teal)' : 'var(--border)'}`,
                        background: hasData ? 'var(--teal-soft)' : 'var(--bg-elevated)',
                      }}
                    >
                      <div className="mono" style={{ fontSize: '0.68rem', fontWeight: 700 }}>[{slot}]</div>
                      <div style={{ fontSize: '0.62rem', color: 'var(--text-muted)' }}>
                        {isW && isR ? 'W/R' : isW ? 'W' : isR ? 'R' : hasData ? '●' : '·'}
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="mono" style={{ fontSize: '0.7rem', textAlign: 'center', marginTop: 6, color: 'var(--text-muted)' }}>
                2-FF sync pipe: w→[{fmt3(wGraySync1)}|{fmt3(wGraySync2)}]
              </div>
            </div>

            <div style={{ minWidth: 0, padding: 12, borderRadius: 8, border: '1.5px solid var(--purple-border)', background: 'var(--bg-elevated)' }}>
              <div style={{ fontWeight: 700, fontSize: '0.8rem', color: 'var(--purple)', marginBottom: 6 }}>
                Read Domain (rclk)
              </div>
              <div className="mono" style={{ fontSize: '0.78rem', display: 'grid', gap: 4 }}>
                <div>rptr (bin): <strong>{fmt3(rPtr)}</strong> ({rPtr})</div>
                <div>rgray: <strong style={{ color: 'var(--ok)' }}>{fmt3(rGray)}</strong></div>
                <div>wgray_sync2: <strong>{fmt3(wGraySync2)}</strong></div>
                <div style={{ marginTop: 4, color: isEmpty ? 'var(--warn)' : 'var(--ok)', fontWeight: 700 }}>
                  empty = {isEmpty ? '1 (WAIT)' : '0'}
                </div>
              </div>
            </div>
          </div>

          {/* Hazard comparison banner */}
          <div
            style={{
              padding: '10px 12px',
              borderRadius: 8,
              border: `1px solid ${skewInjected ? 'var(--warn)' : 'var(--border)'}`,
              background: skewInjected ? 'var(--warn-soft)' : 'var(--bg-subtle)',
              fontSize: '0.78rem',
              display: 'flex',
              flexWrap: 'wrap',
              gap: 10,
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <strong>Last Write Step:</strong>{' '}
              Binary flips <span className="mono" style={{ color: lastBinHamming > 1 ? 'var(--danger)' : 'var(--ok)', fontWeight: 700 }}>{lastBinHamming} bit(s)</span>{' '}
              <ArrowRight size={11} style={{ verticalAlign: '-1px' }} /> Gray flips{' '}
              <span className="mono" style={{ color: 'var(--ok)', fontWeight: 700 }}>{lastGrayHamming} bit(s)</span>{' '}
              <span className="mono" style={{ color: 'var(--text-muted)' }}>({fmt3(prevWGray)} → {fmt3(wGray)})</span>
            </div>
            {skewInjected && (
              <span style={{ color: 'var(--warn)', fontWeight: 700 }}>
                Binary 011→100 skew can sample phantom values (000, 111)! Gray 010→110 flips 1 bit only.
              </span>
            )}
          </div>
        </div>
      )}
    </CustomLab>
  );
}
