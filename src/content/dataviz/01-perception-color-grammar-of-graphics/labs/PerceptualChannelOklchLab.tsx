import { useMemo, useState } from 'react';
import { Eye, Palette, RotateCcw, Sliders } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'channels' | 'oklch';
type ChannelId = 'position' | 'length' | 'angle' | 'area_true' | 'area_buggy' | 'luminance';
type CvdMode = 'normal' | 'deuteranopia' | 'protanopia' | 'tritanopia' | 'grayscale';

const SAMPLE_VALUES = [
  { label: 'Cache A', value: 18 },
  { label: 'Cache B', value: 42 },
  { label: 'Cache C', value: 29 },
  { label: 'Cache D', value: 64 },
];

const CHANNEL_META: Record<
  ChannelId,
  {
    name: string;
    rank: string;
    stevensExponent: string;
    summary: string;
    tone: 'ok' | 'accent' | 'warn' | 'danger';
  }
> = {
  position: {
    name: 'Position (Common Scale)',
    rank: 'Cleveland–McGill #1 (Highest)',
    stevensExponent: 'n ≈ 1.00 (Linear)',
    summary: 'Aligned dot/bar positions along a shared axis let your visual cortex compare differences directly with <3% error.',
    tone: 'ok',
  },
  length: {
    name: 'Length (Unaligned Bars)',
    rank: 'Cleveland–McGill #2',
    stevensExponent: 'n ≈ 1.00 (Linear)',
    summary: 'Removing a shared baseline forces mental subtraction of endpoints, roughly doubling judgment error.',
    tone: 'accent',
  },
  angle: {
    name: 'Angle / Arc (Pie Slices)',
    rank: 'Cleveland–McGill #4',
    stevensExponent: 'n ≈ 0.90',
    summary: 'Humans systematically overestimate obtuse angles and struggle to rank close slices (29 vs 42) without labels.',
    tone: 'warn',
  },
  area_true: {
    name: 'Area (True: r ∝ √value)',
    rank: 'Cleveland–McGill #5',
    stevensExponent: 'n ≈ 0.70 (Compressive)',
    summary: 'Even when area is mathematically right (r ∝ √v), Stevens’ power law (n ≈ 0.7) makes big circles look ~25% smaller than their true ratio.',
    tone: 'warn',
  },
  area_buggy: {
    name: 'Area Bug (r ∝ value!)',
    rank: 'Lie Factor Violation',
    stevensExponent: 'Area grows as v²!',
    summary: 'Mapping data directly to radius squares the visual area! Cache D (3.56× Cache A) balloons to 12.6× visual ink area.',
    tone: 'danger',
  },
  luminance: {
    name: 'Luminance (Shaded Tiles)',
    rank: 'Cleveland–McGill #7 (Lowest)',
    stevensExponent: 'n ≈ 0.50 (Heavily Compressed)',
    summary: 'Simultaneous contrast tricks the eye: identical gray tiles look lighter or darker depending on their neighbors.',
    tone: 'danger',
  },
};

function clamp01(x: number): number {
  return Math.max(0, Math.min(1, x));
}

function srgbToLinear(c: number): number {
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

function linearToSrgb(c: number): number {
  const cl = clamp01(c);
  return cl <= 0.0031308 ? 12.92 * cl : 1.055 * Math.pow(cl, 1 / 2.4) - 0.055;
}

// Approximate OKLCH -> sRGB conversion (Björn Ottosson, 2020)
function oklchToRgb(L: number, C: number, hDeg: number): [number, number, number] {
  const h = (hDeg * Math.PI) / 180;
  const a = C * Math.cos(h);
  const b = C * Math.sin(h);

  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.2914855480 * b;

  const l = l_ * l_ * l_;
  const m = m_ * m_ * m_;
  const s = s_ * s_ * s_;

  const rLin = +4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
  const gLin = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
  const bLin = -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s;

  return [
    Math.round(linearToSrgb(rLin) * 255),
    Math.round(linearToSrgb(gLin) * 255),
    Math.round(linearToSrgb(bLin) * 255),
  ];
}

function hslToRgb(hDeg: number, sPct: number, lPct: number): [number, number, number] {
  const s = sPct / 100;
  const l = lPct / 100;
  const k = (n: number) => (n + hDeg / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return [Math.round(f(0) * 255), Math.round(f(8) * 255), Math.round(f(4) * 255)];
}

// Machado (2009) linear-RGB CVD severity=1.0 simulation matrices
function simulateCvd(rgb: [number, number, number], mode: CvdMode): [number, number, number] {
  if (mode === 'normal') return rgb;
  const r = srgbToLinear(rgb[0] / 255);
  const g = srgbToLinear(rgb[1] / 255);
  const b = srgbToLinear(rgb[2] / 255);

  let mr = r;
  let mg = g;
  let mb = b;

  if (mode === 'deuteranopia') {
    mr = 0.367322 * r + 0.860646 * g - 0.227968 * b;
    mg = 0.280085 * r + 0.672501 * g + 0.047413 * b;
    mb = -0.011820 * r + 0.042940 * g + 0.968881 * b;
  } else if (mode === 'protanopia') {
    mr = 0.152286 * r + 1.052583 * g - 0.204868 * b;
    mg = 0.114503 * r + 0.786281 * g + 0.099216 * b;
    mb = -0.003882 * r - 0.048116 * g + 1.051998 * b;
  } else if (mode === 'tritanopia') {
    mr = 1.255528 * r - 0.076749 * g - 0.178779 * b;
    mg = -0.078411 * r + 0.930809 * g + 0.147602 * b;
    mb = 0.004733 * r + 0.691367 * g + 0.303900 * b;
  } else if (mode === 'grayscale') {
    const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    mr = lum;
    mg = lum;
    mb = lum;
  }

  return [
    Math.round(linearToSrgb(mr) * 255),
    Math.round(linearToSrgb(mg) * 255),
    Math.round(linearToSrgb(mb) * 255),
  ];
}

function relativeLuminance([r, g, b]: [number, number, number]): number {
  return 0.2126 * srgbToLinear(r / 255) + 0.7152 * srgbToLinear(g / 255) + 0.0722 * srgbToLinear(b / 255);
}

function rgbCss(rgb: [number, number, number]): string {
  return `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`;
}

const OKABE_ITO: { name: string; rgb: [number, number, number] }[] = [
  { name: 'Orange', rgb: [230, 159, 0] },
  { name: 'Sky Blue', rgb: [86, 180, 233] },
  { name: 'Bluish Green', rgb: [0, 158, 115] },
  { name: 'Blue', rgb: [0, 114, 178] },
  { name: 'Vermilion', rgb: [213, 94, 0] },
];

const TRAFFIC_BAD: { name: string; rgb: [number, number, number] }[] = [
  { name: 'Red', rgb: [220, 38, 38] },
  { name: 'Green', rgb: [22, 163, 74] },
  { name: 'Amber', rgb: [217, 119, 6] },
  { name: 'Lime', rgb: [132, 204, 22] },
  { name: 'Teal', rgb: [13, 148, 136] },
];

export function PerceptualChannelOklchLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('channels');
  const [channel, setChannel] = useState<ChannelId>('position');
  const [guessRatio, setGuessRatio] = useState<number>(3.0);
  const [revealedGuess, setRevealedGuess] = useState(false);

  // OKLCH & CVD state
  const [cvdMode, setCvdMode] = useState<CvdMode>('normal');
  const [oklchL, setOklchL] = useState<number>(0.68);
  const [oklchC, setOklchC] = useState<number>(0.15);

  const trueRatio = SAMPLE_VALUES[3].value / SAMPLE_VALUES[0].value; // 64 / 18 = 3.56x
  const meta = CHANNEL_META[channel];

  const hues = [25, 85, 145, 215, 285];
  const oklchSwatches = useMemo(
    () => hues.map((h) => ({ h, rgb: oklchToRgb(oklchL, oklchC, h) })),
    [oklchL, oklchC]
  );
  const hslSwatches = useMemo(
    () => hues.map((h) => ({ h, rgb: hslToRgb(h, 85, 52) })),
    []
  );

  const pieTotal = SAMPLE_VALUES.reduce((acc, s) => acc + s.value, 0);

  return (
    <CustomLab
      title="Interactive Perception, Channel Accuracy & OKLCH / CVD Lab"
      badge="Lab 1"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`step-btn ${tab === 'channels' ? 'primary' : ''}`}
            onClick={() => setTab('channels')}
          >
            <Sliders size={13} /> Channel Accuracy
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'oklch' ? 'primary' : ''}`}
            onClick={() => setTab('oklch')}
          >
            <Palette size={13} /> OKLCH &amp; CVD
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setChannel('position');
              setGuessRatio(3.0);
              setRevealedGuess(false);
              setCvdMode('normal');
              setOklchL(0.68);
              setOklchC(0.15);
            }}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      {tab === 'channels' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div className="step-pills">
            {(Object.keys(CHANNEL_META) as ChannelId[]).map((id) => (
              <button
                key={id}
                type="button"
                className={`step-pill ${channel === id ? 'active' : ''}`}
                onClick={() => {
                  setChannel(id);
                  setRevealedGuess(false);
                }}
              >
                {CHANNEL_META[id].name}
              </button>
            ))}
          </div>

          <div className="lab-grid-2">
            {/* Visual Canvas */}
            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text)' }}>
                Same 4 Cache Latency Counts Encoded via {meta.name}
              </div>
              <svg
                viewBox="0 0 360 190"
                style={{ width: '100%', height: 'auto', display: 'block' }}
                role="img"
                aria-label={`Four cache values rendered with ${meta.name}`}
              >
                {channel === 'position' && (
                  <g>
                    <line x1="68" y1="20" x2="68" y2="162" stroke="var(--border-strong)" strokeWidth="1.5" />
                    <line x1="68" y1="162" x2="340" y2="162" stroke="var(--border-strong)" strokeWidth="1.5" />
                    {[0, 20, 40, 60].map((t) => {
                      const x = 68 + (t / 70) * 260;
                      return (
                        <g key={t}>
                          <line x1={x} y1="20" x2={x} y2="162" stroke="var(--border)" strokeDasharray="3 3" />
                          <text x={x} y="177" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
                            {t}
                          </text>
                        </g>
                      );
                    })}
                    {SAMPLE_VALUES.map((d, idx) => {
                      const y = 36 + idx * 34;
                      const x = 68 + (d.value / 70) * 260;
                      return (
                        <g key={d.label}>
                          <text x="60" y={y + 4} textAnchor="end" fontSize="10" fontWeight="600" fill="var(--text)">
                            {d.label}
                          </text>
                          <line x1="68" y1={y} x2={x} y2={y} stroke="var(--accent-border)" strokeWidth="2" />
                          <circle
                            cx={x}
                            cy={y}
                            r="6.5"
                            fill="var(--accent)"
                            style={{ transition: reducedMotion ? 'none' : 'cx 0.25s ease' }}
                          />
                        </g>
                      );
                    })}
                  </g>
                )}

                {channel === 'length' && (
                  <g>
                    {SAMPLE_VALUES.map((d, idx) => {
                      const y = 26 + idx * 36;
                      const offsets = [34, 118, 62, 16]; // staggered baselines!
                      const w = (d.value / 70) * 200;
                      return (
                        <g key={d.label}>
                          <text x="12" y={y + 15} fontSize="10" fontWeight="600" fill="var(--text)">
                            {d.label}
                          </text>
                          <rect
                            x={64 + offsets[idx]}
                            y={y + 2}
                            width={w}
                            height="18"
                            rx="4"
                            fill="var(--accent)"
                            style={{ transition: reducedMotion ? 'none' : 'width 0.25s ease' }}
                          />
                        </g>
                      );
                    })}
                    <text x="180" y="180" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
                      Staggered baselines force mental length comparison without a common zero line
                    </text>
                  </g>
                )}

                {channel === 'angle' && (() => {
                  let cumAngle = -Math.PI / 2;
                  const cx = 150;
                  const cy = 94;
                  const r = 68;
                  const colors = ['var(--accent)', 'var(--purple)', 'var(--teal)', 'var(--ok)'];
                  return (
                    <g>
                      {SAMPLE_VALUES.map((d, idx) => {
                        const slice = (d.value / pieTotal) * Math.PI * 2;
                        const x1 = cx + r * Math.cos(cumAngle);
                        const y1 = cy + r * Math.sin(cumAngle);
                        const endAngle = cumAngle + slice;
                        const x2 = cx + r * Math.cos(endAngle);
                        const y2 = cy + r * Math.sin(endAngle);
                        const largeArc = slice > Math.PI ? 1 : 0;
                        const path = `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;
                        cumAngle = endAngle;
                        return (
                          <g key={d.label}>
                            <path d={path} fill={colors[idx]} stroke="var(--bg-elevated)" strokeWidth="2" />
                            <rect x="245" y={38 + idx * 28} width="12" height="12" rx="3" fill={colors[idx]} />
                            <text x="264" y={48 + idx * 28} fontSize="10.5" fontWeight="600" fill="var(--text)">
                              {d.label}
                            </text>
                          </g>
                        );
                      })}
                    </g>
                  );
                })()}

                {(channel === 'area_true' || channel === 'area_buggy') && (
                  <g>
                    {SAMPLE_VALUES.map((d, idx) => {
                      const cx = 54 + idx * 82;
                      const cy = 90;
                      const r =
                        channel === 'area_true'
                          ? Math.sqrt(d.value / 64) * 34
                          : (d.value / 64) * 34;
                      return (
                        <g key={d.label}>
                          <circle
                            cx={cx}
                            cy={cy}
                            r={r}
                            fill={channel === 'area_buggy' ? 'var(--danger-soft)' : 'var(--warn-soft)'}
                            stroke={channel === 'area_buggy' ? 'var(--danger)' : 'var(--warn)'}
                            strokeWidth="2"
                          />
                          <text x={cx} y="156" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--text)">
                            {d.label}
                          </text>
                        </g>
                      );
                    })}
                    <text x="180" y="178" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
                      {channel === 'area_buggy'
                        ? 'Radius ∝ value → Area ratio is (64/18)² = 12.6× instead of 3.56×!'
                        : 'Area ∝ value (r ∝ √v) → Eye still compresses ratio by Stevens n ≈ 0.7'}
                    </text>
                  </g>
                )}

                {channel === 'luminance' && (
                  <g>
                    {SAMPLE_VALUES.map((d, idx) => {
                      const x = 22 + idx * 82;
                      const l = Math.round(88 - (d.value / 70) * 65);
                      return (
                        <g key={d.label}>
                          <rect
                            x={x}
                            y="34"
                            width="68"
                            height="90"
                            rx="8"
                            fill={`hsl(220, 14%, ${l}%)`}
                            stroke="var(--border-strong)"
                          />
                          <text x={x + 34} y="144" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--text)">
                            {d.label}
                          </text>
                        </g>
                      );
                    })}
                    <text x="180" y="174" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
                      Estimate Cache D / Cache A ratio from shade darkness alone
                    </text>
                  </g>
                )}
              </svg>
            </div>

            {/* Estimation Game & Diagnostics */}
            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text)' }}>{meta.rank}</span>
                <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--accent)' }}>
                  {meta.stevensExponent}
                </span>
              </div>
              <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                {meta.summary}
              </p>

              <div
                style={{
                  padding: '0.55rem 0.7rem',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--bg-subtle)',
                  border: '1px solid var(--border)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.45rem',
                }}
              >
                <div style={{ fontSize: '0.78rem', fontWeight: 650, color: 'var(--text)' }}>
                  Perceptual Estimation Check: How many times larger is Cache D than Cache A?
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <input
                    type="range"
                    min="1.5"
                    max="14"
                    step="0.1"
                    value={guessRatio}
                    onChange={(e) => setGuessRatio(Number(e.target.value))}
                    aria-label="Estimated ratio of Cache D to Cache A"
                    style={{ flex: 1 }}
                  />
                  <span className="mono" style={{ fontSize: '0.82rem', fontWeight: 700, minWidth: 52 }}>
                    {guessRatio.toFixed(1)}×
                  </span>
                </div>
                <button
                  type="button"
                  className="step-btn primary"
                  style={{ alignSelf: 'flex-start' }}
                  onClick={() => setRevealedGuess(true)}
                >
                  Check Against Ground Truth
                </button>
              </div>

              {revealedGuess && (
                <div
                  className={`lab-banner ${
                    Math.abs(guessRatio - trueRatio) <= 0.4 ? 'lab-banner--ok' : 'lab-banner--warn'
                  }`}
                  style={{ fontSize: '0.8rem' }}
                >
                  Ground truth: <strong>Cache D (64) / Cache A (18) = {trueRatio.toFixed(2)}×</strong> (Cache B = 42,
                  Cache C = 29). Your estimate was <strong>{guessRatio.toFixed(1)}×</strong> (error{' '}
                  {(((guessRatio - trueRatio) / trueRatio) * 100).toFixed(0)}%). Notice how much tighter estimates are
                  on Position vs. Area/Luminance!
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center' }}>
            <span style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
              <Eye size={13} /> CVD Filter:
            </span>
            {(
              [
                ['normal', 'Normal Trichromacy'],
                ['deuteranopia', 'Deuteranopia (M-cone off)'],
                ['protanopia', 'Protanopia (L-cone off)'],
                ['tritanopia', 'Tritanopia (S-cone off)'],
                ['grayscale', 'Grayscale Print'],
              ] as [CvdMode, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                className={`step-pill ${cvdMode === id ? 'active' : ''}`}
                onClick={() => setCvdMode(id)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="lab-grid-2">
            {/* HSL vs OKLCH lightness uniformity */}
            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text)' }}>
                1. Perceptual Lightness Uniformity: HSL (L=52%) vs. OKLCH (L={oklchL.toFixed(2)})
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                  OKLCH Lightness L = <strong className="mono">{oklchL.toFixed(2)}</strong>
                  <input
                    type="range"
                    min="0.45"
                    max="0.82"
                    step="0.02"
                    value={oklchL}
                    onChange={(e) => setOklchL(Number(e.target.value))}
                    style={{ width: '100%' }}
                  />
                </label>
                <label style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                  OKLCH Chroma C = <strong className="mono">{oklchC.toFixed(2)}</strong>
                  <input
                    type="range"
                    min="0.05"
                    max="0.22"
                    step="0.01"
                    value={oklchC}
                    onChange={(e) => setOklchC(Number(e.target.value))}
                    style={{ width: '100%' }}
                  />
                </label>
              </div>

              <div style={{ fontSize: '0.73rem', fontWeight: 650, color: 'var(--danger)' }}>
                HSL (S=85%, L=52% constant) — Relative Luminance Y jumps wildly:
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '0.35rem' }}>
                {hslSwatches.map((sw) => {
                  const sim = simulateCvd(sw.rgb, cvdMode);
                  const lum = relativeLuminance(sim);
                  return (
                    <div key={sw.h} style={{ textAlign: 'center' }}>
                      <div
                        style={{
                          height: 36,
                          borderRadius: 'var(--radius-xs)',
                          background: rgbCss(sim),
                          border: '1px solid var(--border-strong)',
                        }}
                      />
                      <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)', marginTop: 2 }}>
                        Y={lum.toFixed(2)}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div style={{ fontSize: '0.73rem', fontWeight: 650, color: 'var(--ok)' }}>
                OKLCH (L={oklchL.toFixed(2)}, C={oklchC.toFixed(2)}) — Relative Luminance Y stays balanced:
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '0.35rem' }}>
                {oklchSwatches.map((sw) => {
                  const sim = simulateCvd(sw.rgb, cvdMode);
                  const lum = relativeLuminance(sim);
                  return (
                    <div key={sw.h} style={{ textAlign: 'center' }}>
                      <div
                        style={{
                          height: 36,
                          borderRadius: 'var(--radius-xs)',
                          background: rgbCss(sim),
                          border: '1px solid var(--border-strong)',
                        }}
                      />
                      <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)', marginTop: 2 }}>
                        Y={lum.toFixed(2)}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Traffic-light vs Okabe-Ito CVD test */}
            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text)' }}>
                2. Categorical Palette Under {cvdMode.toUpperCase()}
              </div>
              <div style={{ fontSize: '0.73rem', fontWeight: 650, color: 'var(--danger)' }}>
                Naive Red-Green-Amber Traffic Palette (Collapses in Deuteranopia/Protanopia):
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '0.35rem' }}>
                {TRAFFIC_BAD.map((c) => {
                  const sim = simulateCvd(c.rgb, cvdMode);
                  return (
                    <div key={c.name} style={{ textAlign: 'center' }}>
                      <div
                        style={{
                          height: 38,
                          borderRadius: 'var(--radius-xs)',
                          background: rgbCss(sim),
                          border: '1px solid var(--border-strong)',
                        }}
                      />
                      <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', marginTop: 2 }}>{c.name}</div>
                    </div>
                  );
                })}
              </div>

              <div style={{ fontSize: '0.73rem', fontWeight: 650, color: 'var(--ok)', marginTop: '0.2rem' }}>
                Okabe–Ito CVD-Safe Palette (Separates Blue-Yellow + Luminance):
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '0.35rem' }}>
                {OKABE_ITO.map((c) => {
                  const sim = simulateCvd(c.rgb, cvdMode);
                  return (
                    <div key={c.name} style={{ textAlign: 'center' }}>
                      <div
                        style={{
                          height: 38,
                          borderRadius: 'var(--radius-xs)',
                          background: rgbCss(sim),
                          border: '1px solid var(--border-strong)',
                        }}
                      />
                      <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', marginTop: 2 }}>{c.name}</div>
                    </div>
                  );
                })}
              </div>

              <div className="lab-banner lab-banner--ok" style={{ fontSize: '0.77rem', marginTop: 'auto' }}>
                Notice under <strong>Deuteranopia</strong> or <strong>Protanopia</strong> (~8% of men): Naive Red,
                Green, Amber, and Lime collapse into muddy olives, whereas Okabe–Ito stays distinct across hues and
                luminance levels.
              </div>
            </div>
          </div>
        </div>
      )}
    </CustomLab>
  );
}
