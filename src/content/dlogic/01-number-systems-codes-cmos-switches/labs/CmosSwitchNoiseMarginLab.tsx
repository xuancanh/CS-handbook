import { useMemo, useState } from 'react';
import { Binary, Cpu, RotateCcw, Zap } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'cmos' | 'codes';

function toBin(n: number, bits: number): string {
  return ((n >>> 0) & ((1 << bits) - 1)).toString(2).padStart(bits, '0');
}

function toGray(n: number): number {
  return n ^ (n >> 1);
}

function hammingDistance(a: number, b: number): number {
  let x = a ^ b;
  let count = 0;
  while (x > 0) {
    count += x & 1;
    x >>= 1;
  }
  return count;
}

function toBcdString(u: number): { text: string; valid: boolean } {
  if (u > 99) {
    const h = Math.floor(u / 100);
    const t = Math.floor((u % 100) / 10);
    const o = u % 10;
    return {
      text: `${toBin(h, 4)} ${toBin(t, 4)} ${toBin(o, 4)}`,
      valid: true,
    };
  }
  const t = Math.floor(u / 10);
  const o = u % 10;
  return {
    text: `${toBin(t, 4)} ${toBin(o, 4)}`,
    valid: true,
  };
}

/**
 * First-order square-law CMOS inverter VTC solver:
 * Finds V_out(V_in) by equating |I_dp| = I_dn using a smooth channel-length modulation
 * factor lambda so output stays numerically continuous across saturation/triode regions.
 */
function solveCmosVout(vIn: number, vdd: number, vtn: number, vtpMag: number, kpOverKn: number): number {
  const lambda = 0.06;
  const idn = (vOut: number): number => {
    const vgs = vIn;
    if (vgs <= vtn) return 1e-9 * Math.exp((vgs - vtn) / 0.06);
    const vov = vgs - vtn;
    const mod = 1 + lambda * vOut;
    if (vOut < vov) return (vov * vOut - 0.5 * vOut * vOut) * mod;
    return 0.5 * vov * vov * mod;
  };
  const idp = (vOut: number): number => {
    const vsg = vdd - vIn;
    const vsd = vdd - vOut;
    if (vsg <= vtpMag) return kpOverKn * 1e-9 * Math.exp((vsg - vtpMag) / 0.06);
    const vov = vsg - vtpMag;
    const mod = 1 + lambda * vsd;
    if (vsd < vov) return kpOverKn * (vov * vsd - 0.5 * vsd * vsd) * mod;
    return kpOverKn * 0.5 * vov * vov * mod;
  };

  if (vIn <= 0.001) return vdd;
  if (vIn >= vdd - 0.001) return 0;

  let lo = 0;
  let hi = vdd;
  for (let i = 0; i < 36; i++) {
    const mid = 0.5 * (lo + hi);
    const diff = idp(mid) - idn(mid);
    if (diff > 0) lo = mid;
    else hi = mid;
  }
  return 0.5 * (lo + hi);
}

export function CmosSwitchNoiseMarginLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('cmos');

  // CMOS parameters
  const [vdd, setVdd] = useState(1.0);
  const [vtn, setVtn] = useState(0.28);
  const [vtpMag, setVtpMag] = useState(0.30);
  const [kpOverKn, setKpOverKn] = useState(1.0);
  const [alpha, setAlpha] = useState(0.20);
  const [capFf, setCapFf] = useState(20);
  const [freqGhz, setFreqGhz] = useState(2.5);
  const [leakUa, setLeakUa] = useState(2.0);

  // Codes parameters
  const [rawVal, setRawVal] = useState(0x3a); // 8-bit pattern 0..255
  const [probe4, setProbe4] = useState(5); // 4-bit Gray adjacency demo

  const cmos = useMemo(() => {
    const samples = 90;
    const pts: Array<{ vin: number; vout: number; slope: number }> = [];
    for (let i = 0; i <= samples; i++) {
      const vin = (vdd * i) / samples;
      const vout = solveCmosVout(vin, vdd, vtn, vtpMag, kpOverKn);
      pts.push({ vin, vout, slope: 0 });
    }
    for (let i = 1; i < pts.length - 1; i++) {
      const dx = pts[i + 1].vin - pts[i - 1].vin;
      pts[i].slope = dx > 0 ? (pts[i + 1].vout - pts[i - 1].vout) / dx : 0;
    }

    // Find V_IL (first index where slope <= -1), V_IH (last index where slope <= -1), and V_M (vout approx vin)
    let vilIdx = -1;
    let vihIdx = -1;
    let vmIdx = Math.floor(samples / 2);
    let bestVmDiff = Infinity;

    for (let i = 1; i < pts.length - 1; i++) {
      const vmDiff = Math.abs(pts[i].vout - pts[i].vin);
      if (vmDiff < bestVmDiff) {
        bestVmDiff = vmDiff;
        vmIdx = i;
      }
      if (pts[i].slope <= -1) {
        if (vilIdx === -1) vilIdx = i;
        vihIdx = i;
      }
    }

    const vIL = vilIdx >= 0 ? pts[vilIdx].vin : vdd * 0.45;
    const vOH = vilIdx >= 0 ? pts[vilIdx].vout : vdd;
    const vIH = vihIdx >= 0 ? pts[vihIdx].vin : vdd * 0.55;
    const vOL = vihIdx >= 0 ? pts[vihIdx].vout : 0;
    const vM = pts[vmIdx].vin;

    const nmL = Math.max(0, vIL - vOL);
    const nmH = Math.max(0, vOH - vIH);
    const minNm = Math.min(nmL, nmH);
    const nearThreshold = vdd < vtn + vtpMag;
    const degraded = minNm < 0.14 * vdd || nearThreshold;

    // Power per gate (in uW)
    const cF = capFf * 1e-15;
    const fHz = freqGhz * 1e9;
    const pDynUw = alpha * cF * vdd * vdd * fHz * 1e6;
    const pStatUw = vdd * leakUa; // V * uA = uW
    // Short-circuit estimate proportional to (Vdd - Vtn - |Vtp|)^3 when above threshold
    const vEff = Math.max(0, vdd - vtn - vtpMag);
    const pScUw = alpha * 0.08 * cF * vEff * vEff * fHz * 1e6;
    const pTotalUw = pDynUw + pStatUw + pScUw;

    return {
      pts,
      vIL,
      vIH,
      vOL,
      vOH,
      vM,
      nmL,
      nmH,
      minNm,
      nearThreshold,
      degraded,
      pDynUw,
      pStatUw,
      pScUw,
      pTotalUw,
    };
  }, [vdd, vtn, vtpMag, kpOverKn, alpha, capFf, freqGhz, leakUa]);

  const codeInfo = useMemo(() => {
    const unsigned = rawVal & 0xff;
    const signedTwos = unsigned >= 128 ? unsigned - 256 : unsigned;
    const signBit = (unsigned >> 7) & 1;
    const mag7 = unsigned & 0x7f;
    const signMag = signBit === 1 ? -mag7 : mag7;
    const gray8 = toGray(unsigned);
    const bcd = toBcdString(unsigned);
    const q44 = signedTwos / 16;
    const q44Unsigned = unsigned / 16;
    const prev4 = (probe4 + 15) & 0xf;
    const next4 = (probe4 + 1) & 0xf;
    return {
      unsigned,
      bin: toBin(unsigned, 8),
      hex: '0x' + unsigned.toString(16).toUpperCase().padStart(2, '0'),
      signedTwos,
      signMag,
      gray8,
      gray8Bin: toBin(gray8, 8),
      bcd,
      q44,
      q44Unsigned,
      prev4,
      next4,
      binDistNext: hammingDistance(probe4, next4),
      grayDistNext: hammingDistance(toGray(probe4), toGray(next4)),
      binDistPrev: hammingDistance(probe4, prev4),
      grayDistPrev: hammingDistance(toGray(probe4), toGray(prev4)),
    };
  }, [rawVal, probe4]);

  const resetAll = () => {
    setVdd(1.0);
    setVtn(0.28);
    setVtpMag(0.30);
    setKpOverKn(1.0);
    setAlpha(0.20);
    setCapFf(20);
    setFreqGhz(2.5);
    setLeakUa(2.0);
    setRawVal(0x3a);
    setProbe4(5);
  };

  // SVG coordinate helpers for VTC
  const svgW = 460;
  const svgH = 265;
  const padL = 52;
  const padR = 24;
  const padT = 20;
  const padB = 42;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;
  const xOf = (v: number) => padL + (v / vdd) * plotW;
  const yOf = (v: number) => padT + plotH - (v / vdd) * plotH;

  const vtcPath = cmos.pts
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${xOf(p.vin).toFixed(1)} ${yOf(p.vout).toFixed(1)}`)
    .join(' ');

  const transitionStyle = reducedMotion ? 'none' : 'all 0.18s ease';

  return (
    <CustomLab
      title="CMOS Noise Margin, Power & Binary Codes Lab"
      badge="Interactive Lab"
      actions={
        <>
          <button
            type="button"
            className={`step-btn ${tab === 'cmos' ? 'active' : ''}`}
            onClick={() => setTab('cmos')}
          >
            <Zap size={13} /> CMOS VTC & Power
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'codes' ? 'active' : ''}`}
            onClick={() => setTab('codes')}
          >
            <Binary size={13} /> Codes & Fixed-Point
          </button>
          <button type="button" className="step-btn" onClick={resetAll}>
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      {tab === 'cmos' ? (
        <>
          <div
            className={`lab-banner ${
              cmos.degraded ? 'lab-banner--warn' : 'lab-banner--ok'
            }`}
          >
            <div style={{ fontSize: '0.84rem' }}>
              <strong>
                {cmos.nearThreshold
                  ? 'Near-Threshold / Subthreshold Regime:'
                  : cmos.degraded
                  ? 'Narrow Noise Margin Warning:'
                  : 'Healthy Regenerative CMOS Inverter:'}
              </strong>{' '}
              Switching threshold <span className="mono">V_M = {cmos.vM.toFixed(2)} V</span> ·{' '}
              <span className="mono">NM_L = {cmos.nmL.toFixed(2)} V</span> ·{' '}
              <span className="mono">NM_H = {cmos.nmH.toFixed(2)} V</span> · Total power ={' '}
              <span className="mono">{cmos.pTotalUw.toFixed(1)} uW</span>
            </div>
            <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="step-btn"
                onClick={() => {
                  setVdd(1.0);
                  setVtn(0.28);
                  setVtpMag(0.30);
                  setKpOverKn(1.0);
                }}
              >
                Nominal 1.0 V
              </button>
              <button
                type="button"
                className="step-btn"
                onClick={() => {
                  setVdd(0.75);
                  setVtn(0.28);
                  setVtpMag(0.30);
                  setKpOverKn(2.8);
                }}
              >
                Skewed pMOS
              </button>
              <button
                type="button"
                className="step-btn"
                onClick={() => {
                  setVdd(0.50);
                  setVtn(0.28);
                  setVtpMag(0.30);
                  setKpOverKn(1.0);
                }}
              >
                Sub-threshold 0.5 V
              </button>
            </div>
          </div>

          <div className="lab-grid-2">
            <div className="panel-box" style={{ minWidth: 0 }}>
              <div className="panel-box-title">Voltage Transfer Characteristic (Vout vs. Vin)</div>
              <svg
                viewBox={`0 0 ${svgW} ${svgH}`}
                style={{ width: '100%', height: 'auto', display: 'block' }}
                role="img"
                aria-label="CMOS inverter voltage transfer characteristic showing V_IL, V_IH, V_M, and noise margin bands"
              >
                {/* Noise margin shaded bands */}
                <rect
                  x={xOf(0)}
                  y={padT}
                  width={Math.max(0, xOf(cmos.vIL) - xOf(0))}
                  height={plotH}
                  fill="var(--ok-soft)"
                  opacity={0.75}
                  style={{ transition: transitionStyle }}
                />
                <rect
                  x={xOf(cmos.vIH)}
                  y={padT}
                  width={Math.max(0, xOf(vdd) - xOf(cmos.vIH))}
                  height={plotH}
                  fill="var(--accent-soft)"
                  opacity={0.75}
                  style={{ transition: transitionStyle }}
                />

                {/* Undefined forbidden transition zone */}
                <rect
                  x={xOf(cmos.vIL)}
                  y={padT}
                  width={Math.max(0, xOf(cmos.vIH) - xOf(cmos.vIL))}
                  height={plotH}
                  fill="var(--danger-soft)"
                  opacity={0.55}
                  style={{ transition: transitionStyle }}
                />

                {/* Axes */}
                <rect
                  x={padL}
                  y={padT}
                  width={plotW}
                  height={plotH}
                  fill="none"
                  stroke="var(--border-strong)"
                  strokeWidth="1.2"
                />

                {/* Diagonal Vin = Vout */}
                <line
                  x1={xOf(0)}
                  y1={yOf(0)}
                  x2={xOf(vdd)}
                  y2={yOf(vdd)}
                  stroke="var(--text-faint)"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />

                {/* V_IL and V_IH guides */}
                <line
                  x1={xOf(cmos.vIL)}
                  y1={padT}
                  x2={xOf(cmos.vIL)}
                  y2={padT + plotH}
                  stroke="var(--ok)"
                  strokeWidth="1.2"
                  strokeDasharray="3 3"
                />
                <line
                  x1={xOf(cmos.vIH)}
                  y1={padT}
                  x2={xOf(cmos.vIH)}
                  y2={padT + plotH}
                  stroke="var(--accent)"
                  strokeWidth="1.2"
                  strokeDasharray="3 3"
                />

                {/* VTC curve */}
                <path
                  d={vtcPath}
                  fill="none"
                  stroke="var(--purple)"
                  strokeWidth="2.8"
                  strokeLinejoin="round"
                  style={{ transition: transitionStyle }}
                />

                {/* V_M dot */}
                <circle
                  cx={xOf(cmos.vM)}
                  cy={yOf(cmos.vM)}
                  r="4.5"
                  fill="var(--warn)"
                  stroke="var(--bg-elevated)"
                  strokeWidth="1.5"
                />
                <text
                  x={xOf(cmos.vM) + 8}
                  y={yOf(cmos.vM) - 6}
                  fontSize="10.5"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill="var(--warn)"
                >
                  V_M={cmos.vM.toFixed(2)}V
                </text>

                {/* Band Labels */}
                <text
                  x={xOf(cmos.vIL / 2)}
                  y={padT + plotH - 8}
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="700"
                  fill="var(--ok)"
                >
                  Logic 0
                </text>
                <text
                  x={xOf((cmos.vIH + vdd) / 2)}
                  y={padT + 14}
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="700"
                  fill="var(--accent)"
                >
                  Logic 1
                </text>

                {/* Axis labels */}
                <text x={padL - 8} y={padT + 6} textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {vdd.toFixed(2)}V
                </text>
                <text x={padL - 8} y={padT + plotH} textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  0V
                </text>
                <text x={padL} y={svgH - 18} textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  0V
                </text>
                <text x={xOf(cmos.vIL)} y={svgH - 18} textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">
                  V_IL
                </text>
                <text x={xOf(cmos.vIH)} y={svgH - 18} textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">
                  V_IH
                </text>
                <text x={padL + plotW} y={svgH - 18} textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {vdd.toFixed(2)}V
                </text>
                <text x={padL + plotW / 2} y={svgH - 4} textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text-secondary)">
                  Input Voltage (Vin)
                </text>
                <text
                  x={15}
                  y={padT + plotH / 2}
                  textAnchor="middle"
                  fontSize="10.5"
                  fontWeight="600"
                  fill="var(--text-secondary)"
                  transform={`rotate(-90 15 ${padT + plotH / 2})`}
                >
                  Output Voltage (Vout)
                </text>
              </svg>

              <div className="lab-grid-4" style={{ marginTop: '0.6rem' }}>
                <div className="panel-box" style={{ padding: '0.45rem 0.6rem' }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>V_IL / V_IH</div>
                  <div className="mono" style={{ fontSize: '0.79rem', fontWeight: 700 }}>
                    {cmos.vIL.toFixed(2)} / {cmos.vIH.toFixed(2)} V
                  </div>
                </div>
                <div className="panel-box" style={{ padding: '0.45rem 0.6rem' }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>NM_L / NM_H</div>
                  <div className="mono" style={{ fontSize: '0.79rem', fontWeight: 700, color: cmos.degraded ? 'var(--warn)' : 'var(--ok)' }}>
                    {cmos.nmL.toFixed(2)} / {cmos.nmH.toFixed(2)} V
                  </div>
                </div>
                <div className="panel-box" style={{ padding: '0.45rem 0.6rem' }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Dynamic P</div>
                  <div className="mono" style={{ fontSize: '0.79rem', fontWeight: 700, color: 'var(--accent)' }}>
                    {cmos.pDynUw.toFixed(1)} uW
                  </div>
                </div>
                <div className="panel-box" style={{ padding: '0.45rem 0.6rem' }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Leak + SC</div>
                  <div className="mono" style={{ fontSize: '0.79rem', fontWeight: 700, color: 'var(--danger)' }}>
                    {(cmos.pStatUw + cmos.pScUw).toFixed(1)} uW
                  </div>
                </div>
              </div>
            </div>

            <div className="panel-box" style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="panel-box-title">Transistor & Power Controls</div>

              <label className="slider-control">
                <div className="kv-row">
                  <span>Supply Voltage (V_DD)</span>
                  <span className="mono">{vdd.toFixed(2)} V</span>
                </div>
                <input type="range" min="0.45" max="1.80" step="0.05" value={vdd} onChange={(e) => setVdd(Number(e.target.value))} />
              </label>

              <label className="slider-control">
                <div className="kv-row">
                  <span>nMOS Threshold (V_tn)</span>
                  <span className="mono">{vtn.toFixed(2)} V</span>
                </div>
                <input type="range" min="0.15" max="0.50" step="0.01" value={vtn} onChange={(e) => setVtn(Number(e.target.value))} />
              </label>

              <label className="slider-control">
                <div className="kv-row">
                  <span>pMOS Threshold (|V_tp|)</span>
                  <span className="mono">{vtpMag.toFixed(2)} V</span>
                </div>
                <input type="range" min="0.15" max="0.50" step="0.01" value={vtpMag} onChange={(e) => setVtpMag(Number(e.target.value))} />
              </label>

              <label className="slider-control">
                <div className="kv-row">
                  <span>Strength Ratio (k_p / k_n)</span>
                  <span className="mono">{kpOverKn.toFixed(2)}x</span>
                </div>
                <input type="range" min="0.30" max="3.00" step="0.05" value={kpOverKn} onChange={(e) => setKpOverKn(Number(e.target.value))} />
              </label>

              <div className="lab-grid-2">
                <label className="slider-control">
                  <div className="kv-row">
                    <span>Activity (alpha)</span>
                    <span className="mono">{alpha.toFixed(2)}</span>
                  </div>
                  <input type="range" min="0.01" max="1.00" step="0.01" value={alpha} onChange={(e) => setAlpha(Number(e.target.value))} />
                </label>
                <label className="slider-control">
                  <div className="kv-row">
                    <span>Load Cap (C_L)</span>
                    <span className="mono">{capFf} fF</span>
                  </div>
                  <input type="range" min="5" max="100" step="5" value={capFf} onChange={(e) => setCapFf(Number(e.target.value))} />
                </label>
                <label className="slider-control">
                  <div className="kv-row">
                    <span>Clock (f)</span>
                    <span className="mono">{freqGhz.toFixed(1)} GHz</span>
                  </div>
                  <input type="range" min="0.2" max="5.0" step="0.1" value={freqGhz} onChange={(e) => setFreqGhz(Number(e.target.value))} />
                </label>
                <label className="slider-control">
                  <div className="kv-row">
                    <span>Leakage (I_leak)</span>
                    <span className="mono">{leakUa.toFixed(1)} uA</span>
                  </div>
                  <input type="range" min="0.1" max="15.0" step="0.1" value={leakUa} onChange={(e) => setLeakUa(Number(e.target.value))} />
                </label>
              </div>

              <div style={{ marginTop: '0.25rem' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '0.3rem' }}>
                  Power Breakdown ({cmos.pTotalUw.toFixed(1)} uW total per gate)
                </div>
                <div style={{ display: 'flex', height: 14, borderRadius: 6, overflow: 'hidden', border: '1px solid var(--border-strong)' }}>
                  <div
                    style={{
                      width: `${(cmos.pDynUw / Math.max(cmos.pTotalUw, 0.001)) * 100}%`,
                      background: 'var(--accent)',
                      transition: transitionStyle,
                    }}
                    title="Dynamic switching power"
                  />
                  <div
                    style={{
                      width: `${(cmos.pScUw / Math.max(cmos.pTotalUw, 0.001)) * 100}%`,
                      background: 'var(--warn)',
                      transition: transitionStyle,
                    }}
                    title="Short-circuit power"
                  />
                  <div
                    style={{
                      width: `${(cmos.pStatUw / Math.max(cmos.pTotalUw, 0.001)) * 100}%`,
                      background: 'var(--danger)',
                      transition: transitionStyle,
                    }}
                    title="Static leakage power"
                  />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                  <span style={{ color: 'var(--accent)' }}>Dynamic: {cmos.pDynUw.toFixed(1)} uW</span>
                  <span style={{ color: 'var(--warn)' }}>Short-ckt: {cmos.pScUw.toFixed(1)} uW</span>
                  <span style={{ color: 'var(--danger)' }}>Leakage: {cmos.pStatUw.toFixed(1)} uW</span>
                </div>
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="lab-grid-2">
          <div className="panel-box" style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
            <div className="panel-box-title">
              <Cpu size={12} style={{ marginRight: 5, verticalAlign: 'middle' }} />
              Interactive 8-Bit Pattern & Fixed-Point Q4.4
            </div>
            <div style={{ display: 'flex', gap: '0.35rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              {[7, 6, 5, 4, 3, 2, 1, 0].map((bit) => {
                const isOn = ((rawVal >> bit) & 1) === 1;
                const isFrac = bit < 4;
                return (
                  <button
                    key={bit}
                    type="button"
                    onClick={() => setRawVal((v) => v ^ (1 << bit))}
                    style={{
                      width: 44,
                      padding: '0.45rem 0.2rem',
                      borderRadius: 6,
                      border: `1.5px solid ${isOn ? (isFrac ? 'var(--teal)' : 'var(--accent)') : 'var(--border-strong)'}`,
                      background: isOn ? (isFrac ? 'var(--teal-soft)' : 'var(--accent-soft)') : 'var(--bg-subtle)',
                      color: isOn ? (isFrac ? 'var(--teal)' : 'var(--accent)') : 'var(--text-muted)',
                      fontFamily: 'var(--font-mono)',
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '0.1rem',
                    }}
                  >
                    <span style={{ fontSize: '0.62rem', opacity: 0.75 }}>b{bit}</span>
                    <span style={{ fontSize: '1.05rem', fontWeight: 700 }}>{isOn ? '1' : '0'}</span>
                    <span style={{ fontSize: '0.58rem', opacity: 0.75 }}>{bit >= 4 ? `2^${bit - 4}` : `2^-${4 - bit}`}</span>
                  </button>
                );
              })}
            </div>
            <label className="slider-control">
              <div className="kv-row">
                <span>Raw 8-bit integer value</span>
                <span className="mono">{codeInfo.hex} ({codeInfo.unsigned})</span>
              </div>
              <input type="range" min="0" max="255" value={rawVal} onChange={(e) => setRawVal(Number(e.target.value))} />
            </label>

            <div className="kv-list" style={{ borderTop: '1px solid var(--border)', paddingTop: '0.55rem' }}>
              <div className="kv-row">
                <span>Binary (Q4.4 split)</span>
                <span className="mono" style={{ fontWeight: 700 }}>
                  {codeInfo.bin.slice(0, 4)}.{codeInfo.bin.slice(4)}
                </span>
              </div>
              <div className="kv-row">
                <span>Unsigned integer</span>
                <span className="mono">{codeInfo.unsigned}</span>
              </div>
              <div className="kv-row">
                <span>Two&apos;s Complement (signed)</span>
                <span className="mono" style={{ color: codeInfo.signedTwos < 0 ? 'var(--purple)' : 'var(--ok)', fontWeight: 700 }}>
                  {codeInfo.signedTwos}
                </span>
              </div>
              <div className="kv-row">
                <span>Sign-Magnitude</span>
                <span className="mono">{codeInfo.signMag}</span>
              </div>
              <div className="kv-row">
                <span>Gray Code (b ^ (b &gt;&gt; 1))</span>
                <span className="mono" style={{ color: 'var(--teal)' }}>{codeInfo.gray8Bin}</span>
              </div>
              <div className="kv-row">
                <span>Decimal as BCD nibbles</span>
                <span className="mono">{codeInfo.bcd.text}</span>
              </div>
              <div className="kv-row">
                <span>Signed Q4.4 fixed-point</span>
                <span className="mono" style={{ color: 'var(--accent)', fontWeight: 700 }}>
                  {codeInfo.q44.toFixed(4)}
                </span>
              </div>
              <div className="kv-row">
                <span>Unsigned UQ4.4 fixed-point</span>
                <span className="mono">{codeInfo.q44Unsigned.toFixed(4)}</span>
              </div>
            </div>
          </div>

          <div className="panel-box" style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            <div className="panel-box-title">4-Bit Gray Code Adjacency Probe</div>
            <label className="slider-control">
              <div className="kv-row">
                <span>Step Rotary Position (0..15)</span>
                <span className="mono">{probe4}</span>
              </div>
              <input type="range" min="0" max="15" value={probe4} onChange={(e) => setProbe4(Number(e.target.value))} />
            </label>

            <div className="lab-grid-3">
              {[
                { label: `Prev (${codeInfo.prev4})`, val: codeInfo.prev4, distBin: codeInfo.binDistPrev, distGray: codeInfo.grayDistPrev },
                { label: `Current (${probe4})`, val: probe4, distBin: 0, distGray: 0 },
                { label: `Next (${codeInfo.next4})`, val: codeInfo.next4, distBin: codeInfo.binDistNext, distGray: codeInfo.grayDistNext },
              ].map((item, idx) => (
                <div
                  key={item.label}
                  className="panel-box"
                  style={{
                    padding: '0.6rem',
                    borderColor: idx === 1 ? 'var(--accent)' : 'var(--border)',
                    background: idx === 1 ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                    textAlign: 'center',
                  }}
                >
                  <div style={{ fontSize: '0.72rem', fontWeight: 600, color: 'var(--text-muted)' }}>{item.label}</div>
                  <div className="mono" style={{ fontSize: '0.88rem', fontWeight: 700, marginTop: '0.2rem' }}>
                    Bin: {toBin(item.val, 4)}
                  </div>
                  <div className="mono" style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--teal)' }}>
                    Gray: {toBin(toGray(item.val), 4)}
                  </div>
                  {idx !== 1 && (
                    <div style={{ fontSize: '0.7rem', marginTop: '0.25rem', color: 'var(--text-secondary)' }}>
                      <span style={{ color: item.distBin > 1 ? 'var(--danger)' : 'var(--ok)', fontWeight: 700 }}>
                        Δbin={item.distBin}
                      </span>{' '}
                      ·{' '}
                      <span style={{ color: 'var(--ok)', fontWeight: 700 }}>
                        Δgray={item.distGray}
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="lab-banner lab-banner--ok" style={{ fontSize: '0.8rem' }}>
              <span>
                Try stepping from <strong>7 → 8</strong>: pure binary flips all <strong>4 bits</strong>{' '}
                (<span className="mono">0111 → 1000</span>), risking a wild midpoint misread on a rotary sensor,
                whereas Gray code flips exactly <strong>1 bit</strong> (<span className="mono">0100 → 1100</span>).
              </span>
            </div>
          </div>
        </div>
      )}
    </CustomLab>
  );
}
