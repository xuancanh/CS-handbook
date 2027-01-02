import { useMemo, useState } from 'react';
import { RotateCcw, Sun, Sparkles } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type TonemapId = 'clamp' | 'reinhard' | 'aces' | 'agx';

function srgbToLinear(c: number): number {
  const v = Math.max(0, Math.min(1, c));
  return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
}

function linearToSrgb(c: number): number {
  const v = Math.max(0, Math.min(1, c));
  return v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055;
}

function rgbToHex(r: number, g: number, b: number): string {
  const toByte = (x: number) =>
    Math.round(Math.max(0, Math.min(1, x)) * 255)
      .toString(16)
      .padStart(2, '0');
  return `#${toByte(r)}${toByte(g)}${toByte(b)}`;
}

function applyTonemapChannel(x: number, mode: TonemapId): number {
  const v = Math.max(0, x);
  if (mode === 'clamp') return Math.min(1, v);
  if (mode === 'reinhard') return v / (1 + v);
  if (mode === 'aces') {
    // Narkowicz 2015 ACES filmic approximation (scalar curve for visualization)
    const a = 2.51;
    const b = 0.03;
    const c = 2.43;
    const d = 0.59;
    const e = 0.14;
    return Math.max(0, Math.min(1, (v * (a * v + b)) / (v * (c * v + d) + e)));
  }
  // AgX-style log2 domain + sigmoid contrast approximation (illustrative 1D curve)
  const minEv = -12.47393;
  const maxEv = 4.026069;
  const clamped = Math.max(Math.pow(2, minEv), Math.min(Math.pow(2, maxEv), v));
  const t = (Math.log2(clamped) - minEv) / (maxEv - minEv);
  const t2 = t * t;
  const t3 = t2 * t;
  const t4 = t2 * t2;
  const t5 = t4 * t;
  const t6 = t4 * t2;
  const s =
    15.5 * t6 -
    40.14 * t5 +
    31.96 * t4 -
    6.868 * t3 +
    0.4298 * t2 +
    0.1191 * t -
    0.00232;
  return Math.max(0, Math.min(1, s));
}

function applyTonemapRgb(
  rgb: [number, number, number],
  mode: TonemapId
): [number, number, number] {
  if (mode !== 'agx') {
    return [
      applyTonemapChannel(rgb[0], mode),
      applyTonemapChannel(rgb[1], mode),
      applyTonemapChannel(rgb[2], mode),
    ];
  }
  // Approximate AgX inset matrix desaturation before sigmoid so bright hues roll off to white
  const [r, g, b] = rgb;
  const ir = 0.842479 * r + 0.078434 * g + 0.079224 * b;
  const ig = 0.042328 * r + 0.878469 * g + 0.079166 * b;
  const ib = 0.042376 * r + 0.078434 * g + 0.879143 * b;
  const tr = applyTonemapChannel(ir, 'agx');
  const tg = applyTonemapChannel(ig, 'agx');
  const tb = applyTonemapChannel(ib, 'agx');
  // Slight outset restoration (clamped safely to sRGB gamut)
  const or = 1.196879 * tr - 0.098021 * tg - 0.099029 * tb;
  const og = -0.052897 * tr + 1.151903 * tg - 0.098961 * tb;
  const ob = -0.052972 * tr - 0.098043 * tg + 1.151074 * tb;
  return [
    Math.max(0, Math.min(1, or)),
    Math.max(0, Math.min(1, og)),
    Math.max(0, Math.min(1, ob)),
  ];
}

const MODE_LABELS: Record<TonemapId, string> = {
  clamp: 'Hard Clamp',
  reinhard: 'Reinhard',
  aces: 'ACES Filmic',
  agx: 'AgX Inset',
};

const MODE_COLOR: Record<TonemapId, string> = {
  clamp: 'var(--danger)',
  reinhard: 'var(--warn)',
  aces: 'var(--accent)',
  agx: 'var(--ok)',
};

export function SrgbLinearTonemapLab() {
  const { reducedMotion } = useSlidePlayback();
  const [blendT, setBlendT] = useState(0.5);
  const [exposureEv, setExposureEv] = useState(1.0);
  const [mode, setMode] = useState<TonemapId>('aces');
  const [swatchHue, setSwatchHue] = useState<'red' | 'orange' | 'cyan'>('red');

  const exposureGain = Math.pow(2, exposureEv);

  // Classic Red + Green 50/50 blending comparison
  const blendMetrics = useMemo(() => {
    const rA = 1.0, gA = 0.0, bA = 0.0; // Pure sRGB Red
    const rB = 0.0, gB = 1.0, bB = 0.0; // Pure sRGB Green
    const t = blendT;

    // Buggy: blend directly in gamma-encoded sRGB
    const bugR = rA * (1 - t) + rB * t;
    const bugG = gA * (1 - t) + gB * t;
    const bugB = bA * (1 - t) + bB * t;
    const bugLum = 0.2126 * srgbToLinear(bugR) + 0.7152 * srgbToLinear(bugG) + 0.0722 * srgbToLinear(bugB);

    // Correct: decode to linear, blend, re-encode to sRGB
    const linR = srgbToLinear(rA) * (1 - t) + srgbToLinear(rB) * t;
    const linG = srgbToLinear(gA) * (1 - t) + srgbToLinear(gB) * t;
    const linB = srgbToLinear(bA) * (1 - t) + srgbToLinear(bB) * t;
    const corLum = 0.2126 * linR + 0.7152 * linG + 0.0722 * linB;
    const corR = linearToSrgb(linR);
    const corG = linearToSrgb(linG);
    const corB = linearToSrgb(linB);

    return {
      bugHex: rgbToHex(bugR, bugG, bugB),
      bugSrgb: [bugR, bugG, bugB] as [number, number, number],
      bugLum,
      corHex: rgbToHex(corR, corG, corB),
      corSrgb: [corR, corG, corB] as [number, number, number],
      corLum,
      lossPct: ((corLum - bugLum) / Math.max(corLum, 1e-4)) * 100,
    };
  }, [blendT]);

  // Base HDR linear radiance swatch
  const baseSwatch: [number, number, number] =
    swatchHue === 'red'
      ? [1.0, 0.04, 0.02]
      : swatchHue === 'orange'
        ? [1.0, 0.28, 0.02]
        : [0.03, 0.65, 1.0];

  const mappedSamples = useMemo(() => {
    const stops = [0.5, 1, 2, 4, 8, 16];
    return stops.map((mult) => {
      const hdr: [number, number, number] = [
        baseSwatch[0] * mult * exposureGain,
        baseSwatch[1] * mult * exposureGain,
        baseSwatch[2] * mult * exposureGain,
      ];
      const out = applyTonemapRgb(hdr, mode);
      const srgbOut: [number, number, number] = [
        linearToSrgb(out[0]),
        linearToSrgb(out[1]),
        linearToSrgb(out[2]),
      ];
      const peak = Math.max(hdr[0], hdr[1], hdr[2]);
      return { mult, peak, hex: rgbToHex(srgbOut[0], srgbOut[1], srgbOut[2]), out };
    });
  }, [baseSwatch, exposureGain, mode]);

  // SVG plot coordinates for tone-mapping curves across log2 radiance [-4, +4] -> [0.0625, 16]
  const curvePaths = useMemo(() => {
    const x0 = 56, y0 = 186, w = 380, h = 154;
    const minEv = -4;
    const maxEv = 4;
    const build = (id: TonemapId) => {
      const pts: string[] = [];
      for (let i = 0; i <= 80; i++) {
        const ev = minEv + (i / 80) * (maxEv - minEv);
        const rad = Math.pow(2, ev) * exposureGain;
        const yVal = applyTonemapChannel(rad, id);
        const px = x0 + ((ev - minEv) / (maxEv - minEv)) * w;
        const py = y0 - yVal * h;
        pts.push(`${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`);
      }
      return pts.join(' ');
    };
    return {
      clamp: build('clamp'),
      reinhard: build('reinhard'),
      aces: build('aces'),
      agx: build('agx'),
    };
  }, [exposureGain]);

  const transStyle = reducedMotion ? 'none' : 'all 180ms ease';

  return (
    <CustomLab
      title="Linear-Light Blending & HDR Tone-Mapping Lab"
      badge="Live Physics"
      actions={
        <button
          type="button"
          className="step-btn"
          onClick={() => {
            setBlendT(0.5);
            setExposureEv(1.0);
            setMode('aces');
            setSwatchHue('red');
          }}
        >
          <RotateCcw size={13} /> Reset
        </button>
      }
    >
      <div className="lab-grid-2" style={{ gap: 14, alignItems: 'start' }}>
        {/* Left: sRGB Gamma Bug vs Linear Blending */}
        <div className="panel-box" style={{ minWidth: 0 }}>
          <div className="panel-box-title" style={{ textTransform: 'none' }}>
            1. Gamma-Encoded Bug vs. Linear-Light Blend
          </div>
          <label style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 6 }}>
            <span>Mix weight t (Red → Green)</span>
            <strong style={{ fontFamily: 'var(--font-mono)' }}>{blendT.toFixed(2)}</strong>
          </label>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={blendT}
            onChange={(e) => setBlendT(Number(e.target.value))}
            style={{ width: '100%', marginBottom: 12 }}
          />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
            <div style={{ minWidth: 0 }}>
              <div
                style={{
                  height: 54,
                  borderRadius: 8,
                  background: blendMetrics.bugHex,
                  border: '1px solid var(--danger-border)',
                  transition: transStyle,
                }}
              />
              <div style={{ fontSize: 11.5, marginTop: 6, color: 'var(--danger)', fontWeight: 700 }}>
                Buggy sRGB Blend
              </div>
              <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                {blendMetrics.bugHex} · Y={blendMetrics.bugLum.toFixed(3)}
              </div>
            </div>
            <div style={{ minWidth: 0 }}>
              <div
                style={{
                  height: 54,
                  borderRadius: 8,
                  background: blendMetrics.corHex,
                  border: '1px solid var(--ok-border)',
                  transition: transStyle,
                }}
              />
              <div style={{ fontSize: 11.5, marginTop: 6, color: 'var(--ok)', fontWeight: 700 }}>
                Correct Linear Blend
              </div>
              <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                {blendMetrics.corHex} · Y={blendMetrics.corLum.toFixed(3)}
              </div>
            </div>
          </div>
          <div className="lab-banner lab-banner--warn" style={{ marginTop: 10, fontSize: 11.5 }}>
            Linear luminance lost by blending in gamma space:{' '}
            <strong style={{ fontFamily: 'var(--font-mono)' }}>
              {Math.max(0, blendMetrics.lossPct).toFixed(1)}%
            </strong>{' '}
            (pure mid-yellow collapses into muddy dark brown at t = 0.50).
          </div>
        </div>

        {/* Right: Tone Mapper Controls + Swatch Ramp */}
        <div className="panel-box" style={{ minWidth: 0 }}>
          <div className="panel-box-title" style={{ textTransform: 'none' }}>
            2. HDR Radiance Ramp &amp; Hue Desaturation
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 10 }}>
            {(['clamp', 'reinhard', 'aces', 'agx'] as TonemapId[]).map((id) => (
              <button
                key={id}
                type="button"
                className={`step-btn ${mode === id ? 'active' : ''}`}
                onClick={() => setMode(id)}
              >
                {MODE_LABELS[id]}
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <Sun size={14} color="var(--warn)" />
            <span style={{ fontSize: 12 }}>Exposure</span>
            <input
              type="range"
              min={-2}
              max={3}
              step={0.1}
              value={exposureEv}
              onChange={(e) => setExposureEv(Number(e.target.value))}
              style={{ flex: 1 }}
            />
            <strong style={{ fontSize: 12, fontFamily: 'var(--font-mono)', minWidth: 52, textAlign: 'right' }}>
              {exposureEv >= 0 ? '+' : ''}
              {exposureEv.toFixed(1)} EV
            </strong>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
            <Sparkles size={13} color="var(--accent)" />
            <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Emitter hue:</span>
            {(['red', 'orange', 'cyan'] as const).map((h) => (
              <button
                key={h}
                type="button"
                className={`step-btn ${swatchHue === h ? 'active' : ''}`}
                onClick={() => setSwatchHue(h)}
                style={{ fontSize: 11, padding: '2px 8px' }}
              >
                {h}
              </button>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, minmax(0, 1fr))', gap: 4 }}>
            {mappedSamples.map((s) => (
              <div key={s.mult} style={{ minWidth: 0, textAlign: 'center' }}>
                <div
                  style={{
                    height: 44,
                    borderRadius: 6,
                    background: s.hex,
                    border: '1px solid var(--border-strong)',
                    transition: transStyle,
                  }}
                />
                <div style={{ fontSize: 10, fontFamily: 'var(--font-mono)', marginTop: 3, color: 'var(--text-muted)' }}>
                  {s.peak.toFixed(1)}
                </div>
              </div>
            ))}
          </div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 6 }}>
            Labels show peak linear scene radiance before {MODE_LABELS[mode]}. Notice how Hard Clamp clips and shifts hues toward harsh yellow/magenta, whereas AgX gently desaturates highlights toward white.
          </div>
        </div>
      </div>

      {/* Response Curve SVG */}
      <div className="panel-box" style={{ marginTop: 12 }}>
        <svg
          viewBox="0 0 470 220"
          style={{ width: '100%', maxWidth: 680, height: 'auto', display: 'block', margin: '0 auto' }}
          role="img"
          aria-label="Tone mapping transfer curves plotting display luminance versus log2 scene radiance"
        >
          {/* Grid & axes */}
          <rect x="56" y="32" width="380" height="154" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
          {[0, 0.25, 0.5, 0.75, 1].map((yVal) => {
            const py = 186 - yVal * 154;
            return (
              <g key={yVal}>
                <line x1="56" y1={py} x2="436" y2={py} stroke="var(--border)" strokeDasharray="3 3" />
                <text x="48" y={py + 4} textAnchor="end" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {yVal.toFixed(2)}
                </text>
              </g>
            );
          })}
          {[-4, -2, 0, 2, 4].map((ev) => {
            const px = 56 + ((ev + 4) / 8) * 380;
            return (
              <g key={ev}>
                <line x1={px} y1="32" x2={px} y2="186" stroke="var(--border)" strokeDasharray="3 3" />
                <text x={px} y="201" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {ev >= 0 ? `+${ev}` : ev} EV
                </text>
              </g>
            );
          })}
          <text x="246" y="215" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
            Scene Linear Radiance (log2 scale, 0 EV = 1.0)
          </text>
          <text x="15" y="109" textAnchor="middle" fontSize="10" fill="var(--text-secondary)" transform="rotate(-90 15 109)">
            Display [0, 1]
          </text>

          {/* Curves */}
          {(['clamp', 'reinhard', 'aces', 'agx'] as TonemapId[]).map((id) => (
            <path
              key={id}
              d={curvePaths[id]}
              fill="none"
              stroke={MODE_COLOR[id]}
              strokeWidth={mode === id ? 3 : 1.5}
              opacity={mode === id ? 1 : 0.4}
              style={{ transition: transStyle }}
            />
          ))}

          {/* Legend */}
          <rect x="64" y="8" width="364" height="20" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
          {(['clamp', 'reinhard', 'aces', 'agx'] as TonemapId[]).map((id, idx) => (
            <g key={id} transform={`translate(${76 + idx * 88}, 18)`}>
              <line x1="0" y1="0" x2="14" y2="0" stroke={MODE_COLOR[id]} strokeWidth={mode === id ? 3 : 1.8} />
              <text x="19" y="3.5" fontSize="9.5" fontWeight={mode === id ? 700 : 500} fill="var(--text)">
                {MODE_LABELS[id]}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </CustomLab>
  );
}
