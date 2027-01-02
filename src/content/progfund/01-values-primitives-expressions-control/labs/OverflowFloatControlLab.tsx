import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { Binary, Calculator, GitBranch, RotateCcw, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'int' | 'float' | 'control';
type IntOp = 'add' | 'sub';

interface FloatPreset {
  id: string;
  label: string;
  a: number;
  b: number;
  op: '+' | '-' | 'eq';
  note: string;
}

const FLOAT_PRESETS: FloatPreset[] = [
  {
    id: '01_02',
    label: '0.1 + 0.2',
    a: 0.1,
    b: 0.2,
    op: '+',
    note: 'Neither 1/10 nor 2/10 has a finite binary expansion, so both round at bit 53. Their sum rounds slightly above 0.3.',
  },
  {
    id: 'big_1',
    label: '2^53 + 1',
    a: 9007199254740992,
    b: 1,
    op: '+',
    note: 'At 2^53, the spacing between adjacent IEEE 754 binary64 floats (1 ULP) becomes 2.0, so +1 rounds right back to 2^53!',
  },
  {
    id: 'absorb',
    label: '1e16 + 1 - 1e16',
    a: 1e16,
    b: 1,
    op: '-',
    note: 'Because 1e16 > 2^53, adding 1 vanishes completely. Floating-point addition is NOT associative.',
  },
  {
    id: 'neg_zero',
    label: '-0.0 === +0.0',
    a: -0.0,
    b: 0.0,
    op: 'eq',
    note: 'IEEE 754 defines -0.0 === +0.0 as true, even though their sign bits differ (and 1/-0.0 yields -Infinity).',
  },
  {
    id: 'nan',
    label: 'NaN === NaN',
    a: Number.NaN,
    b: Number.NaN,
    op: 'eq',
    note: 'By IEEE 754 mandate, NaN is unordered: every comparison (<, >, ===) involving NaN evaluates to false.',
  },
];

function toBits(val: number, width: number): string {
  const mask = (1 << width) - 1;
  return ((val & mask) >>> 0).toString(2).padStart(width, '0');
}

function getFloat64Bits(num: number): { sign: string; exp: string; frac: string; expVal: number; hex: string } {
  const buf = new ArrayBuffer(8);
  const dv = new DataView(buf);
  dv.setFloat64(0, num, false);
  const hi = dv.getUint32(0, false);
  const lo = dv.getUint32(4, false);
  const bits = hi.toString(2).padStart(32, '0') + lo.toString(2).padStart(32, '0');
  const sign = bits.slice(0, 1);
  const exp = bits.slice(1, 12);
  const frac = bits.slice(12);
  const rawExp = parseInt(exp, 2);
  const expVal = rawExp === 0 ? -1022 : rawExp === 2047 ? Infinity : rawExp - 1023;
  const hex = '0x' + hi.toString(16).padStart(8, '0') + lo.toString(16).padStart(8, '0');
  return { sign, exp, frac, expVal, hex };
}

function toSigned8(n: number): number {
  const w = n & 0xff;
  return w >= 128 ? w - 256 : w;
}

function toUnsigned8(n: number): number {
  return n & 0xff;
}

interface LoopStep {
  iter: number;
  lo: number;
  hi: number;
  mid: number | null;
  val: number | null;
  invariantHolds: boolean;
  note: string;
}

const BS_ARRAY = [4, 9, 15, 22, 31, 47, 58, 72];

function buildBinarySearchSteps(target: number): LoopStep[] {
  const steps: LoopStep[] = [];
  let lo = 0;
  let hi = BS_ARRAY.length; // half-open [lo, hi)
  const targetIdx = BS_ARRAY.indexOf(target);
  steps.push({
    iter: 0,
    lo,
    hi,
    mid: null,
    val: null,
    invariantHolds: targetIdx === -1 || (lo <= targetIdx && targetIdx < hi),
    note: `Init: half-open interval [${lo}, ${hi}) covers all ${BS_ARRAY.length} elements.`,
  });
  let iter = 1;
  while (lo < hi && iter <= 6) {
    const mid = lo + Math.floor((hi - lo) / 2);
    const val = BS_ARRAY[mid];
    if (val === target) {
      steps.push({
        iter,
        lo,
        hi,
        mid,
        val,
        invariantHolds: true,
        note: `Found! arr[${mid}] == ${target}. Safe midpoint formula avoided overflow.`,
      });
      return steps;
    }
    if (val < target) {
      lo = mid + 1;
      steps.push({
        iter,
        lo,
        hi,
        mid,
        val,
        invariantHolds: targetIdx === -1 || (lo <= targetIdx && targetIdx < hi),
        note: `arr[${mid}]=${val} < ${target}: discard left half → new interval [${lo}, ${hi}).`,
      });
    } else {
      hi = mid;
      steps.push({
        iter,
        lo,
        hi,
        mid,
        val,
        invariantHolds: targetIdx === -1 || (lo <= targetIdx && targetIdx < hi),
        note: `arr[${mid}]=${val} > ${target}: discard right half → new interval [${lo}, ${hi}).`,
      });
    }
    iter += 1;
  }
  steps.push({
    iter,
    lo,
    hi,
    mid: null,
    val: null,
    invariantHolds: targetIdx === -1,
    note: `Terminated: lo == hi == ${lo}. Interval is empty, so ${target} is absent.`,
  });
  return steps;
}

export function OverflowFloatControlLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('int');
  const stageRef = useRef<HTMLDivElement>(null);

  // Integer tab state
  const [signedMode, setSignedMode] = useState(true);
  const [op, setOp] = useState<IntOp>('add');
  const [aInt, setAInt] = useState(110);
  const [bInt, setBInt] = useState(40);

  // Float tab state
  const [presetId, setPresetId] = useState('01_02');

  // Control/loop tab state
  const [ptrValid, setPtrValid] = useState(true);
  const [denomNonZero, setDenomNonZero] = useState(false);
  const [targetVal, setTargetVal] = useState(47);
  const [bsStep, setBsStep] = useState(0);

  const intCalc = useMemo(() => {
    const rawA = signedMode ? toSigned8(aInt) : toUnsigned8(aInt);
    const rawB = signedMode ? toSigned8(bInt) : toUnsigned8(bInt);
    const mathRes = op === 'add' ? rawA + rawB : rawA - rawB;
    const wrappedBits = op === 'add' ? toUnsigned8(rawA + rawB) : toUnsigned8(rawA - rawB);
    const wrappedVal = signedMode ? toSigned8(wrappedBits) : wrappedBits;
    const overflow = signedMode ? mathRes < -128 || mathRes > 127 : mathRes < 0 || mathRes > 255;
    const carry = op === 'add' ? toUnsigned8(rawA) + toUnsigned8(rawB) > 255 : toUnsigned8(rawA) < toUnsigned8(rawB);
    const satVal = signedMode
      ? Math.max(-128, Math.min(127, mathRes))
      : Math.max(0, Math.min(255, mathRes));
    return {
      rawA,
      rawB,
      mathRes,
      wrappedVal,
      satVal,
      overflow,
      carry,
      aBits: toBits(rawA, 8),
      bBits: toBits(rawB, 8),
      rBits: toBits(wrappedBits, 8),
    };
  }, [aInt, bInt, op, signedMode]);

  const activePreset = FLOAT_PRESETS.find((p) => p.id === presetId) ?? FLOAT_PRESETS[0];
  const floatResult = useMemo(() => {
    if (activePreset.op === '+') return activePreset.a + activePreset.b;
    if (activePreset.op === '-') return activePreset.a + activePreset.b - activePreset.a;
    return activePreset.a === activePreset.b ? 1 : 0;
  }, [activePreset]);
  const fBits = useMemo(
    () => getFloat64Bits(activePreset.op === 'eq' ? activePreset.a : floatResult),
    [activePreset, floatResult]
  );

  const bsSteps = useMemo(() => buildBinarySearchSteps(targetVal), [targetVal]);
  const curBs = bsSteps[Math.min(bsStep, bsSteps.length - 1)] ?? bsSteps[0];

  useEffect(() => {
    setBsStep(0);
  }, [targetVal]);

  useEffect(() => {
    if (reducedMotion || !stageRef.current) return;
    gsap.fromTo(
      stageRef.current,
      { opacity: 0.72, y: 6 },
      { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out', overwrite: 'auto' }
    );
  }, [tab, reducedMotion]);

  const resetAll = () => {
    setSignedMode(true);
    setOp('add');
    setAInt(110);
    setBInt(40);
    setPresetId('01_02');
    setPtrValid(true);
    setDenomNonZero(false);
    setTargetVal(47);
    setBsStep(0);
  };

  return (
    <CustomLab
      title="Overflow, IEEE 754 & Loop-Invariant Lab"
      badge="Interactive Lab"
      actions={
        <button type="button" className="step-btn" onClick={resetAll}>
          <RotateCcw size={13} /> Reset
        </button>
      }
    >
      <div className="step-pills">
        <button
          type="button"
          className={`step-pill ${tab === 'int' ? 'active' : ''}`}
          onClick={() => setTab('int')}
        >
          <Binary size={13} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 5 }} />
          1. 8-Bit Overflow
        </button>
        <button
          type="button"
          className={`step-pill ${tab === 'float' ? 'active' : ''}`}
          onClick={() => setTab('float')}
        >
          <Calculator size={13} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 5 }} />
          2. IEEE 754 Bits
        </button>
        <button
          type="button"
          className={`step-pill ${tab === 'control' ? 'active' : ''}`}
          onClick={() => setTab('control')}
        >
          <GitBranch size={13} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 5 }} />
          3. Short-Circuit &amp; Invariant
        </button>
      </div>

      <div ref={stageRef}>
        {tab === 'int' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <div className={`lab-banner ${intCalc.overflow ? 'lab-banner--danger' : 'lab-banner--ok'}`}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', fontWeight: 650 }}>
                {intCalc.overflow ? (
                  <>
                    <AlertTriangle size={15} style={{ color: 'var(--danger)' }} />
                    <span>
                      {signedMode
                        ? 'Signed Overflow! UB in C/C++, traps in Rust debug, wraps in two’s complement hardware.'
                        : 'Unsigned Wraparound (mod 256): well-defined in C, C++, Go & Rust wrapping arithmetic.'}
                    </span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 size={15} style={{ color: 'var(--ok)' }} />
                    <span>Exact fit inside 8-bit {signedMode ? 'int8 [-128, 127]' : 'uint8 [0, 255]'}.</span>
                  </>
                )}
              </div>
              <div className="prim-controls">
                <button
                  type="button"
                  className={`step-btn ${signedMode ? 'active' : ''}`}
                  onClick={() => setSignedMode(true)}
                >
                  int8 (signed)
                </button>
                <button
                  type="button"
                  className={`step-btn ${!signedMode ? 'active' : ''}`}
                  onClick={() => setSignedMode(false)}
                >
                  uint8 (unsigned)
                </button>
                <button
                  type="button"
                  className={`step-btn ${op === 'add' ? 'active' : ''}`}
                  onClick={() => setOp('add')}
                >
                  a + b
                </button>
                <button
                  type="button"
                  className={`step-btn ${op === 'sub' ? 'active' : ''}`}
                  onClick={() => setOp('sub')}
                >
                  a − b
                </button>
              </div>
            </div>

            <div className="lab-grid-2">
              <div className="panel-box">
                <p className="panel-box-title">Operands</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                  <label className="slider-control">
                    <span className="kv-row">
                      <span>Operand a</span>
                      <span className="mono">{intCalc.rawA} ({intCalc.aBits})</span>
                    </span>
                    <input
                      type="range"
                      min={signedMode ? -128 : 0}
                      max={signedMode ? 127 : 255}
                      value={signedMode ? Math.max(-128, Math.min(127, intCalc.rawA)) : intCalc.rawA}
                      onChange={(e) => setAInt(Number(e.target.value))}
                    />
                  </label>
                  <label className="slider-control">
                    <span className="kv-row">
                      <span>Operand b</span>
                      <span className="mono">{intCalc.rawB} ({intCalc.bBits})</span>
                    </span>
                    <input
                      type="range"
                      min={signedMode ? -128 : 0}
                      max={signedMode ? 127 : 255}
                      value={signedMode ? Math.max(-128, Math.min(127, intCalc.rawB)) : intCalc.rawB}
                      onChange={(e) => setBInt(Number(e.target.value))}
                    />
                  </label>
                  <div className="prim-controls">
                    <button type="button" className="step-btn" onClick={() => { setSignedMode(true); setOp('add'); setAInt(127); setBInt(1); }}>
                      INT8_MAX + 1
                    </button>
                    <button type="button" className="step-btn" onClick={() => { setSignedMode(true); setOp('sub'); setAInt(-128); setBInt(1); }}>
                      INT8_MIN − 1
                    </button>
                    <button type="button" className="step-btn" onClick={() => { setSignedMode(false); setOp('sub'); setAInt(0); setBInt(1); }}>
                      0u − 1u
                    </button>
                  </div>
                </div>
              </div>

              <div className="panel-box">
                <p className="panel-box-title">Semantics Comparison</p>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>True math (ℤ)</span>
                    <strong className="mono">{intCalc.mathRes}</strong>
                  </div>
                  <div className="kv-row">
                    <span>8-bit hardware result</span>
                    <strong className="mono">{intCalc.wrappedVal} ({intCalc.rBits})</strong>
                  </div>
                  <div className="kv-row">
                    <span>Saturating arithmetic</span>
                    <strong className="mono">{intCalc.satVal}</strong>
                  </div>
                  <div className="kv-row">
                    <span>Checked arithmetic</span>
                    <strong className="mono" style={{ color: intCalc.overflow ? 'var(--danger)' : 'var(--ok)' }}>
                      {intCalc.overflow ? 'None / Error' : `Some(${intCalc.wrappedVal})`}
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>CPU flags</span>
                    <span className="mono">
                      OF={intCalc.overflow && signedMode ? 1 : 0} · CF={intCalc.carry ? 1 : 0}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* 8-bit visual strip */}
            <div className="panel-box">
              <p className="panel-box-title">8-Bit Result Register (MSB Left → LSB Right)</p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, minmax(0, 1fr))', gap: '0.35rem' }}>
                {intCalc.rBits.split('').map((bit, idx) => {
                  const weight = idx === 0 && signedMode ? -128 : 1 << (7 - idx);
                  const isSign = idx === 0 && signedMode;
                  return (
                    <div
                      key={idx}
                      style={{
                        border: `1px solid ${isSign ? 'var(--danger-border)' : bit === '1' ? 'var(--accent-border)' : 'var(--border)'}`,
                        background: isSign ? 'var(--danger-soft)' : bit === '1' ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                        borderRadius: 'var(--radius-xs)',
                        padding: '0.45rem 0.25rem',
                        textAlign: 'center',
                      }}
                    >
                      <div style={{ fontSize: '0.68rem', color: 'var(--text-faint)' }}>b{7 - idx}</div>
                      <div className="mono" style={{ fontSize: '1.05rem', fontWeight: 700 }}>{bit}</div>
                      <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
                        {weight > 0 ? `+${weight}` : weight}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {tab === 'float' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <div className="step-pills">
              {FLOAT_PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className={`step-pill ${presetId === p.id ? 'active' : ''}`}
                  onClick={() => setPresetId(p.id)}
                >
                  {p.label}
                </button>
              ))}
            </div>

            <div className="lab-banner lab-banner--warn">
              <span style={{ fontSize: '0.85rem' }}>
                <strong>Result:</strong>{' '}
                <span className="mono">
                  {activePreset.op === 'eq'
                    ? String(activePreset.a === activePreset.b)
                    : activePreset.op === '+'
                      ? (activePreset.a + activePreset.b).toPrecision(17)
                      : (activePreset.a + activePreset.b - activePreset.a).toPrecision(17)}
                </span>
              </span>
              <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                binary64 hex: {fBits.hex}
              </span>
            </div>

            <div className="panel-box">
              <p className="panel-box-title">
                IEEE 754 Binary64 Layout ({activePreset.op === 'eq' ? String(activePreset.a) : String(floatResult)})
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'stretch' }}>
                <div style={{ flex: '0 0 auto', padding: '0.5rem 0.65rem', borderRadius: 6, background: 'var(--danger-soft)', border: '1px solid var(--danger-border)' }}>
                  <div style={{ fontSize: '0.68rem', fontWeight: 700, color: 'var(--danger)' }}>SIGN [63]</div>
                  <div className="mono" style={{ fontSize: '0.95rem', fontWeight: 700 }}>{fBits.sign}</div>
                </div>
                <div style={{ flex: '1 1 160px', minWidth: 0, padding: '0.5rem 0.65rem', borderRadius: 6, background: 'var(--warn-soft)', border: '1px solid var(--warn-border)' }}>
                  <div style={{ fontSize: '0.68rem', fontWeight: 700, color: 'var(--warn)' }}>
                    EXPONENT [62:52] (bias 1023 → 2^{String(fBits.expVal)})
                  </div>
                  <div className="mono" style={{ fontSize: '0.88rem', fontWeight: 650, wordBreak: 'break-all' }}>{fBits.exp}</div>
                </div>
                <div style={{ flex: '3 1 280px', minWidth: 0, padding: '0.5rem 0.65rem', borderRadius: 6, background: 'var(--accent-soft)', border: '1px solid var(--accent-border)' }}>
                  <div style={{ fontSize: '0.68rem', fontWeight: 700, color: 'var(--accent)' }}>
                    FRACTION / MANTISSA [51:0] (implicit leading 1. for normal numbers)
                  </div>
                  <div className="mono" style={{ fontSize: '0.76rem', fontWeight: 600, wordBreak: 'break-all' }}>{fBits.frac}</div>
                </div>
              </div>
              <p style={{ margin: '0.65rem 0 0', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                {activePreset.note}
              </p>
            </div>
          </div>
        )}

        {tab === 'control' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <div className="lab-grid-2">
              <div className="panel-box">
                <p className="panel-box-title">Short-Circuit Guard Simulator</p>
                <div className="kv-list">
                  <div className="mono" style={{ fontSize: '0.8rem', padding: '0.45rem', background: 'var(--bg-code)', borderRadius: 6, border: '1px solid var(--border)' }}>
                    if (ptr != null &amp;&amp; denom != 0 &amp;&amp; 100 / denom &gt; 5)
                  </div>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                    <input type="checkbox" checked={ptrValid} onChange={(e) => setPtrValid(e.target.checked)} />
                    <span>ptr != null ({String(ptrValid)})</span>
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                    <input type="checkbox" checked={denomNonZero} onChange={(e) => setDenomNonZero(e.target.checked)} />
                    <span>denom != 0 ({String(denomNonZero)})</span>
                  </label>
                  <div className="kv-row" style={{ marginTop: '0.2rem' }}>
                    <span>Right-hand division evaluated?</span>
                    <strong style={{ color: ptrValid && denomNonZero ? 'var(--ok)' : 'var(--warn)' }}>
                      {ptrValid && denomNonZero ? 'YES (safe)' : 'NO (short-circuited!)'}
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>With eager &amp; operator:</span>
                    <strong style={{ color: denomNonZero ? 'var(--ok)' : 'var(--danger)' }}>
                      {denomNonZero ? 'Runs safely' : 'CRASH: div-by-zero!'}
                    </strong>
                  </div>
                </div>
              </div>

              <div className="panel-box">
                <p className="panel-box-title">Binary Search Loop Invariant</p>
                <div className="prim-controls" style={{ marginBottom: '0.55rem' }}>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Target:</span>
                  {[9, 47, 50, 72].map((t) => (
                    <button
                      key={t}
                      type="button"
                      className={`step-btn ${targetVal === t ? 'active' : ''}`}
                      onClick={() => setTargetVal(t)}
                    >
                      {t}
                    </button>
                  ))}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, minmax(0, 1fr))', gap: '0.25rem', marginBottom: '0.55rem' }}>
                  {BS_ARRAY.map((v, i) => {
                    const inRange = i >= curBs.lo && i < curBs.hi;
                    const isMid = curBs.mid === i;
                    return (
                      <div
                        key={i}
                        style={{
                          padding: '0.35rem 0.15rem',
                          textAlign: 'center',
                          borderRadius: 5,
                          border: `1.5px solid ${isMid ? 'var(--accent)' : inRange ? 'var(--ok-border)' : 'var(--border)'}`,
                          background: isMid ? 'var(--accent-soft)' : inRange ? 'var(--ok-soft)' : 'var(--bg-subtle)',
                          opacity: inRange || isMid ? 1 : 0.42,
                        }}
                      >
                        <div style={{ fontSize: '0.62rem', color: 'var(--text-faint)' }}>[{i}]</div>
                        <div className="mono" style={{ fontSize: '0.82rem', fontWeight: 700 }}>{v}</div>
                      </div>
                    );
                  })}
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                  {curBs.note}
                </div>
                <div className="prim-controls">
                  <button type="button" className="step-btn" disabled={bsStep === 0} onClick={() => setBsStep((s) => Math.max(0, s - 1))}>
                    Prev
                  </button>
                  <span className="slide-counter">{bsStep + 1} / {bsSteps.length}</span>
                  <button type="button" className="step-btn primary" disabled={bsStep >= bsSteps.length - 1} onClick={() => setBsStep((s) => Math.min(bsSteps.length - 1, s + 1))}>
                    Step
                  </button>
                  <span className="mono" style={{ fontSize: '0.74rem', marginLeft: 'auto', color: curBs.invariantHolds ? 'var(--ok)' : 'var(--danger)' }}>
                    Inv: {curBs.invariantHolds ? 'HOLD' : 'FAIL'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </CustomLab>
  );
}
