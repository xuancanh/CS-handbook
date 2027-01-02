import { useState } from 'react';
import {
  Play,
  RotateCcw,
  ShieldCheck,
  ArrowRight,
  PauseCircle,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

interface SkidState {
  cycle: number;
  dataValid: boolean;
  dataReg: string;
  skidValid: boolean;
  skidReg: string;
  nextToken: number;
  log: {
    cycle: number;
    inValid: boolean;
    inReady: boolean;
    inData: string;
    outValid: boolean;
    outReady: boolean;
    outData: string;
    skidValid: boolean;
    accepted: boolean;
    delivered: boolean;
  }[];
}

function makeInitialState(): SkidState {
  return {
    cycle: 0,
    dataValid: false,
    dataReg: '--',
    skidValid: false,
    skidReg: '--',
    nextToken: 0,
    log: [],
  };
}

function stepSkid(prev: SkidState, inValid: boolean, outReady: boolean): SkidState {
  const inReady = !prev.skidValid; // REGISTERED control — zero combo path from outReady!
  const outValid = prev.dataValid;
  const outData = prev.dataValid ? prev.dataReg : '--';
  const inData = inValid ? `D${prev.nextToken}` : '--';

  const accept = inValid && inReady;
  const send = outValid && outReady;

  let nextDataValid = prev.dataValid;
  let nextDataReg = prev.dataReg;
  let nextSkidValid = prev.skidValid;
  let nextSkidReg = prev.skidReg;

  if (send) {
    if (prev.skidValid) {
      // Drain skid buffer into output register
      nextDataValid = true;
      nextDataReg = prev.skidReg;
      nextSkidValid = false;
      nextSkidReg = '--';
    } else if (accept) {
      // Stream directly into output register (0 bubble!)
      nextDataValid = true;
      nextDataReg = inData;
    } else {
      nextDataValid = false;
      nextDataReg = '--';
    }
  } else if (accept) {
    if (!prev.dataValid) {
      // Fill output register first
      nextDataValid = true;
      nextDataReg = inData;
    } else {
      // Backpressure! Park incoming beat in skid register
      nextSkidValid = true;
      nextSkidReg = inData;
    }
  }

  return {
    cycle: prev.cycle + 1,
    dataValid: nextDataValid,
    dataReg: nextDataReg,
    skidValid: nextSkidValid,
    skidReg: nextSkidReg,
    nextToken: accept ? prev.nextToken + 1 : prev.nextToken,
    log: [
      ...prev.log.slice(-7),
      {
        cycle: prev.cycle + 1,
        inValid,
        inReady,
        inData,
        outValid,
        outReady,
        outData,
        skidValid: prev.skidValid,
        accepted: accept,
        delivered: send,
      },
    ],
  };
}

export function ReadyValidSkidBufferLab() {
  const { reducedMotion } = useSlidePlayback();
  const [state, setState] = useState<SkidState>(makeInitialState);
  const [inValid, setInValid] = useState(true);
  const [outReady, setOutReady] = useState(true);

  const inReady = !state.skidValid;
  const outValid = state.dataValid;
  const bufLabel = state.skidValid
    ? 'SKID FULL (in_ready=0)'
    : state.dataValid
      ? 'FLOWING (1 beat in reg)'
      : 'EMPTY';

  const doStep = () => {
    setState((s) => stepSkid(s, inValid, outReady));
  };

  const runScenario = (pattern: Array<[boolean, boolean]>) => {
    let s = makeInitialState();
    for (const [iv, or] of pattern) {
      s = stepSkid(s, iv, or);
    }
    setState(s);
    const last = pattern[pattern.length - 1];
    setInValid(last[0]);
    setOutReady(last[1]);
  };

  const reset = () => {
    setState(makeInitialState());
    setInValid(true);
    setOutReady(true);
  };

  return (
    <CustomLab
      title="Elastic Ready/Valid Skid Buffer Simulator"
      badge="Interactive RTL Lab"
      actions={
        <>
          <button type="button" className="step-btn primary" onClick={doStep}>
            <Play size={13} /> Clock Edge
          </button>
          <button type="button" className="step-btn" onClick={reset}>
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      <div style={{ display: 'grid', gap: 12 }}>
        {/* Controls & Presets */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 8,
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '10px 12px',
            borderRadius: 8,
            background: 'var(--bg-subtle)',
            border: '1px solid var(--border)',
          }}
        >
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button
              type="button"
              className={`step-btn ${inValid ? 'active' : ''}`}
              onClick={() => setInValid((v) => !v)}
            >
              in_valid = {inValid ? '1' : '0'}
            </button>
            <button
              type="button"
              className={`step-btn ${outReady ? 'active' : ''}`}
              style={{ borderColor: !outReady ? 'var(--warn)' : undefined, color: !outReady ? 'var(--warn)' : undefined }}
              onClick={() => setOutReady((v) => !v)}
            >
              {!outReady && <PauseCircle size={12} />}
              out_ready = {outReady ? '1' : '0'}
            </button>
          </div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            <button
              type="button"
              className="step-btn"
              style={{ fontSize: '0.7rem' }}
              onClick={() =>
                runScenario([
                  [true, true],
                  [true, true],
                  [true, false],
                  [true, false],
                  [true, true],
                  [true, true],
                ])
              }
            >
              Demo: Backpressure Stall
            </button>
            <button
              type="button"
              className="step-btn"
              style={{ fontSize: '0.7rem' }}
              onClick={() =>
                runScenario([
                  [true, true],
                  [true, false],
                  [false, true],
                  [false, true],
                ])
              }
            >
              Demo: Skid & Drain
            </button>
          </div>
        </div>

        {/* Live Pipeline Block View */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr auto 1.45fr auto 1fr',
            gap: 8,
            alignItems: 'center',
          }}
        >
          {/* Upstream Producer */}
          <div
            style={{
              minWidth: 0,
              padding: 10,
              borderRadius: 8,
              border: '1.5px solid var(--accent-border)',
              background: 'var(--bg-elevated)',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--accent)' }}>Producer</div>
            <div className="mono" style={{ fontSize: '0.84rem', fontWeight: 700, marginTop: 4 }}>
              {inValid ? `D${state.nextToken}` : 'IDLE'}
            </div>
            <div className="mono" style={{ fontSize: '0.68rem', color: inValid && inReady ? 'var(--ok)' : 'var(--text-muted)' }}>
              in_ready={inReady ? 1 : 0}
            </div>
          </div>

          <ArrowRight size={16} style={{ color: inValid && inReady ? 'var(--ok)' : 'var(--text-faint)' }} />

          {/* Skid Buffer Core */}
          <div
            style={{
              minWidth: 0,
              padding: 10,
              borderRadius: 8,
              border: `1.5px solid ${state.skidValid ? 'var(--warn)' : state.dataValid ? 'var(--ok-border)' : 'var(--border-strong)'}`,
              background: state.skidValid ? 'var(--warn-soft)' : 'var(--bg-subtle)',
              transition: reducedMotion ? 'none' : 'all 0.2s ease',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
              <span style={{ fontSize: '0.7rem', fontWeight: 700 }}>Skid Buffer</span>
              <span className="mono" style={{ fontSize: '0.64rem', fontWeight: 700, color: state.skidValid ? 'var(--warn)' : 'var(--ok)' }}>
                {bufLabel}
              </span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 6 }}>
              <div
                style={{
                  minWidth: 0,
                  padding: '6px 4px',
                  borderRadius: 6,
                  textAlign: 'center',
                  background: state.skidValid ? 'var(--bg-elevated)' : 'var(--bg-code)',
                  border: `1px solid ${state.skidValid ? 'var(--warn)' : 'var(--border)'}`,
                }}
              >
                <div style={{ fontSize: '0.62rem', color: 'var(--text-muted)' }}>skid_r</div>
                <div className="mono" style={{ fontSize: '0.8rem', fontWeight: 700 }}>
                  {state.skidValid ? state.skidReg : '--'}
                </div>
              </div>
              <div
                style={{
                  minWidth: 0,
                  padding: '6px 4px',
                  borderRadius: 6,
                  textAlign: 'center',
                  background: state.dataValid ? 'var(--ok-soft)' : 'var(--bg-code)',
                  border: `1px solid ${state.dataValid ? 'var(--ok)' : 'var(--border)'}`,
                }}
              >
                <div style={{ fontSize: '0.62rem', color: 'var(--text-muted)' }}>data_r (out)</div>
                <div className="mono" style={{ fontSize: '0.8rem', fontWeight: 700 }}>
                  {state.dataValid ? state.dataReg : '--'}
                </div>
              </div>
            </div>
          </div>

          <ArrowRight size={16} style={{ color: outValid && outReady ? 'var(--ok)' : 'var(--text-faint)' }} />

          {/* Downstream Consumer */}
          <div
            style={{
              minWidth: 0,
              padding: 10,
              borderRadius: 8,
              border: '1.5px solid var(--purple-border)',
              background: 'var(--bg-elevated)',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--purple)' }}>Consumer</div>
            <div className="mono" style={{ fontSize: '0.84rem', fontWeight: 700, marginTop: 4 }}>
              {outValid && outReady ? `RX ${state.dataReg}` : outReady ? 'WAIT' : 'STALL'}
            </div>
            <div className="mono" style={{ fontSize: '0.68rem', color: outValid ? 'var(--ok)' : 'var(--text-muted)' }}>
              out_valid={outValid ? 1 : 0}
            </div>
          </div>
        </div>

        {/* Cycle Log */}
        <div
          style={{
            overflowX: 'auto',
            borderRadius: 8,
            border: '1px solid var(--border)',
            background: 'var(--bg-code)',
            padding: '8px 10px',
          }}
        >
          <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: 4, display: 'flex', justifyContent: 'space-between' }}>
            <span>Cycle History (last 8 beats)</span>
            <span style={{ color: 'var(--ok)' }}>
              <ShieldCheck size={12} style={{ verticalAlign: '-2px', marginRight: 3 }} />
              in_ready = !skid_valid_r (breaks backward comb loop!)
            </span>
          </div>
          {state.log.length === 0 ? (
            <div style={{ fontSize: '0.74rem', color: 'var(--text-faint)', padding: '6px 0' }}>
              Click &ldquo;Clock Edge&rdquo; or run a preset demo to step beats through the elastic buffer.
            </div>
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.72rem' }} className="mono">
              <thead>
                <tr style={{ color: 'var(--text-muted)', borderBottom: '1px solid var(--border)' }}>
                  <th style={{ textAlign: 'left', padding: '3px 6px' }}>Cyc</th>
                  <th style={{ textAlign: 'left', padding: '3px 6px' }}>in_v/r</th>
                  <th style={{ textAlign: 'left', padding: '3px 6px' }}>in_data</th>
                  <th style={{ textAlign: 'left', padding: '3px 6px' }}>out_v/r</th>
                  <th style={{ textAlign: 'left', padding: '3px 6px' }}>out_data</th>
                  <th style={{ textAlign: 'left', padding: '3px 6px' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {state.log.map((row) => (
                  <tr key={row.cycle} style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '3px 6px' }}>#{row.cycle}</td>
                    <td style={{ padding: '3px 6px' }}>{row.inValid ? 1 : 0}/{row.inReady ? 1 : 0}</td>
                    <td style={{ padding: '3px 6px' }}>{row.accepted ? row.inData : '--'}</td>
                    <td style={{ padding: '3px 6px' }}>{row.outValid ? 1 : 0}/{row.outReady ? 1 : 0}</td>
                    <td style={{ padding: '3px 6px' }}>{row.delivered ? row.outData : '--'}</td>
                    <td style={{ padding: '3px 6px', color: row.delivered && row.accepted ? 'var(--ok)' : !row.outReady && row.accepted ? 'var(--warn)' : 'var(--text-secondary)' }}>
                      {row.delivered && row.accepted
                        ? 'STREAM'
                        : !row.outReady && row.accepted
                          ? 'SKID CAPTURE'
                          : row.delivered && row.skidValid
                            ? 'SKID DRAIN'
                            : !row.inReady
                              ? 'BACKPRESSURE'
                              : row.delivered
                                ? 'FLUSH'
                                : 'HOLD'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </CustomLab>
  );
}
