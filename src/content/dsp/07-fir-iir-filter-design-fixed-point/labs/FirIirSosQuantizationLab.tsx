import { useMemo, useState } from 'react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

interface Complex {
  re: number;
  im: number;
}

function cMul(a: Complex, b: Complex): Complex {
  return { re: a.re * b.re - a.im * b.im, im: a.re * b.im + a.im * b.re };
}

function cAdd(a: Complex, b: Complex): Complex {
  return { re: a.re + b.re, im: a.im + b.im };
}

// 4th-order Butterworth-like narrowband low-pass poles (fc = 0.08 * fs)
// Paired conjugate poles give sharp sensitivity demonstration in Direct Form!
const TRUE_POLES: Complex[] = [
  { re: 0.875, im: 0.345 },
  { re: 0.875, im: -0.345 },
  { re: 0.815, im: 0.165 },
  { re: 0.815, im: -0.165 },
];

function expandPolyFromRoots(roots: Complex[]): number[] {
  let poly: Complex[] = [{ re: 1, im: 0 }];
  for (const r of roots) {
    const next: Complex[] = new Array(poly.length + 1).fill(null).map(() => ({ re: 0, im: 0 }));
    for (let i = 0; i < poly.length; i++) {
      next[i] = cAdd(next[i], poly[i]);
      next[i + 1] = cAdd(next[i + 1], cMul(poly[i], { re: -r.re, im: -r.im }));
    }
    poly = next;
  }
  return poly.map((c) => c.re);
}

// Companion matrix + Durand-Kerner root finder for real monic degree-4 polynomial
function findRootsReal(coeffs: number[]): Complex[] {
  const n = coeffs.length - 1;
  const a0 = coeffs[0];
  const p = coeffs.map((c) => c / a0);
  const evalP = (z: Complex): Complex => {
    let acc: Complex = { re: p[0], im: 0 };
    for (let i = 1; i <= n; i++) {
      acc = cAdd(cMul(acc, z), { re: p[i], im: 0 });
    }
    return acc;
  };
  let roots: Complex[] = Array.from({ length: n }, (_, k) => {
    const ang = (2 * Math.PI * k) / n + 0.37;
    return { re: 0.9 * Math.cos(ang), im: 0.9 * Math.sin(ang) };
  });
  for (let iter = 0; iter < 80; iter++) {
    let maxStep = 0;
    const next = [...roots];
    for (let i = 0; i < n; i++) {
      const zi = roots[i];
      const num = evalP(zi);
      let den: Complex = { re: 1, im: 0 };
      for (let j = 0; j < n; j++) {
        if (i === j) continue;
        den = cMul(den, { re: zi.re - roots[j].re, im: zi.im - roots[j].im });
      }
      const dMag = den.re * den.re + den.im * den.im + 1e-18;
      const step: Complex = {
        re: (num.re * den.re + num.im * den.im) / dMag,
        im: (num.im * den.re - num.re * den.im) / dMag,
      };
      next[i] = { re: zi.re - step.re, im: zi.im - step.im };
      maxStep = Math.max(maxStep, Math.hypot(step.re, step.im));
    }
    roots = next;
    if (maxStep < 1e-11) break;
  }
  return roots;
}

function quantizeFrac(x: number, fracBits: number): number {
  const scale = Math.pow(2, fracBits);
  return Math.round(x * scale) / scale;
}

function evalMagDb(denCoeffs: number[], numGain: number, numPts = 140): number[] {
  const out: number[] = [];
  for (let i = 0; i < numPts; i++) {
    const w = (i / (numPts - 1)) * Math.PI;
    // (1 + z^-1)^4 numerator for smooth lowpass response
    let num: Complex = { re: 1, im: 0 };
    const zInv: Complex = { re: Math.cos(-w), im: Math.sin(-w) };
    const onePlusZ: Complex = { re: 1 + zInv.re, im: zInv.im };
    for (let k = 0; k < 4; k++) num = cMul(num, onePlusZ);

    let den: Complex = { re: denCoeffs[0], im: 0 };
    let zPow: Complex = { re: 1, im: 0 };
    for (let k = 1; k < denCoeffs.length; k++) {
      zPow = cMul(zPow, zInv);
      den = cAdd(den, { re: denCoeffs[k] * zPow.re, im: denCoeffs[k] * zPow.im });
    }
    const mag = (Math.hypot(num.re, num.im) * numGain) / Math.max(1e-6, Math.hypot(den.re, den.im));
    out.push(Math.max(-60, Math.min(24, 20 * Math.log10(Math.max(1e-5, mag)))));
  }
  return out;
}

const FORMAT_OPTIONS = [
  { label: 'Float64', fracBits: 52, desc: '52-bit mantissa (MATLAB/SciPy)' },
  { label: 'Q31', fracBits: 31, desc: '32-bit signed fixed-point' },
  { label: 'Q15', fracBits: 15, desc: '16-bit signed fixed-point' },
  { label: 'Q11', fracBits: 11, desc: '12-bit constrained MCU' },
  { label: 'Q9', fracBits: 9, desc: '10-bit aggressive quant.' },
  { label: 'Q8', fracBits: 8, desc: '9-bit (breaks Direct Form!)' },
];

export function FirIirSosQuantizationLab() {
  const { reducedMotion } = useSlidePlayback();
  const [fracBits, setFracBits] = useState<number>(9);
  const [showTopology, setShowTopology] = useState<'both' | 'df' | 'sos'>('both');
  const [q15Input, setQ15Input] = useState<number>(0.375);

  const analysis = useMemo(() => {
    const idealDen = expandPolyFromRoots(TRUE_POLES);
    const dfDen = idealDen.map((c, idx) => (idx === 0 ? 1 : quantizeFrac(c, fracBits)));
    const dfRoots = findRootsReal(dfDen);

    // SOS: two quadratic sections [1, a1, a2]
    const sec1Ideal = expandPolyFromRoots([TRUE_POLES[0], TRUE_POLES[1]]);
    const sec2Ideal = expandPolyFromRoots([TRUE_POLES[2], TRUE_POLES[3]]);
    const sec1Q = sec1Ideal.map((c, idx) => (idx === 0 ? 1 : quantizeFrac(c, fracBits)));
    const sec2Q = sec2Ideal.map((c, idx) => (idx === 0 ? 1 : quantizeFrac(c, fracBits)));
    const sosRoots = [...findRootsReal(sec1Q), ...findRootsReal(sec2Q)];

    // Multiply two quantized quadratics back to get equivalent 4th-order denominator
    const sosDen = new Array(5).fill(0);
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        sosDen[i + j] += sec1Q[i] * sec2Q[j];
      }
    }

    const dcIdeal = idealDen.reduce((a, b) => a + b, 0);
    const gain = dcIdeal / 16;

    const dfMaxR = Math.max(...dfRoots.map((r) => Math.hypot(r.re, r.im)));
    const sosMaxR = Math.max(...sosRoots.map((r) => Math.hypot(r.re, r.im)));

    return {
      idealDen,
      dfDen,
      sosDen,
      dfRoots,
      sosRoots,
      dfMaxR,
      sosMaxR,
      dfUnstable: dfMaxR >= 1.0,
      sosUnstable: sosMaxR >= 1.0,
      magIdeal: evalMagDb(idealDen, gain),
      magDf: evalMagDb(dfDen, gain),
      magSos: evalMagDb(sosDen, gain),
      sec1Q,
      sec2Q,
    };
  }, [fracBits]);

  const toPath = (vals: number[]) =>
    vals
      .map((db, i) => {
        const x = 44 + (i / (vals.length - 1)) * 340;
        const y = 14 + ((24 - db) / 84) * 144;
        return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');

  // Q15 fixed-point encoder breakdown
  const q15Int = Math.max(-32768, Math.min(32767, Math.round(q15Input * 32768)));
  const q15Back = q15Int / 32768;
  const q15Err = q15Back - q15Input;
  const q15Hex = ((q15Int & 0xffff) >>> 0).toString(16).toUpperCase().padStart(4, '0');

  return (
    <CustomLab
      title="Direct Form vs. SOS Pole Sensitivity & Q15 Quantization Lab"
      badge="Interactive Lab"
      actions={
        <div className="step-pills">
          {(['both', 'df', 'sos'] as const).map((t) => (
            <button
              key={t}
              type="button"
              className={`step-pill ${showTopology === t ? 'active' : ''}`}
              onClick={() => setShowTopology(t)}
            >
              {t === 'both' ? 'Compare Both' : t === 'df' ? 'Direct Form Only' : 'SOS Only'}
            </button>
          ))}
        </div>
      }
    >
      <div className="panel-box">
        <div className="panel-box-title">Coefficient Word Precision (4th-Order Narrowband Low-Pass IIR)</div>
        <div className="step-pills">
          {FORMAT_OPTIONS.map((opt) => (
            <button
              key={opt.label}
              type="button"
              className={`step-pill ${fracBits === opt.fracBits ? 'active' : ''}`}
              onClick={() => setFracBits(opt.fracBits)}
            >
              {opt.label}
            </button>
          ))}
        </div>
        <div style={{ fontSize: '0.77rem', color: 'var(--text-muted)', marginTop: '0.4rem' }}>
          {FORMAT_OPTIONS.find((f) => f.fracBits === fracBits)?.desc}. Try stepping down from <strong>Q15 → Q11 → Q9 → Q8</strong> to watch Direct Form poles drift outside |z| = 1 while SOS stays stable!
        </div>
      </div>

      <div className={`lab-banner ${analysis.dfUnstable ? 'lab-banner--danger' : analysis.dfMaxR > 0.96 ? 'lab-banner--warn' : 'lab-banner--ok'}`}>
        <div className="mono" style={{ fontSize: '0.79rem' }}>
          Direct Form max |p|: <strong>{analysis.dfMaxR.toFixed(4)}</strong>{' '}
          {analysis.dfUnstable ? '(UNSTABLE!)' : '(stable)'} · SOS max |p|:{' '}
          <strong>{analysis.sosMaxR.toFixed(4)}</strong>{' '}
          {analysis.sosUnstable ? '(UNSTABLE!)' : '(stable)'}
        </div>
        <div style={{ fontSize: '0.77rem', color: 'var(--text-muted)' }}>
          Ideal max |p| = {Math.hypot(0.875, 0.345).toFixed(4)}
        </div>
      </div>

      <div className="lab-grid-2">
        <div className="panel-box" style={{ minWidth: 0 }}>
          <div className="panel-box-title">z-Plane Zoom (Unit Circle & Poles)</div>
          <svg viewBox="0 0 280 205" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="z-plane pole locations for Direct Form vs SOS">
            {/* Axes */}
            <line x1="20" y1="105" x2="260" y2="105" stroke="var(--border-strong)" strokeWidth="1" />
            <line x1="120" y1="10" x2="120" y2="195" stroke="var(--border-strong)" strokeWidth="1" />
            {/* Unit Circle centered at (120, 105) with radius 80 */}
            <circle cx="120" cy="105" r="80" fill="none" stroke="var(--text-muted)" strokeWidth="1.4" strokeDasharray="4 3" />
            <text x="204" y="101" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">|z|=1</text>
            <text x="124" y="21" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">Im(z)</text>
            <text x="242" y="118" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">Re(z)</text>

            {/* Ideal poles (gray rings) */}
            {TRUE_POLES.map((p, i) => (
              <circle
                key={`ideal-${i}`}
                cx={120 + p.re * 80}
                cy={105 - p.im * 80}
                r="5.5"
                fill="none"
                stroke="var(--text-faint)"
                strokeWidth="1.3"
              />
            ))}

            {/* SOS poles (teal dots) */}
            {(showTopology === 'both' || showTopology === 'sos') &&
              analysis.sosRoots.map((p, i) => (
                <circle
                  key={`sos-${i}`}
                  cx={120 + p.re * 80}
                  cy={105 - p.im * 80}
                  r="4"
                  fill="var(--ok)"
                  style={{ transition: reducedMotion ? 'none' : 'all 0.2s ease' }}
                />
              ))}

            {/* Direct Form poles (red crosses) */}
            {(showTopology === 'both' || showTopology === 'df') &&
              analysis.dfRoots.map((p, i) => {
                const cx = 120 + p.re * 80;
                const cy = 105 - p.im * 80;
                return (
                  <g key={`df-${i}`}>
                    <line x1={cx - 4.5} y1={cy - 4.5} x2={cx + 4.5} y2={cy + 4.5} stroke="var(--danger)" strokeWidth="2.1" />
                    <line x1={cx + 4.5} y1={cy - 4.5} x2={cx - 4.5} y2={cy + 4.5} stroke="var(--danger)" strokeWidth="2.1" />
                  </g>
                );
              })}

            {/* Legend */}
            <circle cx="24" cy="189" r="3.8" fill="none" stroke="var(--text-faint)" strokeWidth="1.3" />
            <text x="32" y="192" fontSize="9.2" fill="var(--text-muted)">Ideal</text>
            <circle cx="72" cy="189" r="3.8" fill="var(--ok)" />
            <text x="80" y="192" fontSize="9.2" fill="var(--text-muted)">SOS</text>
            <text x="116" y="192" fontSize="10" fontWeight="700" fill="var(--danger)">×</text>
            <text x="126" y="192" fontSize="9.2" fill="var(--text-muted)">Direct Form</text>
          </svg>
        </div>

        <div className="panel-box" style={{ minWidth: 0 }}>
          <div className="panel-box-title">Magnitude Response |H(e^jω)| (dB)</div>
          <svg viewBox="0 0 400 185" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Magnitude response comparison">
            {[-60, -40, -20, 0, 20].map((db) => {
              const y = 14 + ((24 - db) / 84) * 144;
              return (
                <g key={db}>
                  <line x1="44" y1={y} x2="384" y2={y} stroke={db === 0 ? 'var(--border-strong)' : 'var(--border)'} strokeWidth="1" />
                  <text x="39" y={y + 3} textAnchor="end" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">{db}</text>
                </g>
              );
            })}
            <path d={toPath(analysis.magIdeal)} fill="none" stroke="var(--text-faint)" strokeWidth="1.5" strokeDasharray="4 3" />
            {(showTopology === 'both' || showTopology === 'sos') && (
              <path d={toPath(analysis.magSos)} fill="none" stroke="var(--ok)" strokeWidth="2.1" />
            )}
            {(showTopology === 'both' || showTopology === 'df') && (
              <path d={toPath(analysis.magDf)} fill="none" stroke="var(--danger)" strokeWidth="2" />
            )}
            <text x="44" y="176" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">0</text>
            <text x="214" y="176" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">π/2</text>
            <text x="384" y="176" textAnchor="end" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">π (Nyquist)</text>
          </svg>
        </div>
      </div>

      <div className="panel-box">
        <div className="panel-box-title">Q15 Signed Fixed-Point Inspector (Range: [-1, +0.999969])</div>
        <div className="lab-grid-2" style={{ alignItems: 'center' }}>
          <label className="slider-control">
            <span>Float input x = <strong className="mono">{q15Input.toFixed(5)}</strong></span>
            <input
              type="range"
              min={-1}
              max={0.9999}
              step={0.001}
              value={q15Input}
              onChange={(e) => setQ15Input(Number(e.target.value))}
            />
          </label>
          <div className="kv-list mono" style={{ fontSize: '0.79rem' }}>
            <div className="kv-row"><span>int16_t raw:</span><strong>{q15Int} (0x{q15Hex})</strong></div>
            <div className="kv-row"><span>Decoded float:</span><strong>{q15Back.toFixed(6)}</strong></div>
            <div className="kv-row"><span>Quant. error (LSB = 2⁻¹⁵):</span><strong>{(q15Err * 32768).toFixed(3)} LSB ({q15Err.toExponential(2)})</strong></div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
