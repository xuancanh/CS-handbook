import { useMemo, useState } from 'react';
import { RotateCcw, Layers } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type FilterMode = 'point' | 'bilinear' | 'trilinear' | 'aniso';

export function MipmapAnisoFilterLab() {
  const { reducedMotion } = useSlidePlayback();
  const [grazingDeg, setGrazingDeg] = useState(72);
  const [texScale, setTexScale] = useState(2.0);
  const [filter, setFilter] = useState<FilterMode>('aniso');
  const [maxAniso, setMaxAniso] = useState(8);

  const metrics = useMemo(() => {
    const rad = (grazingDeg * Math.PI) / 180;
    // Pixel footprint in UV texels: minor axis constant, major axis stretches as 1/cos(theta)
    const minor = texScale;
    const major = texScale / Math.max(Math.cos(rad), 0.08);
    const ratio = major / Math.max(minor, 1e-4);

    // Trilinear uses MAX edge (square mip -> overblurs minor axis!)
    const lodTrilinear = Math.max(0, Math.log2(major));
    // Anisotropic uses MIN edge (or major/maxAniso) -> sharp across horizon!
    const clampedRatio = Math.min(ratio, maxAniso);
    const anisoMajor = major / clampedRatio;
    const lodAniso = Math.max(0, Math.log2(Math.max(minor, anisoMajor)));

    const taps =
      filter === 'point'
        ? 1
        : filter === 'bilinear'
          ? 4
          : filter === 'trilinear'
            ? 8
            : Math.ceil(clampedRatio) * 8;

    return { minor, major, ratio, clampedRatio, lodTrilinear, lodAniso, taps };
  }, [grazingDeg, texScale, filter, maxAniso]);

  // SVG footprint geometry inside 260x180 texel space
  const cx = 130, cy = 96;
  const rx = Math.min(108, Math.max(12, metrics.major * 6.5));
  const ry = Math.min(64, Math.max(10, metrics.minor * 6.5));
  const isoR = rx; // Trilinear square half-width = major axis!
  const anisoTapCount = Math.max(1, Math.min(16, Math.ceil(metrics.clampedRatio)));
  const transStyle = reducedMotion ? 'none' : 'all 160ms ease';

  return (
    <CustomLab
      title="UV Footprint, Mipmap LOD & Anisotropic Filtering Lab"
      badge="Live TMU"
      actions={
        <button
          type="button"
          className="step-btn"
          onClick={() => {
            setGrazingDeg(72);
            setTexScale(2.0);
            setFilter('aniso');
            setMaxAniso(8);
          }}
        >
          <RotateCcw size={13} /> Reset
        </button>
      }
    >
      <div className="lab-grid-2" style={{ gap: 14, alignItems: 'center' }}>
        {/* Left: Controls & Exact Equations */}
        <div className="panel-box" style={{ minWidth: 0 }}>
          <div className="panel-box-title" style={{ textTransform: 'none' }}>
            1. Surface Grazing Angle &amp; Sampler Mode
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 10 }}>
            {([
              ['point', 'Nearest'],
              ['bilinear', 'Bilinear'],
              ['trilinear', 'Trilinear'],
              ['aniso', 'Anisotropic'],
            ] as [FilterMode, string][]).map(([id, label]) => (
              <button key={id} type="button" className={`step-btn ${filter === id ? 'active' : ''}`} onClick={() => setFilter(id)}>
                {label}
              </button>
            ))}
          </div>
          <label style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5 }}>
            <span>Surface tilt angle (0&deg; head-on &rarr; 82&deg; grazing)</span>
            <strong style={{ fontFamily: 'var(--font-mono)' }}>{grazingDeg}&deg;</strong>
          </label>
          <input type="range" min={0} max={82} step={1} value={grazingDeg} onChange={(e) => setGrazingDeg(Number(e.target.value))} style={{ width: '100%', marginBottom: 8 }} />

          <label style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5 }}>
            <span>Base texels / pixel (min axis |ddx|)</span>
            <strong style={{ fontFamily: 'var(--font-mono)' }}>{texScale.toFixed(1)}</strong>
          </label>
          <input type="range" min={0.5} max={4.0} step={0.1} value={texScale} onChange={(e) => setTexScale(Number(e.target.value))} style={{ width: '100%', marginBottom: 8 }} />

          {filter === 'aniso' && (
            <>
              <label style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5 }}>
                <span>Max Anisotropy clamp</span>
                <strong style={{ fontFamily: 'var(--font-mono)' }}>{maxAniso}&times;</strong>
              </label>
              <input type="range" min={2} max={16} step={2} value={maxAniso} onChange={(e) => setMaxAniso(Number(e.target.value))} style={{ width: '100%', marginBottom: 8 }} />
            </>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 8, marginTop: 6, fontFamily: 'var(--font-mono)', fontSize: 11.5 }}>
            <div style={{ padding: 6, borderRadius: 6, background: 'var(--bg-subtle)' }}>
              Aniso ratio: <strong>{metrics.ratio.toFixed(1)}:1</strong>
            </div>
            <div style={{ padding: 6, borderRadius: 6, background: 'var(--bg-subtle)' }}>
              TMU taps: <strong style={{ color: metrics.taps > 32 ? 'var(--warn)' : 'var(--ok)' }}>{metrics.taps}</strong>
            </div>
            <div style={{ padding: 6, borderRadius: 6, background: 'var(--danger-soft)' }}>
              Trilinear LOD: <strong>{metrics.lodTrilinear.toFixed(2)}</strong>
            </div>
            <div style={{ padding: 6, borderRadius: 6, background: 'var(--ok-soft)' }}>
              Aniso LOD: <strong>{metrics.lodAniso.toFixed(2)}</strong>
            </div>
          </div>
        </div>

        {/* Right: UV Space Footprint SVG */}
        <div className="panel-box" style={{ minWidth: 0 }}>
          <div className="panel-box-title" style={{ textTransform: 'none' }}>
            2. Screen Pixel Projected Into UV Texel Space
          </div>
          <svg
            viewBox="0 0 260 192"
            style={{ width: '100%', maxWidth: 320, height: 'auto', display: 'block', margin: '0 auto' }}
            role="img"
            aria-label="Pixel footprint projected onto UV texture showing isotropic trilinear over-blurring versus anisotropic multi-tap sampling"
          >
            <rect x="8" y="8" width="244" height="176" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
            {/* Texel grid */}
            {[28, 52, 76, 100, 124, 148, 172, 196, 220].map((x) => (
              <line key={x} x1={x} y1="8" x2={x} y2="184" stroke="var(--border)" strokeWidth="0.8" />
            ))}
            {[32, 56, 80, 104, 128, 152, 176].map((y) => (
              <line key={y} x1="8" y1={y} x2="252" y2={y} stroke="var(--border)" strokeWidth="0.8" />
            ))}

            {/* Trilinear square footprint (shows massive vertical overblur!) */}
            {filter === 'trilinear' && (
              <rect
                x={cx - isoR}
                y={Math.max(12, cy - isoR * 0.72)}
                width={isoR * 2}
                height={Math.min(164, isoR * 1.44)}
                fill="var(--danger-soft)"
                fillOpacity="0.45"
                stroke="var(--danger)"
                strokeWidth="1.8"
                strokeDasharray="4 3"
                style={{ transition: transStyle }}
              />
            )}

            {/* True elliptical pixel footprint */}
            <ellipse
              cx={cx}
              cy={cy}
              rx={rx}
              ry={ry}
              fill="var(--accent-soft)"
              fillOpacity="0.55"
              stroke="var(--accent)"
              strokeWidth="2.2"
              style={{ transition: transStyle }}
            />

            {/* Anisotropic tap line */}
            {filter === 'aniso' &&
              Array.from({ length: anisoTapCount }).map((_, i) => {
                const u = anisoTapCount === 1 ? 0 : i / (anisoTapCount - 1) - 0.5;
                const tx = cx + u * rx * 1.65;
                return (
                  <g key={i}>
                    <circle cx={tx} cy={cy} r={Math.min(14, ry * 0.65)} fill="var(--ok-soft)" fillOpacity="0.3" stroke="var(--ok)" strokeWidth="1" />
                    <circle cx={tx} cy={cy} r="2.8" fill="var(--ok)" />
                  </g>
                );
              })}
            {(filter === 'point' || filter === 'bilinear') && (
              <circle cx={cx} cy={cy} r={filter === 'point' ? 3.5 : 8} fill="var(--warn)" fillOpacity={filter === 'point' ? 1 : 0.4} stroke="var(--warn)" strokeWidth="1.5" />
            )}

            <text x="130" y="178" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
              Major axis: ddx ({metrics.major.toFixed(1)} tx) &middot; Minor axis: ddy ({metrics.minor.toFixed(1)} tx)
            </text>
          </svg>
          <div className={`lab-banner ${filter === 'aniso' ? 'lab-banner--ok' : filter === 'trilinear' ? 'lab-banner--warn' : 'lab-banner--danger'}`} style={{ marginTop: 8, fontSize: 11.5 }}>
            <Layers size={13} style={{ display: 'inline', marginRight: 5 }} />
            {filter === 'aniso'
              ? `Aniso places ${anisoTapCount} sharp trilinear tap(s) along the major axis — eliminating horizon blur!`
              : filter === 'trilinear'
                ? `Trilinear selects mip ${metrics.lodTrilinear.toFixed(1)} from the LONG axis, turning the narrow axis into blurry mush!`
                : 'No mipmaps selected — extreme grazing angles suffer heavy Moiré shimmering & cache thrashing!'}
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
