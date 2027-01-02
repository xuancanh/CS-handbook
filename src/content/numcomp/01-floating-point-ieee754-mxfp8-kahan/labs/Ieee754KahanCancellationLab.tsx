import { useMemo, useState } from 'react';
import { Binary, Calculator, RotateCcw, Zap } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

interface FormatSpec {
  id: 'fp32' | 'fp16' | 'bf16' | 'fp8_e4m3' | 'fp8_e5m2';
  label: string;
  expBits: number;
  mantBits: number;
  bias: number;
  hasInf: boolean;
  nanStyle: 'ieee' | 'all_ones';
  desc: string;
}

const FORMATS: FormatSpec[] = [
  {
    id: 'fp32',
    label: 'FP32',
    expBits: 8,
    mantBits: 23,
    bias: 127,
    hasInf: true,
    nanStyle: 'ieee',
    desc: 'IEEE 754 binary32 (24 bits significand)',
  },
  {
    id: 'fp16',
    label: 'FP16',
    expBits: 5,
    mantBits: 10,
    bias: 15,
    hasInf: true,
    nanStyle: 'ieee',
    desc: 'IEEE 754 binary16 (narrow range, 11 bits sig)',
  },
  {
    id: 'bf16',
    label: 'BF16',
    expBits: 8,
    mantBits: 7,
    bias: 127,
    hasInf: true,
    nanStyle: 'ieee',
    desc: 'Brain Float16 (FP32 range, 8 bits sig)',
  },
  {
    id: 'fp8_e4m3',
    label: 'FP8 E4M3',
    expBits: 4,
    mantBits: 3,
    bias: 7,
    hasInf: false,
    nanStyle: 'all_ones',
    desc: 'OCP FP8 E4M3fn (no Inf, max 448, 1 NaN)',
  },
  {
    id: 'fp8_e5m2',
    label: 'FP8 E5M2',
    expBits: 5,
    mantBits: 2,
    bias: 15,
    hasInf: true,
    nanStyle: 'ieee',
    desc: 'OCP FP8 E5M2 (FP16 range, max 57344)',
  },
];

interface EncodedFloat {
  sign: number;
  exp: number;
  mant: number;
  value: number;
  kind: 'zero' | 'subnormal' | 'normal' | 'inf' | 'nan';
  ulp: number;
  absErr: number;
  relErr: number;
  signStr: string;
  expStr: string;
  mantStr: string;
}

function encodeFloat(input: number, fmt: FormatSpec, ftz: boolean): EncodedFloat {
  const maxExp = (1 << fmt.expBits) - 1;
  const maxMant = (1 << fmt.mantBits) - 1;
  const pad = (n: number, w: number) => n.toString(2).padStart(w, '0');

  if (Number.isNaN(input)) {
    const exp = maxExp;
    const mant = fmt.nanStyle === 'all_ones' ? maxMant : 1;
    return {
      sign: 0,
      exp,
      mant,
      value: NaN,
      kind: 'nan',
      ulp: NaN,
      absErr: NaN,
      relErr: NaN,
      signStr: '0',
      expStr: pad(exp, fmt.expBits),
      mantStr: pad(mant, fmt.mantBits),
    };
  }

  const sign = input < 0 || Object.is(input, -0) ? 1 : 0;
  const absX = Math.abs(input);

  if (absX === 0) {
    return {
      sign,
      exp: 0,
      mant: 0,
      value: sign ? -0 : 0,
      kind: 'zero',
      ulp: Math.pow(2, 1 - fmt.bias - fmt.mantBits),
      absErr: 0,
      relErr: 0,
      signStr: String(sign),
      expStr: pad(0, fmt.expBits),
      mantStr: pad(0, fmt.mantBits),
    };
  }

  const minNormal = Math.pow(2, 1 - fmt.bias);
  const subStep = Math.pow(2, 1 - fmt.bias - fmt.mantBits);
  const maxNormal =
    fmt.hasInf
      ? (2 - Math.pow(2, -fmt.mantBits)) * Math.pow(2, maxExp - 1 - fmt.bias)
      : (2 - 2 * Math.pow(2, -fmt.mantBits)) * Math.pow(2, maxExp - fmt.bias);

  if (!Number.isFinite(absX) || absX > maxNormal) {
    if (fmt.hasInf) {
      return {
        sign,
        exp: maxExp,
        mant: 0,
        value: sign ? -Infinity : Infinity,
        kind: 'inf',
        ulp: Infinity,
        absErr: Infinity,
        relErr: Infinity,
        signStr: String(sign),
        expStr: pad(maxExp, fmt.expBits),
        mantStr: pad(0, fmt.mantBits),
      };
    }
    const clampedMant = maxMant - 1;
    const val = (sign ? -1 : 1) * maxNormal;
    return {
      sign,
      exp: maxExp,
      mant: clampedMant,
      value: val,
      kind: 'normal',
      ulp: Math.pow(2, maxExp - fmt.bias - fmt.mantBits),
      absErr: Math.abs(val - input),
      relErr: Math.abs(val - input) / absX,
      signStr: String(sign),
      expStr: pad(maxExp, fmt.expBits),
      mantStr: pad(clampedMant, fmt.mantBits),
    };
  }

  if (absX < minNormal) {
    if (ftz) {
      return {
        sign,
        exp: 0,
        mant: 0,
        value: sign ? -0 : 0,
        kind: 'zero',
        ulp: minNormal,
        absErr: absX,
        relErr: 1,
        signStr: String(sign),
        expStr: pad(0, fmt.expBits),
        mantStr: pad(0, fmt.mantBits),
      };
    }
    const q = Math.round(absX / subStep);
    if (q === 0) {
      return {
        sign,
        exp: 0,
        mant: 0,
        value: sign ? -0 : 0,
        kind: 'zero',
        ulp: subStep,
        absErr: absX,
        relErr: 1,
        signStr: String(sign),
        expStr: pad(0, fmt.expBits),
        mantStr: pad(0, fmt.mantBits),
      };
    }
    if (q >= 1 << fmt.mantBits) {
      const val = (sign ? -1 : 1) * minNormal;
      return {
        sign,
        exp: 1,
        mant: 0,
        value: val,
        kind: 'normal',
        ulp: subStep,
        absErr: Math.abs(val - input),
        relErr: Math.abs(val - input) / absX,
        signStr: String(sign),
        expStr: pad(1, fmt.expBits),
        mantStr: pad(0, fmt.mantBits),
      };
    }
    const val = (sign ? -1 : 1) * q * subStep;
    return {
      sign,
      exp: 0,
      mant: q,
      value: val,
      kind: 'subnormal',
      ulp: subStep,
      absErr: Math.abs(val - input),
      relErr: Math.abs(val - input) / absX,
      signStr: String(sign),
      expStr: pad(0, fmt.expBits),
      mantStr: pad(q, fmt.mantBits),
    };
  }

  const eUnbiased = Math.floor(Math.log2(absX));
  const ulp = Math.pow(2, eUnbiased - fmt.mantBits);
  const scaled = absX / Math.pow(2, eUnbiased);
  // Round-to-nearest-even in significand space
  const mantFloat = (scaled - 1) * (1 << fmt.mantBits);
  const floorM = Math.floor(mantFloat);
  const frac = mantFloat - floorM;
  let mant = floorM;
  if (frac > 0.5 || (frac === 0.5 && (floorM & 1) === 1)) {
    mant += 1;
  }

  let exp = eUnbiased + fmt.bias;
  if (mant >= 1 << fmt.mantBits) {
    mant = 0;
    exp += 1;
  }
  if ((fmt.hasInf && exp >= maxExp) || (!fmt.hasInf && exp === maxExp && mant === maxMant)) {
    if (fmt.hasInf) {
      return {
        sign,
        exp: maxExp,
        mant: 0,
        value: sign ? -Infinity : Infinity,
        kind: 'inf',
        ulp: Infinity,
        absErr: Infinity,
        relErr: Infinity,
        signStr: String(sign),
        expStr: pad(maxExp, fmt.expBits),
        mantStr: pad(0, fmt.mantBits),
      };
    }
    mant = maxMant - 1;
  }

  const val = (sign ? -1 : 1) * (1 + mant / (1 << fmt.mantBits)) * Math.pow(2, exp - fmt.bias);
  return {
    sign,
    exp,
    mant,
    value: val,
    kind: 'normal',
    ulp,
    absErr: Math.abs(val - input),
    relErr: Math.abs(val - input) / absX,
    signStr: String(sign),
    expStr: pad(exp, fmt.expBits),
    mantStr: pad(mant, fmt.mantBits),
  };
}

interface SumScenario {
  id: 'swamp' | 'neumaier' | 'harmonic';
  label: string;
  desc: string;
  exact: number;
  build: () => number[];
}

const SUM_SCENARIOS: SumScenario[] = [
  {
    id: 'swamp',
    label: 'Swamping: 10⁸ + 1000×(1.0) − 10⁸',
    desc: 'Large term swallows small terms in FP32; naive loses almost all increments.',
    exact: 1000,
    build: () => [1e8, ...Array.from({ length: 1000 }, () => 1.0), -1e8],
  },
  {
    id: 'neumaier',
    label: 'Kahan Trap: [1.0, 10¹⁰, 1.0, −10¹⁰]',
    desc: 'When |x| > |sum|, classic Kahan updates c incorrectly; Neumaier fixes it.',
    exact: 2,
    build: () => [1.0, 1e10, 1.0, -1e10],
  },
  {
    id: 'harmonic',
    label: 'Harmonic H(10000) in FP32',
    desc: 'Accumulating shrinking terms from large to small accumulates drift in naive sum.',
    exact: Array.from({ length: 10000 }, (_, i) => 1 / (i + 1)).reduce((a, b) => a + b, 0),
    build: () => Array.from({ length: 10000 }, (_, i) => 1 / (i + 1)),
  },
];

function fmtNum(x: number): string {
  if (Number.isNaN(x)) return 'NaN';
  if (!Number.isFinite(x)) return x > 0 ? '+Inf' : '-Inf';
  if (x === 0) return Object.is(x, -0) ? '-0.0' : '0.0';
  const a = Math.abs(x);
  if (a >= 1e-4 && a < 1e6) return Number(x.toPrecision(7)).toString();
  return x.toExponential(4);
}

export function Ieee754KahanCancellationLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<'bits' | 'sum'>('bits');
  const [fmtId, setFmtId] = useState<FormatSpec['id']>('fp16');
  const [rawInput, setRawInput] = useState<string>('0.1');
  const [ftz, setFtz] = useState<boolean>(false);

  const [scenarioId, setScenarioId] = useState<SumScenario['id']>('swamp');
  const [useDouble, setUseDouble] = useState<boolean>(false);

  const fmt = FORMATS.find((f) => f.id === fmtId) ?? FORMATS[1];
  const parsed = useMemo(() => {
    const trimmed = rawInput.trim().toLowerCase();
    if (trimmed === 'nan') return NaN;
    if (trimmed === 'inf' || trimmed === '+inf') return Infinity;
    if (trimmed === '-inf') return -Infinity;
    const n = Number(trimmed);
    return Number.isNaN(n) ? NaN : n;
  }, [rawInput]);

  const encoded = useMemo(() => encodeFloat(parsed, fmt, ftz), [parsed, fmt, ftz]);

  const sumResults = useMemo(() => {
    const sc = SUM_SCENARIOS.find((s) => s.id === scenarioId) ?? SUM_SCENARIOS[0];
    const data = sc.build();
    const q = (x: number) => (useDouble ? x : Math.fround(x));

    // Naive
    let sNaive = q(0);
    for (let i = 0; i < data.length; i++) sNaive = q(sNaive + q(data[i]));

    // Classic Kahan
    let sKahan = q(0);
    let cKahan = q(0);
    for (let i = 0; i < data.length; i++) {
      const y = q(q(data[i]) - cKahan);
      const t = q(sKahan + y);
      cKahan = q(q(t - sKahan) - y);
      sKahan = t;
    }

    // Neumaier
    let sNeum = q(0);
    let cNeum = q(0);
    for (let i = 0; i < data.length; i++) {
      const x = q(data[i]);
      const t = q(sNeum + x);
      if (Math.abs(sNeum) >= Math.abs(x)) {
        cNeum = q(cNeum + q(q(sNeum - t) + x));
      } else {
        cNeum = q(cNeum + q(q(x - t) + sNeum));
      }
      sNeum = t;
    }
    sNeum = q(sNeum + cNeum);

    const err = (v: number) => Math.abs(v - sc.exact);
    return {
      scenario: sc,
      naive: { val: sNaive, absErr: err(sNaive), relErr: err(sNaive) / Math.max(Math.abs(sc.exact), 1e-30) },
      kahan: { val: sKahan, absErr: err(sKahan), relErr: err(sKahan) / Math.max(Math.abs(sc.exact), 1e-30) },
      neumaier: { val: sNeum, absErr: err(sNeum), relErr: err(sNeum) / Math.max(Math.abs(sc.exact), 1e-30) },
    };
  }, [scenarioId, useDouble]);

  const maxBarErr = Math.max(sumResults.naive.relErr, sumResults.kahan.relErr, sumResults.neumaier.relErr, 1e-16);
  const transition = reducedMotion ? 'none' : 'width 0.25s ease';

  return (
    <CustomLab
      title="IEEE 754 Bit Inspector, FTZ Cliff & Kahan–Neumaier Arena"
      badge="Interactive Lab"
      actions={
        <div className="prim-controls">
          <button
            type="button"
            className={`step-btn ${tab === 'bits' ? 'active' : ''}`}
            onClick={() => setTab('bits')}
          >
            <Binary size={13} /> Bit &amp; FTZ Inspector
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'sum' ? 'active' : ''}`}
            onClick={() => setTab('sum')}
          >
            <Calculator size={13} /> Summation Arena
          </button>
        </div>
      }
    >
      {tab === 'bits' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center' }}>
            {FORMATS.map((f) => (
              <button
                key={f.id}
                type="button"
                className={`step-pill ${fmtId === f.id ? 'active' : ''}`}
                onClick={() => setFmtId(f.id)}
              >
                {f.label}
              </button>
            ))}
            <button
              type="button"
              className={`step-btn ${ftz ? 'danger-active' : ''}`}
              onClick={() => setFtz((v) => !v)}
              style={{ marginLeft: 'auto' }}
            >
              <Zap size={13} /> FTZ: {ftz ? 'ON (Cliff)' : 'OFF (Gradual)'}
            </button>
          </div>

          <div className="lab-grid-2">
            <div className="panel-box">
              <div className="panel-box-title">Input Value &amp; Presets</div>
              <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center', marginBottom: '0.55rem' }}>
                <input
                  type="text"
                  value={rawInput}
                  onChange={(e) => setRawInput(e.target.value)}
                  aria-label="Decimal value to encode"
                  className="mono"
                  style={{
                    flex: 1,
                    minWidth: 0,
                    padding: '0.35rem 0.55rem',
                    borderRadius: 'var(--radius-xs)',
                    border: '1px solid var(--border-strong)',
                    background: 'var(--bg-elevated)',
                    color: 'var(--text)',
                    fontSize: '0.88rem',
                  }}
                />
                <button type="button" className="step-btn" onClick={() => setRawInput('0.1')}>
                  <RotateCcw size={13} />
                </button>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
                {['0.1', '-6.625', '0.00003', '0.0078125', '448', '70000', 'NaN'].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    className="step-pill"
                    onClick={() => setRawInput(preset)}
                  >
                    {preset}
                  </button>
                ))}
              </div>
              <div style={{ marginTop: '0.55rem', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                {fmt.desc} · Bias = <span className="mono">{fmt.bias}</span>
              </div>
            </div>

            <div className="panel-box">
              <div className="panel-box-title">Decoded Metrics</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.4rem 0.7rem', fontSize: '0.82rem' }}>
                <div>
                  <div style={{ color: 'var(--text-faint)', fontSize: '0.72rem' }}>Stored Value</div>
                  <div className="mono" style={{ fontWeight: 700, color: encoded.kind === 'inf' || encoded.kind === 'nan' ? 'var(--danger)' : 'var(--text)' }}>
                    {fmtNum(encoded.value)}
                  </div>
                </div>
                <div>
                  <div style={{ color: 'var(--text-faint)', fontSize: '0.72rem' }}>Category</div>
                  <div className="mono" style={{ fontWeight: 650, color: encoded.kind === 'subnormal' ? 'var(--warn)' : encoded.kind === 'zero' && ftz && Math.abs(parsed) > 0 ? 'var(--danger)' : 'var(--ok)' }}>
                    {encoded.kind}
                    {encoded.kind === 'zero' && ftz && Math.abs(parsed) > 0 ? ' (flushed!)' : ''}
                  </div>
                </div>
                <div>
                  <div style={{ color: 'var(--text-faint)', fontSize: '0.72rem' }}>Local ULP Spacing</div>
                  <div className="mono">{fmtNum(encoded.ulp)}</div>
                </div>
                <div>
                  <div style={{ color: 'var(--text-faint)', fontSize: '0.72rem' }}>Relative Error</div>
                  <div className="mono" style={{ color: encoded.relErr > 0.05 ? 'var(--danger)' : 'var(--text)' }}>
                    {Number.isFinite(encoded.relErr) ? `${(encoded.relErr * 100).toFixed(3)}%` : String(encoded.relErr)}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="panel-box">
            <div className="panel-box-title">Bit Layout — {fmt.label} ({1 + fmt.expBits + fmt.mantBits} bits)</div>
            <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', alignItems: 'stretch' }}>
              <div style={{ padding: '0.45rem 0.6rem', borderRadius: 'var(--radius-xs)', background: 'var(--danger-soft)', border: '1px solid var(--danger-border)', textAlign: 'center' }}>
                <div style={{ fontSize: '0.68rem', color: 'var(--danger)', fontWeight: 700 }}>SIGN (1b)</div>
                <div className="mono" style={{ fontSize: '1rem', fontWeight: 700, letterSpacing: '0.08em' }}>{encoded.signStr}</div>
              </div>
              <div style={{ flex: Math.max(1, fmt.expBits), minWidth: 96, padding: '0.45rem 0.6rem', borderRadius: 'var(--radius-xs)', background: 'var(--accent-soft)', border: '1px solid var(--accent-border)', textAlign: 'center' }}>
                <div style={{ fontSize: '0.68rem', color: 'var(--accent)', fontWeight: 700 }}>
                  EXP ({fmt.expBits}b) · stored {encoded.exp} (unbiased {encoded.exp === 0 ? 1 - fmt.bias : encoded.exp - fmt.bias})
                </div>
                <div className="mono" style={{ fontSize: '1rem', fontWeight: 700, letterSpacing: '0.12em' }}>{encoded.expStr}</div>
              </div>
              <div style={{ flex: Math.max(2, fmt.mantBits), minWidth: 130, padding: '0.45rem 0.6rem', borderRadius: 'var(--radius-xs)', background: 'var(--ok-soft)', border: '1px solid var(--ok-border)', textAlign: 'center' }}>
                <div style={{ fontSize: '0.68rem', color: 'var(--ok)', fontWeight: 700 }}>
                  MANTISSA ({fmt.mantBits}b) · implicit {encoded.kind === 'normal' ? '1.' : '0.'}
                </div>
                <div className="mono" style={{ fontSize: '0.96rem', fontWeight: 700, letterSpacing: '0.08em', wordBreak: 'break-all' }}>{encoded.mantStr}</div>
              </div>
            </div>
            <div style={{ marginTop: '0.5rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
              Try <span className="mono">0.00003</span> in <strong>FP16</strong> and toggle <strong>FTZ ON/OFF</strong>: gradual underflow keeps ~9 bits of precision, whereas FTZ abruptly flushes it to exact <span className="mono">0.0</span> (100% relative error cliff).
            </div>
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', alignItems: 'center' }}>
            {SUM_SCENARIOS.map((sc) => (
              <button
                key={sc.id}
                type="button"
                className={`step-pill ${scenarioId === sc.id ? 'active' : ''}`}
                onClick={() => setScenarioId(sc.id)}
              >
                {sc.label}
              </button>
            ))}
            <button
              type="button"
              className={`step-btn ${useDouble ? 'active' : ''}`}
              onClick={() => setUseDouble((v) => !v)}
              style={{ marginLeft: 'auto' }}
            >
              Arithmetic: {useDouble ? 'FP64' : 'FP32 (Math.fround)'}
            </button>
          </div>

          <div className="panel-box">
            <div className="panel-box-title">
              {sumResults.scenario.desc}
            </div>
            <div style={{ fontSize: '0.82rem', marginBottom: '0.7rem', color: 'var(--text-muted)' }}>
              Reference exact sum: <span className="mono" style={{ color: 'var(--text)', fontWeight: 700 }}>{sumResults.scenario.exact.toPrecision(12)}</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {[
                { name: 'Naive Summation', res: sumResults.naive, color: 'var(--danger)' },
                { name: 'Classic Kahan', res: sumResults.kahan, color: 'var(--warn)' },
                { name: 'Neumaier (Improved Kahan)', res: sumResults.neumaier, color: 'var(--ok)' },
              ].map((row) => {
                const pct = row.res.relErr === 0 ? 1 : Math.min(100, Math.max(3, (row.res.relErr / maxBarErr) * 100));
                return (
                  <div key={row.name}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: '0.2rem', gap: '0.5rem', flexWrap: 'wrap' }}>
                      <strong>{row.name}</strong>
                      <span className="mono" style={{ color: 'var(--text-secondary)' }}>
                        sum = <strong>{row.res.val.toPrecision(8)}</strong> · abs err = {row.res.absErr.toExponential(2)} · rel err = {row.res.relErr.toExponential(2)}
                      </span>
                    </div>
                    <div style={{ height: 10, borderRadius: 999, background: 'var(--bg-subtle)', overflow: 'hidden', border: '1px solid var(--border)' }}>
                      <div style={{ height: '100%', width: `${pct}%`, background: row.color, borderRadius: 999, transition }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Switch to <strong>Kahan Trap</strong> in FP32 to see classic Kahan output <span className="mono">0</span> (100% wrong!) while <strong>Neumaier</strong> recovers exact <span className="mono">2</span>.
          </div>
        </div>
      )}
    </CustomLab>
  );
}
