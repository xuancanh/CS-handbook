import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Play,
  RotateCcw,
  StepForward,
  Zap,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'spi' | 'i2c' | 'can';

const SPI_PRESETS = [0xa5, 0x3c, 0x96, 0xf0];

function toHex2(n: number) {
  return `0x${(n & 0xff).toString(16).toUpperCase().padStart(2, '0')}`;
}

function toHex3(n: number) {
  return `0x${(n & 0x7ff).toString(16).toUpperCase().padStart(3, '0')}`;
}

function parseHexByte(raw: string, fallback: number) {
  const cleaned = raw.trim().replace(/^0x/i, '');
  if (!/^[0-9a-f]{1,2}$/i.test(cleaned)) return fallback;
  return parseInt(cleaned, 16) & 0xff;
}

function parseHexId11(raw: string, fallback: number) {
  const cleaned = raw.trim().replace(/^0x/i, '');
  if (!/^[0-9a-f]{1,3}$/i.test(cleaned)) return fallback;
  const val = parseInt(cleaned, 16);
  return Math.max(0, Math.min(0x7ff, val));
}

function modeParams(mode: number) {
  const cpol = (mode >> 1) & 1;
  const cpha = mode & 1;
  // Sample on rising edge iff CPOL === CPHA (Modes 0 and 3)
  const sampleEdge: 'rising' | 'falling' = cpol === cpha ? 'rising' : 'falling';
  const shiftEdge: 'rising' | 'falling' = sampleEdge === 'rising' ? 'falling' : 'rising';
  return { cpol, cpha, sampleEdge, shiftEdge };
}

/* ================================================================
   TAB 1: SPI CPOL/CPHA WAVEFORM EXPLORER
   ================================================================ */

function SpiModeExplorer() {
  const [cpol, setCpol] = useState<0 | 1>(0);
  const [cpha, setCpha] = useState<0 | 1>(0);
  const [slaveMode, setSlaveMode] = useState<number>(0);
  const [txByte, setTxByte] = useState<number>(0xa5);
  const [customHex, setCustomHex] = useState<string>('A5');

  const masterMode = cpol * 2 + cpha;
  const master = modeParams(masterMode);
  const slave = modeParams(slaveMode);
  const mismatch = masterMode !== slaveMode;

  // Build 18 half-cycle slots around 8 SCK cycles:
  // x-index 0: CS high (idle), 1: CS asserts low (pre-leading edge),
  // 2..17: 8 full clock cycles (leading edge at even k=2,4,...,16; trailing at odd k=3,5,...,17),
  // 18: CS de-asserts high (hold/idle)
  const sim = useMemo(() => {
    const bits = Array.from({ length: 8 }, (_, i) => (txByte >> (7 - i)) & 1);
    const sckAfter = new Array<number>(19).fill(cpol);
    const csAfter = new Array<number>(19).fill(1);
    const mosiAfter = new Array<number>(19).fill(bits[0]);
    const edgeDir = new Array<'none' | 'rising' | 'falling'>(19).fill('none');

    // CS active from slot 1 through 17
    for (let s = 1; s <= 17; s++) csAfter[s] = 0;

    // SCK toggles at slots 2..17
    let curSck = cpol;
    for (let s = 2; s <= 17; s++) {
      const nextSck = (curSck ^ 1) as 0 | 1;
      edgeDir[s] = nextSck === 1 ? 'rising' : 'falling';
      curSck = nextSck;
      sckAfter[s] = curSck;
    }

    // Master drives MOSI:
    // CPHA = 0: bit 0 is valid when CS drops (slot 1); subsequent bits shift on trailing (shiftEdge)
    // CPHA = 1: bit 0 shifts onto wire on leading edge (slot 2); subsequent bits shift on leading (shiftEdge)
    let bitIdx = cpha === 0 ? 0 : -1;
    for (let s = 0; s <= 18; s++) {
      if (s === 0 || s === 18) {
        mosiAfter[s] = bits[0];
        continue;
      }
      if (s === 1) {
        mosiAfter[s] = cpha === 0 ? bits[0] : bits[0];
        continue;
      }
      if (edgeDir[s] === master.shiftEdge) {
        bitIdx += 1;
      }
      const clamped = Math.max(0, Math.min(7, bitIdx));
      mosiAfter[s] = bits[clamped];
    }

    // Find the 8 sample edges for master and slave
    const masterSampleSlots: number[] = [];
    const slaveSampleSlots: number[] = [];
    for (let s = 2; s <= 17; s++) {
      if (edgeDir[s] === master.sampleEdge) masterSampleSlots.push(s);
      if (edgeDir[s] === slave.sampleEdge) slaveSampleSlots.push(s);
    }

    // Slave reads MOSI right before each slave sample edge (slot s - 1).
    // If master shifts on the exact same edge as slave samples, mark a setup/hold hazard!
    const sampledBits: number[] = [];
    const hazardSlots: boolean[] = [];
    for (let i = 0; i < slaveSampleSlots.length; i++) {
      const s = slaveSampleSlots[i];
      const isHazard = edgeDir[s] === master.shiftEdge;
      hazardSlots.push(isHazard);
      // Use the pre-edge value (classic setup-violation view)
      sampledBits.push(mosiAfter[s - 1]);
    }
    const rxByte = sampledBits.reduce((acc, b) => (acc << 1) | b, 0);
    const hasHazard = hazardSlots.some(Boolean);

    return {
      bits,
      sckAfter,
      csAfter,
      mosiAfter,
      masterSampleSlots,
      slaveSampleSlots,
      sampledBits,
      hazardSlots,
      rxByte,
      hasHazard,
    };
  }, [cpol, cpha, master.sampleEdge, master.shiftEdge, slave.sampleEdge, txByte]);

  // SVG coordinates
  const W = 760;
  const H = 268;
  const leftPad = 86;
  const rightPad = 24;
  const plotW = W - leftPad - rightPad;
  const totalSlots = 19;
  const slotW = plotW / totalSlots;
  const sx = (slot: number) => leftPad + slot * slotW;

  const buildStepPath = (levels: number[], yHigh: number, yLow: number) => {
    let d = `M ${sx(0)} ${levels[0] ? yHigh : yLow}`;
    for (let s = 0; s < totalSlots; s++) {
      const y = levels[s] ? yHigh : yLow;
      const x1 = sx(s + 1);
      d += ` L ${sx(s)} ${y} L ${x1} ${y}`;
    }
    return d;
  };

  const csPath = buildStepPath(sim.csAfter, 34, 62);
  const sckPath = buildStepPath(sim.sckAfter, 92, 126);
  const mosiPath = buildStepPath(sim.mosiAfter, 158, 192);

  const mismatchReason = useMemo(() => {
    if (!mismatch) return '';
    const cpolDiff = cpol !== slave.cpol;
    const cphaDiff = cpha !== slave.cpha;
    if (cpolDiff && cphaDiff) {
      return `Both CPOL and CPHA differ (Mode ${masterMode} vs ${slaveMode}): clock idles inverted, so leading/trailing edges swap, keeping the same polarity (${slave.sampleEdge}) but shifting bit-0 launch by half a cycle.`;
    }
    if (cpolDiff) {
      return `CPOL differs (${cpol} vs ${slave.cpol}): slave samples on the ${slave.sampleEdge} edge, which is the exact edge where the master shifts MOSI — setup/hold violation!`;
    }
    return `CPHA differs (${cpha} vs ${slave.cpha}): slave samples on the ${slave.sampleEdge} edge, right as the master changes MOSI — guaranteed setup/hold violation or 1-bit shift.`;
  }, [cpha, cpol, masterMode, mismatch, slave.cpha, slave.cpol, slave.sampleEdge, slaveMode]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
      <div className="lab-grid-3">
        <div className="panel-box">
          <div className="panel-box-title">Master Configuration</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
              <span className="mono" style={{ fontSize: '0.8rem', fontWeight: 600 }}>CPOL</span>
              <div style={{ display: 'flex', gap: '0.3rem' }}>
                {([0, 1] as const).map((v) => (
                  <button
                    key={v}
                    type="button"
                    className={`step-btn ${cpol === v ? 'active' : ''}`}
                    onClick={() => setCpol(v)}
                  >
                    {v} {v === 0 ? '(idle L)' : '(idle H)'}
                  </button>
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
              <span className="mono" style={{ fontSize: '0.8rem', fontWeight: 600 }}>CPHA</span>
              <div style={{ display: 'flex', gap: '0.3rem' }}>
                {([0, 1] as const).map((v) => (
                  <button
                    key={v}
                    type="button"
                    className={`step-btn ${cpha === v ? 'active' : ''}`}
                    onClick={() => setCpha(v)}
                  >
                    {v} {v === 0 ? '(1st edge)' : '(2nd edge)'}
                  </button>
                ))}
              </div>
            </div>
            <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              Master Mode: <strong style={{ color: 'var(--accent)' }}>Mode {masterMode}</strong> · sample {master.sampleEdge}
            </div>
          </div>
        </div>

        <div className="panel-box">
          <div className="panel-box-title">Slave Expected Mode</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.35rem' }}>
            {[0, 1, 2, 3].map((m) => {
              const p = modeParams(m);
              return (
                <button
                  key={m}
                  type="button"
                  className={`step-btn ${slaveMode === m ? 'active' : ''}`}
                  style={{ justifyContent: 'center' }}
                  onClick={() => setSlaveMode(m)}
                >
                  M{m} ({p.cpol},{p.cpha})
                </button>
              );
            })}
          </div>
          <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
            Samples on <strong>{slave.sampleEdge}</strong> edge
          </div>
        </div>

        <div className="panel-box">
          <div className="panel-box-title">TX Byte (MSB first)</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem', marginBottom: '0.45rem' }}>
            {SPI_PRESETS.map((b) => (
              <button
                key={b}
                type="button"
                className={`step-btn mono ${txByte === b ? 'active' : ''}`}
                onClick={() => {
                  setTxByte(b);
                  setCustomHex(b.toString(16).toUpperCase().padStart(2, '0'));
                }}
              >
                {toHex2(b)}
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Custom 0x</span>
            <input
              type="text"
              value={customHex}
              maxLength={2}
              aria-label="Custom TX hex byte"
              onChange={(e) => {
                const v = e.target.value.replace(/[^0-9a-fA-F]/g, '').slice(0, 2);
                setCustomHex(v);
                if (v.length > 0) setTxByte(parseHexByte(v, txByte));
              }}
              className="mono"
              style={{
                width: '54px',
                padding: '0.25rem 0.45rem',
                borderRadius: 'var(--radius-xs)',
                border: '1px solid var(--border-strong)',
                background: 'var(--bg)',
                color: 'var(--text)',
                fontSize: '0.82rem',
              }}
            />
            <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
              {txByte.toString(2).padStart(8, '0')}
            </span>
          </div>
        </div>
      </div>

      <div className={`lab-banner ${mismatch ? 'lab-banner--danger' : 'lab-banner--ok'}`}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          {mismatch ? (
            <AlertTriangle size={16} style={{ color: 'var(--danger)', flexShrink: 0 }} />
          ) : (
            <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0 }} />
          )}
          <div style={{ fontSize: '0.83rem' }}>
            {mismatch ? (
              <>
                <strong style={{ color: 'var(--danger)' }}>MODE MISMATCH</strong> — {mismatchReason}
              </>
            ) : (
              <>
                <strong>Modes Match (Mode {masterMode})</strong> — Slave samples every bit cleanly in the center of the stable data window on each {slave.sampleEdge} edge.
              </>
            )}
          </div>
        </div>
        <div className="mono" style={{ fontSize: '0.8rem', whiteSpace: 'nowrap' }}>
          TX: <strong>{toHex2(txByte)}</strong> → RX: <strong style={{ color: mismatch ? 'var(--danger)' : 'var(--ok)' }}>{toHex2(sim.rxByte)}{sim.hasHazard ? '?' : ''}</strong>
        </div>
      </div>

      <div className="panel-box" style={{ overflowX: 'auto', padding: '0.65rem' }}>
        <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ minWidth: '620px', display: 'block' }}>
          <rect x="0" y="0" width={W} height={H} rx="8" fill="var(--bg-code)" />
          {/* Background bit-slot tint */}
          {sim.slaveSampleSlots.map((slot, idx) => (
            <g key={`sample-${slot}`}>
              <line
                x1={sx(slot)}
                y1={24}
                x2={sx(slot)}
                y2={228}
                stroke={sim.hazardSlots[idx] ? 'var(--danger)' : 'var(--ok)'}
                strokeWidth={sim.hazardSlots[idx] ? 2 : 1.5}
                strokeDasharray="4 3"
                opacity="0.88"
              />
              <circle
                cx={sx(slot)}
                cy={175}
                r="4"
                fill={sim.hazardSlots[idx] ? 'var(--danger)' : 'var(--ok)'}
              />
              <text
                x={sx(slot)}
                y={246}
                textAnchor="middle"
                fontSize="10"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={sim.hazardSlots[idx] ? 'var(--danger)' : 'var(--ok)'}
              >
                {sim.sampledBits[idx]}{sim.hazardSlots[idx] ? '!' : ''}
              </text>
            </g>
          ))}

          {/* Left channel labels */}
          <text x="16" y="52" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">CS (n)</text>
          <text x="16" y="114" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">SCK</text>
          <text x="16" y="180" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">MOSI</text>
          <text x="16" y="246" fontSize="10" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--text-muted)">RX bit</text>

          {/* Baseline guides */}
          <line x1={leftPad} y1={62} x2={W - rightPad} y2={62} stroke="var(--border)" strokeWidth="1" />
          <line x1={leftPad} y1={126} x2={W - rightPad} y2={126} stroke="var(--border)" strokeWidth="1" />
          <line x1={leftPad} y1={192} x2={W - rightPad} y2={192} stroke="var(--border)" strokeWidth="1" />

          {/* Waveforms */}
          <path d={csPath} fill="none" stroke="var(--warn)" strokeWidth="2.2" />
          <path d={sckPath} fill="none" stroke="var(--accent)" strokeWidth="2.4" />
          <path d={mosiPath} fill="none" stroke="var(--teal)" strokeWidth="2.4" />

          {/* Bit labels centered on each active data cell */}
          {sim.bits.map((b, i) => {
            const xMid = cpha === 0 ? sx(2 + i * 2) : sx(3 + i * 2);
            return (
              <text
                key={`b-${i}`}
                x={xMid}
                y={149}
                textAnchor="middle"
                fontSize="10"
                fontFamily="var(--font-mono)"
                fontWeight="600"
                fill="var(--text-secondary)"
              >
                D{7 - i}={b}
              </text>
            );
          })}

          {/* Legend */}
          <text x={leftPad} y={16} fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            Dashed markers = Slave sample edge ({slave.sampleEdge}) · Green = clean setup · Red (!) = shifting at sample edge
          </text>
        </svg>
      </div>
    </div>
  );
}

/* ================================================================
   TAB 2: I2C STUCK-SDA 9-PULSE RECOVERY
   ================================================================ */

type I2cEvent = {
  scl: number;
  sda: number;
  tag: string;
};

function I2cRecoveryLab() {
  const { reducedMotion } = useSlidePlayback();
  const [remainingInit, setRemainingInit] = useState<number>(5);
  const [bitsLeft, setBitsLeft] = useState<number>(5);
  const [sdaHeldLow, setSdaHeldLow] = useState<boolean>(true);
  const [busRecovered, setBusRecovered] = useState<boolean>(false);
  const [autoRunning, setAutoRunning] = useState<boolean>(false);
  const [statusMsg, setStatusMsg] = useState<string>(
    'MCU reset mid-byte. Target holds SDA = 0 waiting for 5 more SCL edges.'
  );
  const [statusTone, setStatusTone] = useState<'danger' | 'warn' | 'ok'>('danger');
  const [history, setHistory] = useState<I2cEvent[]>([
    { scl: 1, sda: 0, tag: 'RST' },
  ]);

  const resetStuck = (nextBits = remainingInit) => {
    setAutoRunning(false);
    setBitsLeft(nextBits);
    setSdaHeldLow(true);
    setBusRecovered(false);
    setStatusMsg(
      `MCU reset mid-byte. Target holds SDA = 0 waiting for ${nextBits} more SCL clock pulse(s).`
    );
    setStatusTone('danger');
    setHistory([{ scl: 1, sda: 0, tag: 'RST' }]);
  };

  const tryNormalStart = () => {
    if (busRecovered) {
      setHistory((h) => [...h.slice(-18), { scl: 1, sda: 1, tag: 'IDLE' }, { scl: 1, sda: 0, tag: 'S' }]);
      setStatusMsg('START succeeded! Bus was idle (SCL=1, SDA=1), so controller drove SDA 1→0 cleanly.');
      setStatusTone('ok');
      return;
    }
    if (sdaHeldLow) {
      setHistory((h) => [...h.slice(-18), { scl: 1, sda: 0, tag: 'BUSY!' }]);
      setStatusMsg(
        'START FAILED (BUS BUSY): SDA is already pinned LOW by the target! Open-drain hardware cannot create a 1→0 falling edge.'
      );
      setStatusTone('danger');
    } else {
      setHistory((h) => [...h.slice(-18), { scl: 1, sda: 1, tag: 'HI' }, { scl: 1, sda: 0, tag: 'S' }]);
      setStatusMsg('SDA is released, but always send STOP first to reset every target state machine before starting traffic.');
      setStatusTone('warn');
    }
  };

  const pulseScl = () => {
    if (busRecovered) {
      setStatusMsg('Bus is already recovered and idle. Click "Reset Stuck Slave" to replay.');
      setStatusTone('ok');
      return;
    }
    const nextLeft = Math.max(0, bitsLeft - 1);
    const released = nextLeft === 0;
    setBitsLeft(nextLeft);
    setSdaHeldLow(!released);
    setHistory((h) => [
      ...h.slice(-16),
      { scl: 0, sda: sdaHeldLow ? 0 : 1, tag: `L` },
      { scl: 1, sda: released ? 1 : 0, tag: `P${remainingInit - nextLeft}` },
    ]);
    if (released) {
      setStatusMsg(
        'Target finished shifting its byte and released SDA → 1 (NACK slot)! Now issue STOP to reset the bus.'
      );
      setStatusTone('warn');
    } else {
      setStatusMsg(
        `SCL pulsed (${remainingInit - nextLeft} done). Target shifted 1 bit and still expects ${nextLeft} more edge(s) — SDA remains LOW.`
      );
      setStatusTone('danger');
    }
  };

  const sendStop = () => {
    if (sdaHeldLow) {
      setHistory((h) => [...h.slice(-18), { scl: 0, sda: 0, tag: 'FAIL' }, { scl: 1, sda: 0, tag: 'ERR' }]);
      setStatusMsg(
        'STOP FAILED: Target is still pulling SDA LOW via open-drain MOSFET. Controller cannot produce the 0→1 rising edge while SCL=1!'
      );
      setStatusTone('danger');
      return;
    }
    setAutoRunning(false);
    setBusRecovered(true);
    setHistory((h) => [
      ...h.slice(-16),
      { scl: 0, sda: 0, tag: 'LOW' },
      { scl: 1, sda: 0, tag: 'SCL↑' },
      { scl: 1, sda: 1, tag: 'STOP' },
    ]);
    setStatusMsg('BUS RECOVERED: STOP condition (SDA 0→1 while SCL=1) reset every target. Re-enable hardware I2C peripheral!');
    setStatusTone('ok');
  };

  const startAutoRecover = () => {
    if (busRecovered) return;
    if (reducedMotion) {
      const steps: I2cEvent[] = [...history];
      let rem = bitsLeft;
      let pulseNum = remainingInit - rem;
      while (rem > 0) {
        pulseNum += 1;
        steps.push({ scl: 0, sda: 0, tag: 'L' });
        rem -= 1;
        steps.push({ scl: 1, sda: rem === 0 ? 1 : 0, tag: `P${pulseNum}` });
      }
      steps.push({ scl: 0, sda: 0, tag: 'LOW' });
      steps.push({ scl: 1, sda: 0, tag: 'SCL↑' });
      steps.push({ scl: 1, sda: 1, tag: 'STOP' });
      setBitsLeft(0);
      setSdaHeldLow(false);
      setBusRecovered(true);
      setHistory(steps.slice(-19));
      setStatusMsg('Auto-recover complete: pulsed SCL until SDA released, then issued STOP. Bus is IDLE.');
      setStatusTone('ok');
      return;
    }
    setAutoRunning(true);
  };

  useEffect(() => {
    if (!autoRunning) return;
    const t = window.setTimeout(() => {
      if (sdaHeldLow) {
        pulseScl();
      } else if (!busRecovered) {
        sendStop();
      } else {
        setAutoRunning(false);
      }
    }, 360);
    return () => window.clearTimeout(t);
  });

  // Render SVG waveform
  const W = 740;
  const H = 190;
  const leftPad = 68;
  const rightPad = 20;
  const count = Math.max(history.length, 1);
  const cellW = Math.min(48, (W - leftPad - rightPad) / count);

  const buildTrace = (key: 'scl' | 'sda', yHi: number, yLo: number) => {
    let d = `M ${leftPad} ${history[0][key] ? yHi : yLo}`;
    history.forEach((ev, i) => {
      const x0 = leftPad + i * cellW;
      const x1 = x0 + cellW;
      const y = ev[key] ? yHi : yLo;
      d += ` L ${x0} ${y} L ${x1} ${y}`;
    });
    return d;
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
      <div className="panel-box">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexWrap: 'wrap' }}>
            <span className="mono" style={{ fontSize: '0.8rem', fontWeight: 600 }}>Remaining bits on stuck slave:</span>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <button
                key={n}
                type="button"
                className={`step-btn mono ${remainingInit === n ? 'active' : ''}`}
                style={{ minWidth: '30px', justifyContent: 'center', padding: '0.25rem 0.4rem' }}
                onClick={() => {
                  setRemainingInit(n);
                  resetStuck(n);
                }}
              >
                {n}
              </button>
            ))}
          </div>
          <div className="mono" style={{ fontSize: '0.8rem' }}>
            Bits left: <strong style={{ color: sdaHeldLow ? 'var(--danger)' : 'var(--ok)' }}>{bitsLeft}</strong> · SDA: <strong style={{ color: sdaHeldLow ? 'var(--danger)' : 'var(--ok)' }}>{sdaHeldLow ? 'LOW (STUCK)' : 'HIGH (FREE)'}</strong>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
        <button type="button" className="step-btn" onClick={tryNormalStart} disabled={autoRunning}>
          <Zap size={13} /> Try Normal START
        </button>
        <button type="button" className="step-btn primary" onClick={pulseScl} disabled={autoRunning || busRecovered}>
          <StepForward size={13} /> Pulse SCL (1×)
        </button>
        <button type="button" className="step-btn" onClick={sendStop} disabled={autoRunning || busRecovered}>
          Send STOP
        </button>
        <button type="button" className="step-btn" onClick={startAutoRecover} disabled={autoRunning || busRecovered}>
          <Play size={13} /> Auto-Recover
        </button>
        <button type="button" className="step-btn" onClick={() => resetStuck(remainingInit)}>
          <RotateCcw size={13} /> Reset Stuck Slave
        </button>
      </div>

      <div className={`lab-banner lab-banner--${statusTone}`}>
        <div style={{ fontSize: '0.84rem' }}>{statusMsg}</div>
        <span className="status-pill mono">
          {busRecovered ? 'IDLE' : sdaHeldLow ? 'STUCK' : 'READY FOR STOP'}
        </span>
      </div>

      <div className="panel-box" style={{ overflowX: 'auto', padding: '0.65rem' }}>
        <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ minWidth: '560px', display: 'block' }}>
          <rect x="0" y="0" width={W} height={H} rx="8" fill="var(--bg-code)" />
          <text x="16" y="54" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">SCL</text>
          <text x="16" y="128" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill={sdaHeldLow ? 'var(--danger)' : 'var(--ok)'}>SDA</text>
          <line x1={leftPad} y1={68} x2={W - rightPad} y2={68} stroke="var(--border)" strokeWidth="1" />
          <line x1={leftPad} y1={142} x2={W - rightPad} y2={142} stroke="var(--border)" strokeWidth="1" />

          <path d={buildTrace('scl', 36, 68)} fill="none" stroke="var(--accent)" strokeWidth="2.4" />
          <path d={buildTrace('sda', 110, 142)} fill="none" stroke={sdaHeldLow ? 'var(--danger)' : 'var(--ok)'} strokeWidth="2.4" />

          {history.map((ev, i) => (
            <text
              key={`ev-${i}`}
              x={leftPad + i * cellW + cellW / 2}
              y={170}
              textAnchor="middle"
              fontSize="9.5"
              fontFamily="var(--font-mono)"
              fill={ev.tag === 'STOP' ? 'var(--ok)' : ev.tag === 'BUSY!' || ev.tag === 'ERR' ? 'var(--danger)' : 'var(--text-muted)'}
            >
              {ev.tag}
            </text>
          ))}
        </svg>
      </div>
    </div>
  );
}

/* ================================================================
   TAB 3: CAN-FD BITWISE ARBITRATION & BRS
   ================================================================ */

function CanArbitrationLab() {
  const { reducedMotion } = useSlidePlayback();
  const [ids, setIds] = useState<[number, number, number]>([0x120, 0x105, 0x18a]);
  const [rawInputs, setRawInputs] = useState<[string, string, string]>(['120', '105', '18A']);
  const [brsEnabled, setBrsEnabled] = useState<boolean>(true);
  const [step, setStep] = useState<number>(0); // 0 = before SOF, 1..12 = SOF + 11 ID bits, 13 = BRS/Data phase
  const [running, setRunning] = useState<boolean>(false);
  const timerRef = useRef<number | null>(null);

  const TOTAL_STEPS = 13; // step 1 = SOF, steps 2..12 = ID[10]..ID[0], step 13 = Control + BRS Data Phase

  // Precompute complete deterministic arbitration trace
  const trace = useMemo(() => {
    const active: [boolean, boolean, boolean] = [true, true, true];
    const lostAtBit: [number | null, number | null, number | null] = [null, null, null];
    const cols: {
      label: string;
      driven: [number | null, number | null, number | null];
      bus: number;
      losers: number[];
    }[] = [];

    // SOF (dominant 0)
    cols.push({ label: 'SOF', driven: [0, 0, 0], bus: 0, losers: [] });

    for (let bit = 10; bit >= 0; bit--) {
      const driven: [number | null, number | null, number | null] = [
        active[0] ? (ids[0] >> bit) & 1 : null,
        active[1] ? (ids[1] >> bit) & 1 : null,
        active[2] ? (ids[2] >> bit) & 1 : null,
      ];
      // Wired-AND: 0 wins if ANY active node transmits 0
      const bus = driven.some((b) => b === 0) ? 0 : 1;
      const losers: number[] = [];
      for (let n = 0; n < 3; n++) {
        if (active[n] && driven[n] === 1 && bus === 0) {
          active[n] = false;
          lostAtBit[n] = bit;
          losers.push(n);
        }
      }
      cols.push({ label: `B${bit}`, driven, bus, losers });
    }

    const winners = [0, 1, 2].filter((n) => active[n]);
    return { cols, lostAtBit, winners };
  }, [ids]);

  useEffect(() => {
    if (!running) return;
    if (reducedMotion) {
      setStep(TOTAL_STEPS);
      setRunning(false);
      return;
    }
    if (step >= TOTAL_STEPS) {
      setRunning(false);
      return;
    }
    timerRef.current = window.setTimeout(() => {
      setStep((s) => Math.min(TOTAL_STEPS, s + 1));
    }, 340);
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, [running, step, reducedMotion]);

  const handleReset = () => {
    setRunning(false);
    setStep(0);
  };

  const updateId = (idx: 0 | 1 | 2, val: string) => {
    const cleaned = val.replace(/[^0-9a-fA-F]/g, '').slice(0, 3);
    const nextRaw: [string, string, string] = [...rawInputs] as [string, string, string];
    nextRaw[idx] = cleaned;
    setRawInputs(nextRaw);
    if (cleaned.length > 0) {
      const nextIds: [number, number, number] = [...ids] as [number, number, number];
      nextIds[idx] = parseHexId11(cleaned, ids[idx]);
      setIds(nextIds);
      handleReset();
    }
  };

  const nodeNames = ['Node A', 'Node B', 'Node C'];
  const nodeColors = ['var(--accent)', 'var(--ok)', 'var(--purple)'];

  // SVG layout
  const W = 760;
  const H = 248;
  const labelW = 104;
  const bitW = 42;
  const dataX = labelW + 12 * bitW + 10;
  const dataW = W - dataX - 18;

  const isNodeLostByStep = (n: number) => {
    const lostBit = trace.lostAtBit[n];
    if (lostBit === null) return false;
    const colIdx = 1 + (10 - lostBit); // col 1 = B10, col 11 = B0
    return step > colIdx;
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
      <div className="lab-grid-3">
        {([0, 1, 2] as const).map((n) => (
          <div key={n} className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
              <span className="mono" style={{ fontSize: '0.8rem', fontWeight: 700, color: nodeColors[n] }}>
                {nodeNames[n]}
              </span>
              <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                {trace.lostAtBit[n] !== null && step > 1 + (10 - (trace.lostAtBit[n] as number))
                  ? `LISTEN-ONLY (lost B${trace.lostAtBit[n]})`
                  : step >= TOTAL_STEPS && trace.winners.includes(n)
                  ? 'WON BUS'
                  : 'TX READY'}
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>ID 0x</span>
              <input
                type="text"
                value={rawInputs[n]}
                maxLength={3}
                aria-label={`${nodeNames[n]} 11-bit CAN ID`}
                onChange={(e) => updateId(n, e.target.value)}
                className="mono"
                style={{
                  width: '62px',
                  padding: '0.24rem 0.45rem',
                  borderRadius: 'var(--radius-xs)',
                  border: '1px solid var(--border-strong)',
                  background: 'var(--bg)',
                  color: 'var(--text)',
                  fontSize: '0.82rem',
                }}
              />
              <span className="mono" style={{ fontSize: '0.69rem', color: 'var(--text-faint)' }}>
                {ids[n].toString(2).padStart(11, '0')}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
          <button
            type="button"
            className="step-btn primary"
            disabled={step >= TOTAL_STEPS || running}
            onClick={() => setStep((s) => Math.min(TOTAL_STEPS, s + 1))}
          >
            <StepForward size={13} /> Step Bit
          </button>
          <button
            type="button"
            className="step-btn"
            disabled={step >= TOTAL_STEPS || running}
            onClick={() => setRunning(true)}
          >
            <Play size={13} /> Auto-Run
          </button>
          <button type="button" className="step-btn" onClick={handleReset}>
            <RotateCcw size={13} /> Reset
          </button>
        </div>

        <button
          type="button"
          className={`step-btn ${brsEnabled ? 'active' : ''}`}
          onClick={() => setBrsEnabled((v) => !v)}
        >
          <Cpu size={13} /> CAN-FD BRS (500k → 5M): {brsEnabled ? 'ON' : 'OFF'}
        </button>
      </div>

      <div className="panel-box" style={{ overflowX: 'auto', padding: '0.65rem' }}>
        <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ minWidth: '640px', display: 'block' }}>
          <rect x="0" y="0" width={W} height={H} rx="8" fill="var(--bg-code)" />

          {/* Header row */}
          {trace.cols.map((col, ci) => (
            <text
              key={col.label}
              x={labelW + ci * bitW + bitW / 2}
              y={22}
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={ci + 1 === step ? 'var(--accent)' : 'var(--text-muted)'}
            >
              {col.label}
            </text>
          ))}
          <text
            x={dataX + dataW / 2}
            y={22}
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill={brsEnabled ? 'var(--teal)' : 'var(--text-muted)'}
          >
            {brsEnabled ? 'BRS 5 Mbps' : '500 kbps'}
          </text>

          {/* 3 Node Rows */}
          {[0, 1, 2].map((n) => {
            const y = 36 + n * 42;
            const lost = isNodeLostByStep(n);
            return (
              <g key={`row-${n}`}>
                <rect
                  x={10}
                  y={y}
                  width={labelW - 18}
                  height={32}
                  rx="6"
                  fill="var(--bg-elevated)"
                  stroke={lost ? 'var(--border)' : nodeColors[n]}
                  strokeWidth="1.2"
                />
                <text x={20} y={y + 15} fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={lost ? 'var(--text-faint)' : nodeColors[n]}>
                  {nodeNames[n]}
                </text>
                <text x={20} y={y + 27} fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {toHex3(ids[n])}
                </text>

                {trace.cols.map((col, ci) => {
                  const revealed = ci < step;
                  const bitVal = col.driven[n];
                  const isLoserHere = revealed && col.losers.includes(n);
                  const fill = !revealed
                    ? 'var(--bg-subtle)'
                    : bitVal === null
                    ? 'var(--bg)'
                    : isLoserHere
                    ? 'var(--danger-soft)'
                    : bitVal === 0
                    ? 'var(--accent-soft)'
                    : 'var(--bg-elevated)';
                  const stroke = isLoserHere ? 'var(--danger)' : revealed ? 'var(--border-strong)' : 'var(--border)';
                  return (
                    <g key={`c-${n}-${ci}`}>
                      <rect
                        x={labelW + ci * bitW + 2}
                        y={y}
                        width={bitW - 4}
                        height={32}
                        rx="4"
                        fill={fill}
                        stroke={stroke}
                        strokeWidth={isLoserHere ? 1.8 : 1}
                      />
                      <text
                        x={labelW + ci * bitW + bitW / 2}
                        y={y + 20}
                        textAnchor="middle"
                        fontSize="11"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                        fill={
                          !revealed
                            ? 'var(--text-faint)'
                            : bitVal === null
                            ? 'var(--text-faint)'
                            : isLoserHere
                            ? 'var(--danger)'
                            : 'var(--text)'
                        }
                      >
                        {!revealed ? '·' : bitVal === null ? 'RX' : bitVal}
                      </text>
                    </g>
                  );
                })}

                {/* Data phase block for winning node */}
                {step >= TOTAL_STEPS && trace.winners.includes(n) && (
                  <g>
                    <rect
                      x={dataX}
                      y={y}
                      width={dataW}
                      height={32}
                      rx="5"
                      fill={brsEnabled ? 'var(--teal-soft)' : 'var(--ok-soft)'}
                      stroke={brsEnabled ? 'var(--teal)' : 'var(--ok)'}
                      strokeWidth="1.6"
                    />
                    {brsEnabled &&
                      Array.from({ length: 12 }, (_, k) => (
                        <line
                          key={`f-${k}`}
                          x1={dataX + 8 + k * ((dataW - 16) / 12)}
                          y1={y + 5}
                          x2={dataX + 8 + k * ((dataW - 16) / 12)}
                          y2={y + 27}
                          stroke="var(--teal)"
                          strokeOpacity="0.28"
                          strokeWidth="1"
                        />
                      ))}
                    <text
                      x={dataX + dataW / 2}
                      y={y + 20}
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill={brsEnabled ? 'var(--teal)' : 'var(--ok)'}
                    >
                      {brsEnabled ? '64 B @ 5M' : '64 B @ 500k'}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* Wired-AND Bus Row */}
          <rect x={10} y={178} width={labelW - 18} height={40} rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
          <text x={20} y={195} fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">BUS</text>
          <text x={20} y={209} fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">wired-AND</text>

          {trace.cols.map((col, ci) => {
            const revealed = ci < step;
            return (
              <g key={`bus-${ci}`}>
                <rect
                  x={labelW + ci * bitW + 2}
                  y={178}
                  width={bitW - 4}
                  height={40}
                  rx="4"
                  fill={!revealed ? 'var(--bg-subtle)' : col.bus === 0 ? 'var(--ok-soft)' : 'var(--bg-elevated)'}
                  stroke={!revealed ? 'var(--border)' : col.bus === 0 ? 'var(--ok)' : 'var(--border-strong)'}
                  strokeWidth="1.4"
                />
                <text
                  x={labelW + ci * bitW + bitW / 2}
                  y={202}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill={!revealed ? 'var(--text-faint)' : col.bus === 0 ? 'var(--ok)' : 'var(--text)'}
                >
                  {!revealed ? '·' : col.bus}
                </text>
              </g>
            );
          })}

          {step >= TOTAL_STEPS && (
            <g>
              <rect
                x={dataX}
                y={178}
                width={dataW}
                height={40}
                rx="5"
                fill={brsEnabled ? 'var(--teal-soft)' : 'var(--ok-soft)'}
                stroke={brsEnabled ? 'var(--teal)' : 'var(--ok)'}
                strokeWidth="1.6"
              />
              <text
                x={dataX + dataW / 2}
                y={195}
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={brsEnabled ? 'var(--teal)' : 'var(--ok)'}
              >
                {trace.winners.length > 1 ? 'ID COLLISION' : 'ZERO LOSS'}
              </text>
              <text
                x={dataX + dataW / 2}
                y={210}
                textAnchor="middle"
                fontSize="9"
                fontFamily="var(--font-mono)"
                fill="var(--text-secondary)"
              >
                {brsEnabled ? 'BRS 10× fast' : 'Nominal rate'}
              </text>
            </g>
          )}
        </svg>
      </div>

      <div className={`lab-banner ${trace.winners.length > 1 && step >= TOTAL_STEPS ? 'lab-banner--danger' : step >= TOTAL_STEPS ? 'lab-banner--ok' : ''}`}>
        <div style={{ fontSize: '0.83rem' }}>
          {step === 0 ? (
            <>Click <strong>Step Bit</strong> or <strong>Auto-Run</strong> to watch wired-AND arbitration resolve bit by bit from SOF through B0.</>
          ) : step < TOTAL_STEPS ? (
            <>
              Evaluating <strong>{trace.cols[step - 1].label}</strong>: bus reads{' '}
              <strong className="mono">{trace.cols[step - 1].bus === 0 ? '0 (dominant)' : '1 (recessive)'}</strong>.
              {trace.cols[step - 1].losers.length > 0
                ? ` ${trace.cols[step - 1].losers.map((idx) => nodeNames[idx]).join(' & ')} drove 1, read 0, and backed off to Listen-Only!`
                : ' All remaining contenders match the bus.'}
            </>
          ) : trace.winners.length > 1 ? (
            <>
              <strong>Duplicate Arbitration ID!</strong> {trace.winners.map((w) => nodeNames[w]).join(' & ')} share the same ID and would collide in the data field — CAN forbids two nodes transmitting identical IDs simultaneously.
            </>
          ) : (
            <>
              <strong>{nodeNames[trace.winners[0]]} ({toHex3(ids[trace.winners[0]])}) won cleanly with zero corruption!</strong>{' '}
              {brsEnabled
                ? 'Because only one transmitter remains, it safely switches via BRS from 500 kbps to 5 Mbps for the up-to-64-byte payload.'
                : 'With BRS off, the payload stays at the arbitration rate (500 kbps).'}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ================================================================
   MAIN EXPORTED LAB COMPONENT
   ================================================================ */

export function SpiI2cCanArbitrationLab() {
  const [tab, setTab] = useState<LabTab>('spi');

  return (
    <CustomLab
      title="Serial Bus Lab: SPI Modes, I2C Recovery & CAN-FD Arbitration"
      badge="Interactive Lab"
      actions={
        <>
          <button
            type="button"
            className={`step-btn ${tab === 'spi' ? 'active' : ''}`}
            onClick={() => setTab('spi')}
          >
            1. SPI CPOL/CPHA
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'i2c' ? 'active' : ''}`}
            onClick={() => setTab('i2c')}
          >
            2. I2C 9-Pulse Recovery
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'can' ? 'active' : ''}`}
            onClick={() => setTab('can')}
          >
            3. CAN-FD Arbitration
          </button>
        </>
      }
    >
      {tab === 'spi' && <SpiModeExplorer />}
      {tab === 'i2c' && <I2cRecoveryLab />}
      {tab === 'can' && <CanArbitrationLab />}
    </CustomLab>
  );
}
