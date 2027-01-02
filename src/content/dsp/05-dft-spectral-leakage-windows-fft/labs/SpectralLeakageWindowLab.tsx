import { useMemo, useState } from 'react';
import { useSlidePlayback } from '@/components/SlideContext';
import { CustomLab } from '@/primitives';

type WindowId = 'rect' | 'hann' | 'hamming' | 'blackman' | 'kaiser';

interface WindowSpec {
  id: WindowId;
  label: string;
  nullToNullBins: string;
  rollOff: string;
  description: string;
}

const WINDOW_SPECS: WindowSpec[] = [
  {
    id: 'rect',
    label: 'Rectangular',
    nullToNullBins: '2.0 bins',
    rollOff: '-6 dB/oct',
    description: 'Narrowest main lobe, highest -13.3 dB side lobes; best equal-amplitude resolution.',
  },
  {
    id: 'hann',
    label: 'Hann',
    nullToNullBins: '4.0 bins',
    rollOff: '-18 dB/oct',
    description: 'Smooth raised-cosine taper; -31.5 dB peak side lobe with fast -18 dB/oct decay.',
  },
  {
    id: 'hamming',
    label: 'Hamming',
    nullToNullBins: '4.0 bins',
    rollOff: '-6 dB/oct',
    description: 'Cancels first side lobe to -42.7 dB, but tiny edge pedestal limits far roll-off.',
  },
  {
    id: 'blackman',
    label: 'Blackman',
    nullToNullBins: '6.0 bins',
    rollOff: '-18 dB/oct',
    description: 'Three-term cosine window; -58.1 dB peak side lobe at cost of 3x wider main lobe.',
  },
  {
    id: 'kaiser',
    label: 'Kaiser (β)',
    nullToNullBins: 'tunable',
    rollOff: '-6 dB/oct',
    description: 'Bessel-shaped near-optimal family continuously trading main-lobe width for side lobes.',
  },
];

const N_DATA = 64;
const REF_FFT = 1024;
const PAD_FACTORS = [1, 2, 4, 8, 16] as const;

/** Modified Bessel function of the first kind I_0(x), accurate to < 1e-10 for x <= 20. */
function besselI0(x: number): number {
  let sum = 1.0;
  let term = 1.0;
  const halfSq = (x * x) / 4.0;
  for (let k = 1; k <= 30; k++) {
    term *= halfSq / (k * k);
    sum += term;
    if (term < 1e-12 * sum) break;
  }
  return sum;
}

function makeWindow(id: WindowId, nLen: number, beta: number): number[] {
  const w = new Array<number>(nLen);
  if (id === 'rect') {
    for (let n = 0; n < nLen; n++) w[n] = 1.0;
    return w;
  }
  if (id === 'hann') {
    // Periodic (DFT-symmetric) endpoint form for clean FFT bin alignment
    for (let n = 0; n < nLen; n++) {
      w[n] = 0.5 * (1 - Math.cos((2 * Math.PI * n) / nLen));
    }
    return w;
  }
  if (id === 'hamming') {
    for (let n = 0; n < nLen; n++) {
      w[n] = 0.54 - 0.46 * Math.cos((2 * Math.PI * n) / nLen);
    }
    return w;
  }
  if (id === 'blackman') {
    for (let n = 0; n < nLen; n++) {
      const a = (2 * Math.PI * n) / nLen;
      w[n] = 0.42 - 0.5 * Math.cos(a) + 0.08 * Math.cos(2 * a);
    }
    return w;
  }
  // Kaiser uses symmetric centered form (n - (N-1)/2)
  const denom = besselI0(beta);
  const mid = (nLen - 1) / 2;
  for (let n = 0; n < nLen; n++) {
    const r = (n - mid) / mid;
    const arg = Math.max(0, 1 - r * r);
    w[n] = besselI0(beta * Math.sqrt(arg)) / denom;
  }
  return w;
}

/** Iterative in-place radix-2 Cooley-Tukey FFT. length must be a power of 2. */
function fftRadix2(re: Float64Array, im: Float64Array): void {
  const n = re.length;
  // Bit-reversal permutation
  let j = 0;
  for (let i = 1; i < n; i++) {
    let bit = n >> 1;
    while (j & bit) {
      j ^= bit;
      bit >>= 1;
    }
    j ^= bit;
    if (i < j) {
      const tr = re[i];
      re[i] = re[j];
      re[j] = tr;
      const ti = im[i];
      im[i] = im[j];
      im[j] = ti;
    }
  }
  // Butterfly stages
  for (let size = 2; size <= n; size <<= 1) {
    const half = size >> 1;
    const angleStep = (-2 * Math.PI) / size;
    const wStepR = Math.cos(angleStep);
    const wStepI = Math.sin(angleStep);
    for (let start = 0; start < n; start += size) {
      let wr = 1.0;
      let wi = 0.0;
      for (let k = 0; k < half; k++) {
        const i0 = start + k;
        const i1 = i0 + half;
        const tr = wr * re[i1] - wi * im[i1];
        const ti = wr * im[i1] + wi * re[i1];
        re[i1] = re[i0] - tr;
        im[i1] = im[i0] - ti;
        re[i0] += tr;
        im[i0] += ti;
        const nextWr = wr * wStepR - wi * wStepI;
        wi = wr * wStepI + wi * wStepR;
        wr = nextWr;
      }
    }
  }
}

interface WindowMetrics {
  coherentGain: number;
  enbwBins: number;
  peakSideLobeDb: number;
  mainLobe3dBBins: number;
  mainLobeNullBins: number;
}

function measureWindowMetrics(win: number[]): WindowMetrics {
  const nData = win.length;
  let sumW = 0;
  let sumW2 = 0;
  for (let i = 0; i < nData; i++) {
    sumW += win[i];
    sumW2 += win[i] * win[i];
  }
  const coherentGain = sumW / nData;
  const enbwBins = (nData * sumW2) / (sumW * sumW);

  const re = new Float64Array(REF_FFT);
  const im = new Float64Array(REF_FFT);
  for (let i = 0; i < nData; i++) re[i] = win[i];
  fftRadix2(re, im);

  const magDb = new Float64Array(REF_FFT / 2);
  const dcMag = Math.max(Math.hypot(re[0], im[0]), 1e-12);
  for (let k = 0; k < REF_FFT / 2; k++) {
    const m = Math.hypot(re[k], im[k]) / dcMag;
    magDb[k] = 20 * Math.log10(Math.max(m, 1e-7));
  }

  // -3 dB half-width in original DFT bins (each ref bin = nData / REF_FFT original bins)
  const refBinScale = nData / REF_FFT;
  let idx3db = 1;
  while (idx3db < magDb.length && magDb[idx3db] > -3.01) idx3db++;
  const mainLobe3dBBins = 2 * idx3db * refBinScale;

  // First local minimum = first null boundary of main lobe
  let firstNull = 2;
  while (firstNull < magDb.length - 1 && magDb[firstNull] <= magDb[firstNull - 1]) {
    firstNull++;
  }
  const nullIdx = Math.max(1, firstNull - 1);
  const mainLobeNullBins = 2 * nullIdx * refBinScale;

  // Peak side lobe strictly after the first local minimum
  let peakSideLobeDb = -120;
  for (let k = nullIdx; k < magDb.length; k++) {
    if (magDb[k] > peakSideLobeDb) peakSideLobeDb = magDb[k];
  }

  return { coherentGain, enbwBins, peakSideLobeDb, mainLobe3dBBins, mainLobeNullBins };
}

function computeSpectrumDb(
  samples: number[],
  win: number[],
  nFft: number,
  cgSum: number
): number[] {
  const re = new Float64Array(nFft);
  const im = new Float64Array(nFft);
  for (let n = 0; n < samples.length; n++) {
    re[n] = samples[n] * win[n];
  }
  fftRadix2(re, im);
  const half = nFft / 2;
  const out = new Array<number>(half + 1);
  const norm = Math.max(cgSum, 1e-12);
  for (let k = 0; k <= half; k++) {
    // Factor of 2 for single-sided real tone except DC/Nyquist
    const scale = k === 0 || k === half ? 1 : 2;
    const amp = (scale * Math.hypot(re[k], im[k])) / norm;
    out[k] = 20 * Math.log10(Math.max(amp, 1e-6));
  }
  return out;
}

export function SpectralLeakageWindowLab() {
  const { reducedMotion } = useSlidePlayback();
  const [windowId, setWindowId] = useState<WindowId>('rect');
  const [kaiserBeta, setKaiserBeta] = useState<number>(6.0);
  const [freqBins, setFreqBins] = useState<number>(8.5);
  const [padFactor, setPadFactor] = useState<number>(1);
  const [twoTone, setTwoTone] = useState<boolean>(false);
  const [deltaBins, setDeltaBins] = useState<number>(1.8);
  const [tone2Db, setTone2Db] = useState<number>(-40);

  const nFft = N_DATA * padFactor;

  const { win, metrics, refSpecDb, dftSpecDb, timeSignal, isIntegerBin } = useMemo(() => {
    const w = makeWindow(windowId, N_DATA, kaiserBeta);
    const m = measureWindowMetrics(w);
    const cgSum = w.reduce((a, b) => a + b, 0);
    const amp2 = twoTone ? Math.pow(10, tone2Db / 20) : 0;

    // Generate real sinusoid(s) normalized so primary tone peak = 0 dB
    const sig = new Array<number>(N_DATA);
    for (let n = 0; n < N_DATA; n++) {
      sig[n] =
        Math.cos((2 * Math.PI * freqBins * n) / N_DATA) +
        amp2 * Math.cos((2 * Math.PI * (freqBins + deltaBins) * n) / N_DATA);
    }

    const refDb = computeSpectrumDb(sig, w, REF_FFT, cgSum);
    const dftDb = computeSpectrumDb(sig, w, nFft, cgSum);
    const intCheck =
      Math.abs(freqBins - Math.round(freqBins)) < 1e-6 &&
      (!twoTone || Math.abs(freqBins + deltaBins - Math.round(freqBins + deltaBins)) < 1e-6);

    return {
      win: w,
      metrics: m,
      refSpecDb: refDb,
      dftSpecDb: dftDb,
      timeSignal: sig,
      isIntegerBin: intCheck,
    };
  }, [windowId, kaiserBeta, freqBins, nFft, twoTone, deltaBins, tone2Db]);

  // SVG plot geometry — Spectrum
  const specW = 640;
  const specH = 260;
  const padL = 48;
  const padR = 16;
  const padT = 18;
  const padB = 34;
  const plotW = specW - padL - padR;
  const plotH = specH - padT - padB;
  const maxShowBin = 24; // Show bins 0..24 (in original N=64 bin units) for crisp main-lobe zoom
  const dbMin = -100;
  const dbMax = 6;

  const binToX = (bin: number) => padL + (bin / maxShowBin) * plotW;
  const dbToY = (db: number) => {
    const clamped = Math.max(dbMin, Math.min(dbMax, db));
    return padT + ((dbMax - clamped) / (dbMax - dbMin)) * plotH;
  };

  // Continuous DTFT reference path
  const refPath = useMemo(() => {
    const pts: string[] = [];
    const maxRefK = Math.min(refSpecDb.length - 1, Math.round((maxShowBin * REF_FFT) / N_DATA));
    for (let k = 0; k <= maxRefK; k++) {
      const bin = (k * N_DATA) / REF_FFT;
      const x = binToX(bin);
      const y = dbToY(refSpecDb[k]);
      pts.push(`${k === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  }, [refSpecDb]);

  // Visible DFT sample bins for selected padFactor
  const dftPoints = useMemo(() => {
    const maxK = Math.min(dftSpecDb.length - 1, Math.round((maxShowBin * nFft) / N_DATA));
    const arr: { bin: number; db: number; x: number; y: number }[] = [];
    for (let k = 0; k <= maxK; k++) {
      const bin = (k * N_DATA) / nFft;
      if (bin > maxShowBin) break;
      arr.push({ bin, db: dftSpecDb[k], x: binToX(bin), y: dbToY(dftSpecDb[k]) });
    }
    return arr;
  }, [dftSpecDb, nFft]);

  // SVG plot geometry — Time domain window & windowed signal
  const winW = 280;
  const winH = 148;
  const wPadL = 28;
  const wPadR = 12;
  const wPadT = 16;
  const wPadB = 24;
  const wPlotW = winW - wPadL - wPadR;
  const wPlotH = winH - wPadT - wPadB;
  const winPath = useMemo(() => {
    return win
      .map((val, n) => {
        const x = wPadL + (n / (N_DATA - 1)) * wPlotW;
        const y = wPadT + (1 - val) * (wPlotH * 0.48) + wPlotH * 0.02;
        return `${n === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');
  }, [win]);
  const sigPath = useMemo(() => {
    return timeSignal
      .map((s, n) => {
        const x = wPadL + (n / (N_DATA - 1)) * wPlotW;
        const scaled = Math.max(-1.6, Math.min(1.6, s * win[n])) / 1.6;
        const y = wPadT + wPlotH * 0.5 - scaled * (wPlotH * 0.44);
        return `${n === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');
  }, [timeSignal, win]);

  const activeSpec = WINDOW_SPECS.find((s) => s.id === windowId) ?? WINDOW_SPECS[0];
  const tone2Freq = freqBins + deltaBins;
  const weakMaskedBySideLobes = twoTone && tone2Db < metrics.peakSideLobeDb + 6;
  const tooCloseForMainLobe = twoTone && deltaBins < metrics.mainLobeNullBins * 0.48;

  const statusTone = twoTone
    ? weakMaskedBySideLobes || tooCloseForMainLobe
      ? 'danger'
      : 'ok'
    : isIntegerBin
    ? 'ok'
    : windowId === 'rect'
    ? 'warn'
    : 'ok';

  const statusMessage = twoTone
    ? weakMaskedBySideLobes
      ? `Dynamic-range failure: tone 2 (${tone2Db} dB) is buried near ${activeSpec.label}'s peak side lobe (${metrics.peakSideLobeDb.toFixed(1)} dB). Switch to Blackman or Kaiser (β ≥ 8).`
      : tooCloseForMainLobe
      ? `Rayleigh limit hit: separation Δk = ${deltaBins.toFixed(1)} bins is narrower than half the main lobe (${(metrics.mainLobeNullBins * 0.5).toFixed(1)} bins). Zero-padding cannot split it — switch to Rectangular or collect more samples.`
      : `Both tones resolved cleanly! ${activeSpec.label} keeps side lobes at ${metrics.peakSideLobeDb.toFixed(1)} dB while separating Δk = ${deltaBins.toFixed(1)} bins.`
    : isIntegerBin
    ? `Integer bin k₀ = ${freqBins.toFixed(0)}: periodic extension has zero seam jump, so DFT bins land squarely on every null crossing of the Dirichlet kernel.`
    : windowId === 'rect'
    ? `Spectral leakage active at k₀ = ${freqBins.toFixed(2)}! Rectangular -13.3 dB side lobes flood the entire noise floor. Zero-padding only samples the same leaking curve more densely.`
    : `${activeSpec.label} tapers endpoints toward zero, suppressing side-lobe leakage to ${metrics.peakSideLobeDb.toFixed(1)} dB at the cost of a ${metrics.mainLobe3dBBins.toFixed(2)}-bin (-3 dB) main lobe.`;

  const transitionStyle = reducedMotion ? 'none' : 'all 0.16s ease';

  return (
    <CustomLab
      title="DFT Spectrum Analyzer: Leakage, Windows & Zero-Padding"
      badge="Live N=64 FFT"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`step-btn ${!twoTone && Math.abs(freqBins - 8) < 0.01 ? 'active' : ''}`}
            onClick={() => {
              setTwoTone(false);
              setFreqBins(8.0);
              setWindowId('rect');
            }}
          >
            Integer Bin (8.0)
          </button>
          <button
            type="button"
            className={`step-btn ${!twoTone && Math.abs(freqBins - 8.5) < 0.01 && windowId === 'rect' ? 'danger-active' : ''}`}
            onClick={() => {
              setTwoTone(false);
              setFreqBins(8.5);
              setWindowId('rect');
            }}
          >
            Worst Leakage (8.5)
          </button>
          <button
            type="button"
            className={`step-btn ${twoTone && tone2Db <= -35 ? 'active' : ''}`}
            onClick={() => {
              setTwoTone(true);
              setFreqBins(8.0);
              setDeltaBins(3.5);
              setTone2Db(-40);
            }}
          >
            Weak-Tone Test (-40 dB)
          </button>
          <button
            type="button"
            className={`step-btn ${twoTone && tone2Db === 0 ? 'active' : ''}`}
            onClick={() => {
              setTwoTone(true);
              setFreqBins(8.0);
              setDeltaBins(1.4);
              setTone2Db(0);
            }}
          >
            Close Equal Tones
          </button>
        </div>
      }
    >
      {/* Window Selector */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', alignItems: 'center' }}>
        <span style={{ fontSize: '0.78rem', fontWeight: 650, color: 'var(--text-muted)', marginRight: '0.2rem' }}>
          Window:
        </span>
        {WINDOW_SPECS.map((spec) => (
          <button
            key={spec.id}
            type="button"
            className={`step-pill ${windowId === spec.id ? 'active' : ''}`}
            onClick={() => setWindowId(spec.id)}
          >
            {spec.label}
          </button>
        ))}
        <span style={{ flex: 1 }} />
        <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
          Zero-pad factor:
        </span>
        {PAD_FACTORS.map((pf) => (
          <button
            key={pf}
            type="button"
            className={`step-btn ${padFactor === pf ? 'active' : ''}`}
            onClick={() => setPadFactor(pf)}
            style={{ padding: '0.22rem 0.5rem', fontSize: '0.74rem' }}
          >
            {pf}× ({N_DATA * pf})
          </button>
        ))}
      </div>

      {/* Interactive Controls Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
          gap: '0.85rem',
        }}
      >
        <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
          <div className="slider-control">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontWeight: 600 }}>Tone 1 Frequency</span>
              <span className="mono" style={{ color: 'var(--accent)', fontWeight: 700 }}>
                k₀ = {freqBins.toFixed(2)} bins
              </span>
            </div>
            <input
              type="range"
              min={4}
              max={12}
              step={0.05}
              value={freqBins}
              onChange={(e) => setFreqBins(parseFloat(e.target.value))}
            />
            <span style={{ fontSize: '0.72rem', color: 'var(--text-faint)' }}>
              {isIntegerBin ? 'Aligned on integer bin center' : `Off-bin by ${(freqBins - Math.round(freqBins)).toFixed(2)} bins`}
            </span>
          </div>
        </div>

        <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
          {windowId === 'kaiser' ? (
            <div className="slider-control">
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontWeight: 600 }}>Kaiser β Parameter</span>
                <span className="mono" style={{ color: 'var(--purple)', fontWeight: 700 }}>
                  β = {kaiserBeta.toFixed(1)}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={14}
                step={0.5}
                value={kaiserBeta}
                onChange={(e) => setKaiserBeta(parseFloat(e.target.value))}
              />
              <span style={{ fontSize: '0.72rem', color: 'var(--text-faint)' }}>
                β=0 → Rect, β≈5 → Hamming, β≈8.6 → Blackman-Harris
              </span>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem', fontSize: '0.78rem' }}>
              <span style={{ fontWeight: 600, color: 'var(--text)' }}>{activeSpec.label} Trade-Off</span>
              <span style={{ color: 'var(--text-muted)', lineHeight: 1.4 }}>{activeSpec.description}</span>
            </div>
          )}
        </div>

        <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>Two-Tone Test</span>
            <button
              type="button"
              className={`step-btn ${twoTone ? 'active' : ''}`}
              onClick={() => setTwoTone((v) => !v)}
              style={{ padding: '0.16rem 0.48rem', fontSize: '0.72rem' }}
            >
              {twoTone ? 'ON' : 'OFF'}
            </button>
          </div>
          {twoTone ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
              <div className="slider-control">
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.74rem' }}>
                  <span>Δk separation</span>
                  <span className="mono" style={{ fontWeight: 600 }}>{deltaBins.toFixed(1)} bins</span>
                </div>
                <input
                  type="range"
                  min={0.6}
                  max={5.0}
                  step={0.1}
                  value={deltaBins}
                  onChange={(e) => setDeltaBins(parseFloat(e.target.value))}
                />
              </div>
              <div style={{ display: 'flex', gap: '0.3rem' }}>
                {[0, -20, -40, -60].map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    className={`step-btn ${tone2Db === lvl ? 'active' : ''}`}
                    onClick={() => setTone2Db(lvl)}
                    style={{ padding: '0.14rem 0.4rem', fontSize: '0.7rem', flex: 1, justifyContent: 'center' }}
                  >
                    {lvl} dB
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <span style={{ fontSize: '0.74rem', color: 'var(--text-faint)' }}>
              Enable to test Rayleigh separation (0 dB) or dynamic-range masking (-40 / -60 dB).
            </span>
          )}
        </div>
      </div>

      {/* Main Spectrum + Window Shape Side-by-Side */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 2.15fr) minmax(240px, 1fr)',
          gap: '0.85rem',
          alignItems: 'stretch',
        }}
      >
        <div className="panel-box" style={{ padding: '0.7rem 0.85rem', minWidth: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
            <span style={{ fontSize: '0.77rem', fontWeight: 700, color: 'var(--text-muted)' }}>
              LOG-MAGNITUDE SPECTRUM (BINS 0–24, N_data = {N_DATA}, N_fft = {nFft})
            </span>
            <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-faint)' }}>
              Δf = {(1 / padFactor).toFixed(3)} orig. bin
            </span>
          </div>
          <svg
            viewBox={`0 0 ${specW} ${specH}`}
            style={{ width: '100%', height: 'auto', display: 'block', background: 'var(--bg)', borderRadius: '6px', border: '1px solid var(--border)' }}
            role="img"
            aria-label="Interactive DFT log-magnitude spectrum showing DTFT envelope and sampled DFT bins"
          >
            {/* Horizontal dB grid */}
            {[0, -20, -40, -60, -80, -100].map((db) => {
              const y = dbToY(db);
              return (
                <g key={db}>
                  <line x1={padL} y1={y} x2={specW - padR} y2={y} stroke="var(--border)" strokeDasharray={db === 0 ? 'none' : '3 3'} />
                  <text x={padL - 6} y={y + 3.5} textAnchor="end" fontSize="10" fill="var(--text-faint)" fontFamily="var(--font-mono)">
                    {db}
                  </text>
                </g>
              );
            })}

            {/* Vertical bin grid */}
            {[0, 4, 8, 12, 16, 20, 24].map((bin) => {
              const x = binToX(bin);
              return (
                <g key={bin}>
                  <line x1={x} y1={padT} x2={x} y2={specH - padB} stroke="var(--border)" strokeOpacity="0.6" />
                  <text x={x} y={specH - padB + 14} textAnchor="middle" fontSize="10" fill="var(--text-faint)" fontFamily="var(--font-mono)">
                    {bin}
                  </text>
                </g>
              );
            })}

            {/* Peak side-lobe reference line */}
            {metrics.peakSideLobeDb > dbMin && (
              <g>
                <line
                  x1={padL}
                  y1={dbToY(metrics.peakSideLobeDb)}
                  x2={specW - padR}
                  y2={dbToY(metrics.peakSideLobeDb)}
                  stroke="var(--warn)"
                  strokeWidth="1"
                  strokeDasharray="5 4"
                  opacity="0.75"
                />
                <text
                  x={specW - padR - 4}
                  y={Math.max(padT + 11, dbToY(metrics.peakSideLobeDb) - 4)}
                  textAnchor="end"
                  fontSize="9.5"
                  fontWeight="600"
                  fill="var(--warn)"
                  fontFamily="var(--font-mono)"
                >
                  PSL {metrics.peakSideLobeDb.toFixed(1)} dB
                </text>
              </g>
            )}

            {/* True tone frequency vertical markers */}
            <line
              x1={binToX(freqBins)}
              y1={padT}
              x2={binToX(freqBins)}
              y2={specH - padB}
              stroke="var(--ok)"
              strokeWidth="1.5"
              strokeDasharray="4 3"
              opacity="0.85"
            />
            {twoTone && tone2Freq <= maxShowBin && (
              <g>
                <line
                  x1={binToX(tone2Freq)}
                  y1={padT}
                  x2={binToX(tone2Freq)}
                  y2={specH - padB}
                  stroke="var(--purple)"
                  strokeWidth="1.5"
                  strokeDasharray="4 3"
                  opacity="0.9"
                />
                <circle cx={binToX(tone2Freq)} cy={dbToY(tone2Db)} r="4" fill="var(--purple)" />
              </g>
            )}

            {/* Underlying DTFT envelope (16x reference) */}
            <path
              d={refPath}
              fill="none"
              stroke="var(--text-muted)"
              strokeWidth="1.4"
              strokeOpacity="0.55"
              style={{ transition: transitionStyle }}
            />

            {/* DFT sampled bin stems + markers */}
            {dftPoints.map((pt, idx) => (
              <g key={`${nFft}-${idx}`}>
                {padFactor <= 2 && (
                  <line
                    x1={pt.x}
                    y1={specH - padB}
                    x2={pt.x}
                    y2={pt.y}
                    stroke="var(--accent)"
                    strokeWidth="1.5"
                    strokeOpacity="0.55"
                  />
                )}
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={padFactor === 1 ? 3.5 : padFactor === 2 ? 2.6 : padFactor === 4 ? 1.8 : 1.1}
                  fill="var(--accent)"
                />
              </g>
            ))}

            {/* Axis labels */}
            <text x={padL + plotW / 2} y={specH - 6} textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)" fontWeight="600">
              Frequency (original N = 64 DFT bins)
            </text>
            <text
              x={14}
              y={padT + plotH / 2}
              textAnchor="middle"
              fontSize="10.5"
              fill="var(--text-secondary)"
              fontWeight="600"
              transform={`rotate(-90 14 ${padT + plotH / 2})`}
            >
              Magnitude (dB)
            </text>
          </svg>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '0.4rem', fontSize: '0.73rem', color: 'var(--text-muted)' }}>
            <span>● <strong style={{ color: 'var(--accent)' }}>DFT bins (N_fft={nFft})</strong></span>
            <span>― <strong style={{ color: 'var(--text-muted)' }}>True DTFT envelope (16×)</strong></span>
            <span>┆ <strong style={{ color: 'var(--ok)' }}>Tone 1 (k₀={freqBins.toFixed(2)})</strong></span>
            {twoTone && <span>┆ <strong style={{ color: 'var(--purple)' }}>Tone 2 ({tone2Freq.toFixed(2)}, {tone2Db} dB)</strong></span>}
          </div>
        </div>

        {/* Right column: Time-domain window + Metrics readout */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem', minWidth: 0 }}>
          <div className="panel-box" style={{ padding: '0.65rem 0.8rem' }}>
            <div style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '0.3rem' }}>
              TIME DOMAIN: w[n] &amp; x[n]·w[n]
            </div>
            <svg
              viewBox={`0 0 ${winW} ${winH}`}
              style={{ width: '100%', height: 'auto', display: 'block', background: 'var(--bg)', borderRadius: '6px', border: '1px solid var(--border)' }}
              role="img"
              aria-label="Time-domain window envelope and windowed sinusoid"
            >
              <line x1={wPadL} y1={wPadT + wPlotH * 0.5} x2={winW - wPadR} y2={wPadT + wPlotH * 0.5} stroke="var(--border)" />
              <path d={sigPath} fill="none" stroke="var(--accent)" strokeWidth="1.35" opacity="0.85" />
              <path d={winPath} fill="none" stroke="var(--ok)" strokeWidth="2.1" style={{ transition: transitionStyle }} />
              <text x={wPadL + wPlotW / 2} y={winH - 7} textAnchor="middle" fontSize="9.5" fill="var(--text-faint)" fontFamily="var(--font-mono)">
                n = 0 … {N_DATA - 1}
              </text>
              <text x={14} y={wPadT + wPlotH * 0.5} textAnchor="middle" fontSize="9.5" fill="var(--text-faint)" fontFamily="var(--font-mono)">
                0
              </text>
              <text x={14} y={wPadT + 10} textAnchor="middle" fontSize="9.5" fill="var(--ok)" fontFamily="var(--font-mono)">
                1
              </text>
            </svg>
          </div>

          <div className="panel-box" style={{ padding: '0.65rem 0.85rem', flex: 1 }}>
            <div style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '0.45rem' }}>
              LIVE WINDOW METRICS
            </div>
            <div className="kv-list">
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>Coherent gain (CG)</span>
                <span className="mono" style={{ fontWeight: 700 }}>{metrics.coherentGain.toFixed(3)} ({(20 * Math.log10(metrics.coherentGain)).toFixed(1)} dB)</span>
              </div>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>ENBW (noise bins)</span>
                <span className="mono" style={{ fontWeight: 700 }}>{metrics.enbwBins.toFixed(2)} bins</span>
              </div>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>Peak side lobe</span>
                <span className="mono" style={{ fontWeight: 700, color: metrics.peakSideLobeDb < -40 ? 'var(--ok)' : 'var(--warn)' }}>
                  {metrics.peakSideLobeDb.toFixed(1)} dB
                </span>
              </div>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>Main lobe (-3 dB)</span>
                <span className="mono" style={{ fontWeight: 700 }}>{metrics.mainLobe3dBBins.toFixed(2)} bins</span>
              </div>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>Null-to-null width</span>
                <span className="mono" style={{ fontWeight: 700 }}>{metrics.mainLobeNullBins.toFixed(1)} bins</span>
              </div>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>Far roll-off</span>
                <span className="mono" style={{ fontWeight: 700 }}>{activeSpec.rollOff}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Diagnostic Banner */}
      <div className={`lab-banner lab-banner--${statusTone}`} style={{ fontSize: '0.84rem', lineHeight: 1.5 }}>
        <div>
          <strong>Spectrum Readout:</strong> {statusMessage}
        </div>
      </div>
    </CustomLab>
  );
}
