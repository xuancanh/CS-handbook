import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { RotateCcw, Sliders, Sparkles } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type FilterKind = 'gaussian' | 'box' | 'sobel_x' | 'laplacian' | 'bilateral';

const BASE_PATCH: number[][] = [
  [28, 30, 31, 32, 208, 210, 212],
  [29, 31, 30, 33, 210, 212, 214],
  [30, 32, 29, 31, 211, 213, 210],
  [31, 29, 30, 32, 209, 211, 213],
  [30, 31, 32, 30, 212, 210, 211],
  [29, 30, 31, 33, 210, 214, 212],
  [31, 32, 29, 30, 211, 212, 210],
];

const LINEAR_KERNELS: Record<
  Exclude<FilterKind, 'bilateral'>,
  { label: string; matrix: number[][]; divisor: number; desc: string }
> = {
  gaussian: {
    label: 'Gaussian 3×3',
    matrix: [
      [1, 2, 1],
      [2, 4, 2],
      [1, 2, 1],
    ],
    divisor: 16,
    desc: 'Separable [1,2,1]^T * [1,2,1] / 16 smooths noise but blurs across the sharp step edge.',
  },
  box: {
    label: 'Box Mean 3×3',
    matrix: [
      [1, 1, 1],
      [1, 1, 1],
      [1, 1, 1],
    ],
    divisor: 9,
    desc: 'Equal 1/9 weights treat edge neighbors identically, creating strong ringing/blur.',
  },
  sobel_x: {
    label: 'Sobel Gx 3×3',
    matrix: [
      [-1, 0, 1],
      [-2, 0, 2],
      [-1, 0, 1],
    ],
    divisor: 1,
    desc: 'Separable [1,2,1]^T * [-1,0,1] computes smoothed horizontal intensity derivative.',
  },
  laplacian: {
    label: 'Laplacian 3×3',
    matrix: [
      [0, 1, 0],
      [1, -4, 1],
      [0, 1, 0],
    ],
    divisor: 1,
    desc: 'Isotropic 2nd derivative peaks at zero-crossings / sharp edges and impulse spikes.',
  },
};

function computePixelWeights(
  grid: number[][],
  r: number,
  c: number,
  kind: FilterKind,
  sigmaS: number,
  sigmaR: number
): { weights: number[][]; outVal: number; rawSum: number; normDenom: number } {
  const center = grid[r][c];
  const weights: number[][] = [
    [0, 0, 0],
    [0, 0, 0],
    [0, 0, 0],
  ];

  if (kind !== 'bilateral') {
    const spec = LINEAR_KERNELS[kind];
    let rawSum = 0;
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        const w = spec.matrix[dy + 1][dx + 1];
        weights[dy + 1][dx + 1] = w / spec.divisor;
        rawSum += grid[r + dy][c + dx] * w;
      }
    }
    return { weights, outVal: rawSum / spec.divisor, rawSum, normDenom: spec.divisor };
  }

  let wSum = 0;
  let valSum = 0;
  const twoSigS2 = 2 * sigmaS * sigmaS;
  const twoSigR2 = 2 * sigmaR * sigmaR;
  for (let dy = -1; dy <= 1; dy++) {
    for (let dx = -1; dx <= 1; dx++) {
      const dist2 = dx * dx + dy * dy;
      const diff = grid[r + dy][c + dx] - center;
      const w = Math.exp(-dist2 / twoSigS2) * Math.exp(-(diff * diff) / twoSigR2);
      weights[dy + 1][dx + 1] = w;
      wSum += w;
      valSum += w * grid[r + dy][c + dx];
    }
  }
  const normWeights = weights.map((row) => row.map((w) => w / Math.max(wSum, 1e-8)));
  return {
    weights: normWeights,
    outVal: valSum / Math.max(wSum, 1e-8),
    rawSum: valSum,
    normDenom: wSum,
  };
}

export function ConvKernelBilateralLab() {
  const { reducedMotion } = useSlidePlayback();
  const [filterKind, setFilterKind] = useState<FilterKind>('bilateral');
  const [selected, setSelected] = useState<{ r: number; c: number }>({ r: 3, c: 3 });
  const [sigmaS, setSigmaS] = useState<number>(1.2);
  const [sigmaR, setSigmaR] = useState<number>(28);
  const [addImpulse, setAddImpulse] = useState<boolean>(false);
  const resultCardRef = useRef<HTMLDivElement>(null);

  const grid = useMemo(() => {
    const copy = BASE_PATCH.map((row) => [...row]);
    if (addImpulse) {
      copy[2][2] = 225;
    }
    return copy;
  }, [addImpulse]);

  const activeCalc = useMemo(
    () => computePixelWeights(grid, selected.r, selected.c, filterKind, sigmaS, sigmaR),
    [grid, selected, filterKind, sigmaS, sigmaR]
  );

  // Compute full interior 5x5 output and row-3 1D cross-section comparing Gaussian vs Bilateral
  const rowProfile = useMemo(() => {
    const r = selected.r;
    return [1, 2, 3, 4, 5].map((c) => ({
      c,
      raw: grid[r][c],
      gauss: computePixelWeights(grid, r, c, 'gaussian', sigmaS, sigmaR).outVal,
      bilateral: computePixelWeights(grid, r, c, 'bilateral', sigmaS, sigmaR).outVal,
      active: computePixelWeights(grid, r, c, filterKind, sigmaS, sigmaR).outVal,
    }));
  }, [grid, selected.r, filterKind, sigmaS, sigmaR]);

  useEffect(() => {
    if (reducedMotion || !resultCardRef.current) return;
    gsap.fromTo(
      resultCardRef.current,
      { scale: 0.985, opacity: 0.85 },
      { scale: 1, opacity: 1, duration: 0.22, ease: 'power2.out' }
    );
  }, [selected, filterKind, sigmaS, sigmaR, addImpulse, reducedMotion]);

  const resetLab = () => {
    setFilterKind('bilateral');
    setSelected({ r: 3, c: 3 });
    setSigmaS(1.2);
    setSigmaR(28);
    setAddImpulse(false);
  };

  return (
    <CustomLab
      title="2D Convolution & Bilateral Edge-Preserving Lab"
      badge="Interactive Lab"
      actions={
        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`step-btn ${addImpulse ? 'danger-active' : ''}`}
            onClick={() => setAddImpulse((v) => !v)}
          >
            <Sparkles size={13} /> {addImpulse ? 'Remove Impulse (2,2)' : 'Inject Spike @ (2,2)'}
          </button>
          <button type="button" className="step-btn" onClick={resetLab}>
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
        {(
          [
            ['bilateral', 'Bilateral 3x3 (Edge-Preserving)'],
            ['gaussian', 'Gaussian 3x3'],
            ['box', 'Box Mean 3x3'],
            ['sobel_x', 'Sobel Gx 3x3'],
            ['laplacian', 'Laplacian 3x3'],
          ] as [FilterKind, string][]
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            className={`step-pill ${filterKind === id ? 'active' : ''}`}
            onClick={() => setFilterKind(id)}
          >
            {label}
          </button>
        ))}
      </div>

      {filterKind === 'bilateral' && (
        <div className="lab-grid-2">
          <label className="slider-control panel-box">
            <div className="kv-row">
              <span>Spatial width (sigma_s)</span>
              <span className="mono">{sigmaS.toFixed(1)} px</span>
            </div>
            <input
              type="range"
              min={0.5}
              max={3.0}
              step={0.1}
              value={sigmaS}
              onChange={(e) => setSigmaS(parseFloat(e.target.value))}
            />
          </label>
          <label className="slider-control panel-box">
            <div className="kv-row">
              <span>Range / intensity width (sigma_r)</span>
              <span className="mono">{sigmaR} levels</span>
            </div>
            <input
              type="range"
              min={8}
              max={180}
              step={2}
              value={sigmaR}
              onChange={(e) => setSigmaR(parseInt(e.target.value, 10))}
            />
          </label>
        </div>
      )}

      <div className="lab-grid-2">
        <div className="panel-box">
          <div className="panel-box-title" style={{ textTransform: 'none' }}>
            1. Click an interior pixel in the 7x7 step-edge patch (selected: r={selected.r}, c={selected.c})
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(7, minmax(0, 1fr))',
              gap: '4px',
              marginTop: '0.4rem',
            }}
          >
            {grid.map((row, r) =>
              row.map((val, c) => {
                const isInterior = r >= 1 && r <= 5 && c >= 1 && c <= 5;
                const isCenter = r === selected.r && c === selected.c;
                const inWindow =
                  Math.abs(r - selected.r) <= 1 && Math.abs(c - selected.c) <= 1;
                const bgLum = Math.round((val / 255) * 82 + 12);
                const textColor = val > 125 ? '#111827' : '#f9fafb';
                return (
                  <button
                    key={`${r}-${c}`}
                    type="button"
                    disabled={!isInterior}
                    onClick={() => isInterior && setSelected({ r, c })}
                    title={
                      isInterior
                        ? `Select center pixel (${r}, ${c}) = ${val}`
                        : `Border padding pixel (${r}, ${c}) = ${val}`
                    }
                    style={{
                      padding: '0.42rem 0.1rem',
                      borderRadius: '4px',
                      border: isCenter
                        ? '2px solid var(--accent)'
                        : inWindow
                        ? '2px solid var(--warn)'
                        : '1px solid var(--border)',
                      background: `rgb(${bgLum + 25}, ${bgLum + 25}, ${bgLum + 28})`,
                      color: textColor,
                      fontSize: '0.73rem',
                      fontFamily: 'var(--font-mono)',
                      fontWeight: isCenter ? 800 : 600,
                      opacity: isInterior ? 1 : 0.65,
                      cursor: isInterior ? 'pointer' : 'default',
                    }}
                  >
                    {val}
                  </button>
                );
              })
            )}
          </div>
          <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '0.45rem' }}>
            Blue border = center pixel. Amber border = 3x3 neighborhood. Edge sits between c=3 (~31) and c=4 (~210).
          </div>
        </div>

        <div ref={resultCardRef} className="panel-box">
          <div className="panel-box-title" style={{ textTransform: 'none' }}>
            2. Local 3x3 Normalized Weights & Output at ({selected.r}, {selected.c})
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
              gap: '0.4rem',
              marginTop: '0.45rem',
            }}
          >
            {activeCalc.weights.map((row, dy) =>
              row.map((w, dx) => {
                const pixVal = grid[selected.r + dy - 1][selected.c + dx - 1];
                const isStrong = Math.abs(w) >= 0.08;
                return (
                  <div
                    key={`${dy}-${dx}`}
                    style={{
                      padding: '0.4rem',
                      borderRadius: '6px',
                      border: '1px solid var(--border)',
                      background: isStrong ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                      textAlign: 'center',
                    }}
                  >
                    <div className="mono" style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--text)' }}>
                      w = {w.toFixed(3)}
                    </div>
                    <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                      I={pixVal}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <div
            className={`lab-banner ${
              filterKind === 'bilateral' ? 'lab-banner--ok' : ''
            }`}
            style={{ marginTop: '0.65rem' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.4rem' }}>
              <span>
                <Sliders size={13} style={{ verticalAlign: '-2px', marginRight: '0.3rem' }} />
                Input <strong className="mono">{grid[selected.r][selected.c]}</strong> {'->'} Output{' '}
                <strong className="mono">{activeCalc.outVal.toFixed(1)}</strong>
              </span>
              <span className="mono" style={{ fontSize: '0.74rem' }}>
                {filterKind === 'bilateral'
                  ? `Z = ${activeCalc.normDenom.toFixed(2)}`
                  : `divisor = ${activeCalc.normDenom}`}
              </span>
            </div>
            <div style={{ fontSize: '0.75rem', marginTop: '0.25rem', color: 'var(--text-secondary)' }}>
              {filterKind === 'bilateral'
                ? 'Neighbors across the step edge have large |I_q - I_p| (~180), so range Gaussian exp(-Delta^2 / 2*sigma_r^2) drops near 0 and preserves the step edge!'
                : LINEAR_KERNELS[filterKind].desc}
            </div>
          </div>
        </div>
      </div>

      {/* 1D Cross-Section SVG comparing Raw vs Gaussian vs Bilateral along selected row */}
      <div className="panel-box">
        <div className="panel-box-title" style={{ textTransform: 'none' }}>
          3. 1D Scanline Intensity Profile Along Row r={selected.r} (Gaussian Blur vs. Bilateral Edge Preservation)
        </div>
        <svg
          viewBox="0 0 640 155"
          style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 640, margin: '0 auto' }}
          role="img"
          aria-label="1D intensity cross-section comparing raw step edge, Gaussian blur, and bilateral filter"
        >
          <line x1="56" y1="20" x2="56" y2="125" stroke="var(--border-strong)" strokeWidth="1.2" />
          <line x1="56" y1="125" x2="585" y2="125" stroke="var(--border-strong)" strokeWidth="1.2" />
          <text x="48" y="26" textAnchor="end" fontSize="10" fill="var(--text-muted)">255</text>
          <text x="48" y="127" textAnchor="end" fontSize="10" fill="var(--text-muted)">0</text>

          {/* Polyline Raw */}
          <polyline
            fill="none"
            stroke="var(--text-muted)"
            strokeWidth="2"
            strokeDasharray="4 3"
            points={rowProfile
              .map((p, idx) => `${95 + idx * 110},${125 - (p.raw / 255) * 100}`)
              .join(' ')}
          />
          {/* Polyline Gaussian */}
          <polyline
            fill="none"
            stroke="var(--warn)"
            strokeWidth="2.2"
            points={rowProfile
              .map((p, idx) => `${95 + idx * 110},${125 - (Math.max(0, Math.min(255, p.gauss)) / 255) * 100}`)
              .join(' ')}
          />
          {/* Polyline Bilateral */}
          <polyline
            fill="none"
            stroke="var(--ok)"
            strokeWidth="2.6"
            points={rowProfile
              .map((p, idx) => `${95 + idx * 110},${125 - (Math.max(0, Math.min(255, p.bilateral)) / 255) * 100}`)
              .join(' ')}
          />

          {rowProfile.map((p, idx) => {
            const x = 95 + idx * 110;
            const yB = 125 - (Math.max(0, Math.min(255, p.bilateral)) / 255) * 100;
            const yG = 125 - (Math.max(0, Math.min(255, p.gauss)) / 255) * 100;
            return (
              <g key={p.c}>
                <circle cx={x} cy={yG} r={4} fill="var(--warn)" />
                <circle cx={x} cy={yB} r={4.5} fill="var(--ok)" />
                <text x={x} y="141" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
                  c={p.c} ({p.raw})
                </text>
              </g>
            );
          })}

          {/* Legend */}
          <rect x="68" y="14" width="320" height="22" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
          <text x="80" y="29" fontSize="10" fontWeight="700" fill="var(--text-muted)">-- Raw</text>
          <text x="148" y="29" fontSize="10" fontWeight="700" fill="var(--warn)">— Gaussian Blur</text>
          <text x="260" y="29" fontSize="10" fontWeight="700" fill="var(--ok)">— Bilateral Filter</text>
        </svg>
      </div>
    </CustomLab>
  );
}
