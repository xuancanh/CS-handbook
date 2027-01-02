import { useMemo, useState } from 'react';
import { Cpu, Layers, Search } from 'lucide-react';
import { CustomLab } from '@/primitives';

type LabMode = 'tcam' | 'lut6';

interface TcamRule {
  id: number;
  pattern: string; // 4 chars of '0' | '1' | 'X'
  action: string;
}

const INITIAL_RULES: TcamRule[] = [
  { id: 0, pattern: '1101', action: 'DROP (DDoS)' },
  { id: 1, pattern: '11X0', action: 'FWD Port 2' },
  { id: 2, pattern: '1X0X', action: 'QOS High' },
  { id: 3, pattern: 'XXXX', action: 'DEFAULT P0' },
];

interface LutPreset {
  id: string;
  label: string;
  expr: string;
  fn: (bits: number[]) => number; // bits[0]=I0 .. bits[5]=I5
}

const LUT_PRESETS: LutPreset[] = [
  {
    id: 'mux4',
    label: '4:1 MUX (I0..I3, sel I4,I5)',
    expr: 'O6 = bits[ (I5<<1) | I4 ]',
    fn: (b) => b[(b[5] << 1) | b[4]],
  },
  {
    id: 'parity6',
    label: '6-Input Even Parity',
    expr: 'O6 = !(I0^I1^I2^I3^I4^I5)',
    fn: (b) => ((b[0] ^ b[1] ^ b[2] ^ b[3] ^ b[4] ^ b[5]) === 0 ? 1 : 0),
  },
  {
    id: 'maj5',
    label: '5-Input Majority (I0..I4)',
    expr: 'O6 = (popcount(I0..I4) >= 3)',
    fn: (b) => (b[0] + b[1] + b[2] + b[3] + b[4] >= 3 ? 1 : 0),
  },
  {
    id: 'and6',
    label: '6-Input AND Gate',
    expr: 'O6 = I0 & I1 & I2 & I3 & I4 & I5',
    fn: (b) => (b[0] & b[1] & b[2] & b[3] & b[4] & b[5] ? 1 : 0),
  },
];

export function SramTcamLut6FpgaLab() {
  const [mode, setMode] = useState<LabMode>('tcam');

  // TCAM state
  const [rules, setRules] = useState<TcamRule[]>(INITIAL_RULES);
  const [searchKey, setSearchKey] = useState('1100');

  const matches = useMemo(() => {
    return rules.map((r) => {
      for (let i = 0; i < 4; i++) {
        const p = r.pattern[i];
        const k = searchKey[i] ?? '0';
        if (p !== 'X' && p !== k) return false;
      }
      return true;
    });
  }, [rules, searchKey]);

  const winnerIdx = matches.findIndex(Boolean);

  const cycleChar = (ruleId: number, pos: number) => {
    const order = ['0', '1', 'X'];
    setRules((prev) =>
      prev.map((r) => {
        if (r.id !== ruleId) return r;
        const cur = r.pattern[pos];
        const next = order[(order.indexOf(cur) + 1) % order.length];
        const arr = r.pattern.split('');
        arr[pos] = next;
        return { ...r, pattern: arr.join('') };
      })
    );
  };

  const toggleKeyBit = (pos: number) => {
    const arr = searchKey.split('');
    arr[pos] = arr[pos] === '1' ? '0' : '1';
    setSearchKey(arr.join(''));
  };

  // LUT-6 state
  const [presetId, setPresetId] = useState('mux4');
  const [inputs, setInputs] = useState<number[]>([1, 0, 1, 1, 0, 1]); // I0..I5

  const preset = LUT_PRESETS.find((p) => p.id === presetId) ?? LUT_PRESETS[0];

  const initBits = useMemo(() => {
    const arr: number[] = [];
    for (let idx = 0; idx < 64; idx++) {
      const b = [
        (idx >> 0) & 1,
        (idx >> 1) & 1,
        (idx >> 2) & 1,
        (idx >> 3) & 1,
        (idx >> 4) & 1,
        (idx >> 5) & 1,
      ];
      arr.push(preset.fn(b));
    }
    return arr;
  }, [preset]);

  const addrIndex =
    (inputs[0] << 0) |
    (inputs[1] << 1) |
    (inputs[2] << 2) |
    (inputs[3] << 3) |
    (inputs[4] << 4) |
    (inputs[5] << 5);

  const outputBit = initBits[addrIndex];

  const initHex = useMemo(() => {
    let hex = '';
    for (let nib = 15; nib >= 0; nib--) {
      let val = 0;
      for (let bit = 0; bit < 4; bit++) {
        val |= initBits[nib * 4 + bit] << bit;
      }
      hex += val.toString(16).toUpperCase();
    }
    return `64'h${hex}`;
  }, [initBits]);

  return (
    <CustomLab
      title="TCAM Parallel Classifier & FPGA LUT-6 INIT Lab"
      badge="Memory & Fabric Lab"
      actions={
        <div style={{ display: 'flex', gap: 6 }}>
          <button
            type="button"
            className={`step-btn ${mode === 'tcam' ? 'active' : ''}`}
            onClick={() => setMode('tcam')}
          >
            <Search size={13} /> TCAM Match
          </button>
          <button
            type="button"
            className={`step-btn ${mode === 'lut6' ? 'active' : ''}`}
            onClick={() => setMode('lut6')}
          >
            <Cpu size={13} /> LUT-6 INIT
          </button>
        </div>
      }
    >
      {mode === 'tcam' ? (
        <div style={{ display: 'grid', gap: 12 }}>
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
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 700 }}>Search Key (4-bit):</span>
              {[0, 1, 2, 3].map((pos) => (
                <button
                  key={pos}
                  type="button"
                  className="step-btn active mono"
                  style={{ width: 32, justifyContent: 'center', fontWeight: 800 }}
                  onClick={() => toggleKeyBit(pos)}
                >
                  {searchKey[pos]}
                </button>
              ))}
              <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>click bits to flip</span>
            </div>
            <div className="mono" style={{ fontSize: '0.78rem', fontWeight: 700, color: winnerIdx >= 0 ? 'var(--ok)' : 'var(--danger)' }}>
              Priority Winner: {winnerIdx >= 0 ? `Entry #${winnerIdx} (${rules[winnerIdx].action})` : 'MISS'}
            </div>
          </div>

          <div style={{ display: 'grid', gap: 6 }}>
            {rules.map((r, idx) => {
              const matched = matches[idx];
              const isWinner = idx === winnerIdx;
              return (
                <div
                  key={r.id}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '76px 1fr 140px 110px',
                    gap: 10,
                    alignItems: 'center',
                    padding: '8px 12px',
                    borderRadius: 8,
                    border: `1.5px solid ${isWinner ? 'var(--ok)' : matched ? 'var(--accent-border)' : 'var(--border)'}`,
                    background: isWinner ? 'var(--ok-soft)' : matched ? 'var(--accent-soft)' : 'var(--bg-elevated)',
                  }}
                >
                  <span className="mono" style={{ fontSize: '0.76rem', fontWeight: 700 }}>
                    Rule #{r.id}
                  </span>
                  <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                    {r.pattern.split('').map((ch, pos) => (
                      <button
                        key={pos}
                        type="button"
                        className="mono"
                        onClick={() => cycleChar(r.id, pos)}
                        title="Click to cycle 0 / 1 / X"
                        style={{
                          width: 30,
                          height: 28,
                          borderRadius: 6,
                          fontWeight: 800,
                          fontSize: '0.82rem',
                          cursor: 'pointer',
                          border: `1px solid ${ch === 'X' ? 'var(--purple)' : 'var(--border-strong)'}`,
                          background: ch === 'X' ? 'var(--purple-soft)' : 'var(--bg-code)',
                          color: ch === 'X' ? 'var(--purple)' : 'var(--text)',
                        }}
                      >
                        {ch}
                      </button>
                    ))}
                    <span style={{ fontSize: '0.68rem', color: 'var(--text-faint)' }}>
                      (click cell: 0/1/X)
                    </span>
                  </div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>{r.action}</span>
                  <span
                    className="mono"
                    style={{
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      textAlign: 'right',
                      color: isWinner ? 'var(--ok)' : matched ? 'var(--accent)' : 'var(--text-faint)',
                    }}
                  >
                    {isWinner ? 'ML=1 ★ WIN' : matched ? 'ML=1 (masked)' : 'ML=0'}
                  </span>
                </div>
              );
            })}
          </div>

          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            All 4 match lines evaluate <strong>in parallel in 1 clock cycle</strong>; every cell consumes 2 SRAM bit-pairs + XNOR compare (≈16 transistors), explaining TCAM&apos;s high dynamic power vs. 6T SRAM.
          </div>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: 12 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
            <Layers size={14} style={{ color: 'var(--teal)' }} />
            {LUT_PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                className={`step-btn ${presetId === p.id ? 'active' : ''}`}
                style={{ fontSize: '0.72rem' }}
                onClick={() => setPresetId(p.id)}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', justifyContent: 'space-between', padding: '10px 12px', borderRadius: 8, background: 'var(--bg-subtle)', border: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 700 }}>Inputs:</span>
              {[5, 4, 3, 2, 1, 0].map((bit) => (
                <button
                  key={bit}
                  type="button"
                  className={`step-btn mono ${inputs[bit] === 1 ? 'active' : ''}`}
                  style={{ padding: '4px 8px', fontSize: '0.74rem' }}
                  onClick={() =>
                    setInputs((prev) => prev.map((v, idx) => (idx === bit ? (v ^ 1) : v)))
                  }
                >
                  I{bit}={inputs[bit]}
                </button>
              ))}
            </div>
            <div className="mono" style={{ fontSize: '0.82rem', fontWeight: 800, color: outputBit === 1 ? 'var(--ok)' : 'var(--accent)' }}>
              addr={addrIndex} → O6={outputBit}
            </div>
          </div>

          {/* 64-bit SRAM INIT Matrix */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(16, minmax(0, 1fr))', gap: 3 }}>
            {initBits.map((val, idx) => {
              const isSel = idx === addrIndex;
              return (
                <div
                  key={idx}
                  title={`INIT[${idx}] = ${val}`}
                  className="mono"
                  style={{
                    padding: '4px 0',
                    textAlign: 'center',
                    fontSize: '0.68rem',
                    fontWeight: isSel ? 800 : 500,
                    borderRadius: 4,
                    border: `1.5px solid ${isSel ? 'var(--ok)' : 'var(--border)'}`,
                    background: isSel ? 'var(--ok-soft)' : val === 1 ? 'var(--accent-soft)' : 'var(--bg-code)',
                    color: isSel ? 'var(--ok)' : val === 1 ? 'var(--accent)' : 'var(--text-faint)',
                  }}
                >
                  {val}
                </div>
              );
            })}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 8, fontSize: '0.74rem', color: 'var(--text-muted)' }}>
            <span>Equation: <span className="mono">{preset.expr}</span></span>
            <span>Bitstream <span className="mono" style={{ fontWeight: 700, color: 'var(--text)' }}>INIT = {initHex}</span></span>
          </div>
        </div>
      )}
    </CustomLab>
  );
}
