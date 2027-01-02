import { useMemo, useState } from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type PresetId = 'plastic' | 'water' | 'gold' | 'copper' | 'iron';

const PRESETS: Record<PresetId, { label: string; metallic: number; f0: [number, number, number]; albedo: [number, number, number] }> = {
  plastic: { label: 'Red Plastic', metallic: 0.0, f0: [0.04, 0.04, 0.04], albedo: [0.82, 0.14, 0.12] },
  water: { label: 'Water', metallic: 0.0, f0: [0.02, 0.02, 0.02], albedo: [0.05, 0.25, 0.35] },
  gold: { label: 'Gold', metallic: 1.0, f0: [1.0, 0.766, 0.336], albedo: [1.0, 0.766, 0.336] },
  copper: { label: 'Copper', metallic: 1.0, f0: [0.955, 0.637, 0.538], albedo: [0.955, 0.637, 0.538] },
  iron: { label: 'Iron', metallic: 1.0, f0: [0.56, 0.57, 0.58], albedo: [0.56, 0.57, 0.58] },
};

function dGgx(nDotH: number, alpha: number): number {
  const a2 = alpha * alpha;
  const denom = nDotH * nDotH * (a2 - 1.0) + 1.0;
  return a2 / Math.max(Math.PI * denom * denom, 1e-6);
}

function gSchlickGgx(nDotX: number, k: number): number {
  return nDotX / Math.max(nDotX * (1.0 - k) + k, 1e-6);
}

function fSchlickScalar(vDotH: number, f0: number): number {
  const x = Math.max(0, Math.min(1, 1 - vDotH));
  return f0 + (1 - f0) * Math.pow(x, 5);
}

export function GgxMicrofacetBrdfLab() {
  const { reducedMotion } = useSlidePlayback();
  const [roughness, setRoughness] = useState(0.35);
  const [viewDeg, setViewDeg] = useState(45);
  const [preset, setPreset] = useState<PresetId>('gold');
  const [clearcoat, setClearcoat] = useState(0.0);

  const p = PRESETS[preset];
  const alpha = Math.max(0.04, roughness * roughness);
  const k = Math.pow(roughness + 1, 2) / 8.0; // Direct-light Smith k
  const f0Scalar = 0.2126 * p.f0[0] + 0.7152 * p.f0[1] + 0.0722 * p.f0[2];

  // Polar BRDF lobe SVG around upper hemisphere (fixed view V coming from left-up at viewDeg)
  const lobeData = useMemo(() => {
    const cx = 150, cy = 172, maxR = 128;
    const vr = (viewDeg * Math.PI) / 180;
    const vx = -Math.sin(vr);
    const vy = Math.cos(vr);

    const specPts: string[] = [];
    const coatPts: string[] = [];
    let maxVal = 0.001;
    const samples: { theta: number; spec: number; coat: number }[] = [];

    for (let i = -88; i <= 88; i += 2) {
      const lr = (i * Math.PI) / 180;
      const lx = Math.sin(lr);
      const ly = Math.cos(lr);
      const nDotL = Math.max(0.001, ly);
      const nDotV = Math.max(0.001, vy);
      let hx = lx + vx;
      let hy = ly + vy;
      const hLen = Math.hypot(hx, hy) || 1;
      hx /= hLen;
      hy /= hLen;
      const nDotH = Math.max(0, hy);
      const vDotH = Math.max(0, vx * hx + vy * hy);

      const D = dGgx(nDotH, alpha);
      const G = gSchlickGgx(nDotV, k) * gSchlickGgx(nDotL, k);
      const F = fSchlickScalar(vDotH, f0Scalar);
      const spec = (D * F * G) / Math.max(4 * nDotV * nDotL, 1e-4) * nDotL;

      const coatA = 0.08 * 0.08;
      const coatD = dGgx(nDotH, coatA);
      const coatF = fSchlickScalar(vDotH, 0.04) * clearcoat;
      const coatG = gSchlickGgx(nDotV, 0.14) * gSchlickGgx(nDotL, 0.14);
      const coat = (coatD * coatF * coatG) / Math.max(4 * nDotV * nDotL, 1e-4) * nDotL;

      maxVal = Math.max(maxVal, spec, coat);
      samples.push({ theta: lr, spec, coat });
    }

    // Soft compressed radius so sharp specular spikes stay readable
    const scaleR = (val: number) => maxR * Math.pow(val / maxVal, 0.42);
    samples.forEach((s, idx) => {
      const rs = scaleR(s.spec);
      const rc = scaleR(s.coat);
      specPts.push(`${idx === 0 ? 'M' : 'L'} ${(cx + Math.sin(s.theta) * rs).toFixed(1)} ${(cy - Math.cos(s.theta) * rs).toFixed(1)}`);
      coatPts.push(`${idx === 0 ? 'M' : 'L'} ${(cx + Math.sin(s.theta) * rc).toFixed(1)} ${(cy - Math.cos(s.theta) * rc).toFixed(1)}`);
    });

    // Peak D_GGX at N.H = 1 and Fresnel at grazing
    const peakD = dGgx(1.0, alpha);
    const fAtView = fSchlickScalar(vy, f0Scalar);
    const diffuseWt = (1 - p.metallic) * (1 - fAtView);
    return {
      specPath: `M ${cx} ${cy} ${specPts.join(' ')} Z`,
      coatPath: `M ${cx} ${cy} ${coatPts.join(' ')} Z`,
      vx, vy, peakD, fAtView, diffuseWt,
    };
  }, [alpha, k, f0Scalar, viewDeg, clearcoat, p.metallic]);

  // Fresnel F(theta) curve
  const fresnelPath = useMemo(() => {
    const x0 = 36, y0 = 104, w = 220, h = 84;
    const pts: string[] = [];
    for (let i = 0; i <= 40; i++) {
      const deg = (i / 40) * 90;
      const cosT = Math.cos((deg * Math.PI) / 180);
      const f = fSchlickScalar(cosT, f0Scalar);
      pts.push(`${i === 0 ? 'M' : 'L'} ${(x0 + (i / 40) * w).toFixed(1)} ${(y0 - f * h).toFixed(1)}`);
    }
    return pts.join(' ');
  }, [f0Scalar]);

  const transStyle = reducedMotion ? 'none' : 'all 150ms ease';

  return (
    <CustomLab
      title="Cook–Torrance GGX Microfacet BRDF & Fresnel Lab"
      badge="Live PBR"
      actions={
        <button
          type="button"
          className="step-btn"
          onClick={() => {
            setRoughness(0.35);
            setViewDeg(45);
            setPreset('gold');
            setClearcoat(0.0);
          }}
        >
          <RotateCcw size={13} /> Reset
        </button>
      }
    >
      <div className="lab-grid-2" style={{ gap: 14, alignItems: 'start' }}>
        {/* Left: Controls + Fresnel Curve */}
        <div className="panel-box" style={{ minWidth: 0 }}>
          <div className="panel-box-title" style={{ textTransform: 'none' }}>
            1. Material &amp; Viewing Geometry
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 10 }}>
            {(Object.keys(PRESETS) as PresetId[]).map((id) => (
              <button key={id} type="button" className={`step-btn ${preset === id ? 'active' : ''}`} onClick={() => setPreset(id)} style={{ fontSize: 11, padding: '3px 8px' }}>
                {PRESETS[id].label}
              </button>
            ))}
          </div>
          <label style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5 }}>
            <span>Perceptual Roughness r (&alpha; = r&sup2; = {alpha.toFixed(3)})</span>
            <strong style={{ fontFamily: 'var(--font-mono)' }}>{roughness.toFixed(2)}</strong>
          </label>
          <input type="range" min={0.12} max={1.0} step={0.01} value={roughness} onChange={(e) => setRoughness(Number(e.target.value))} style={{ width: '100%', marginBottom: 8 }} />

          <label style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5 }}>
            <span>View angle &theta;_v (0&deg; top &rarr; 82&deg; grazing)</span>
            <strong style={{ fontFamily: 'var(--font-mono)' }}>{viewDeg}&deg;</strong>
          </label>
          <input type="range" min={5} max={82} step={1} value={viewDeg} onChange={(e) => setViewDeg(Number(e.target.value))} style={{ width: '100%', marginBottom: 8 }} />

          <label style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5 }}>
            <span>Clearcoat Lobe (car paint / lacquer, IOR 1.5)</span>
            <strong style={{ fontFamily: 'var(--font-mono)' }}>{clearcoat.toFixed(2)}</strong>
          </label>
          <input type="range" min={0} max={1} step={0.05} value={clearcoat} onChange={(e) => setClearcoat(Number(e.target.value))} style={{ width: '100%', marginBottom: 10 }} />

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 6, fontSize: 11, fontFamily: 'var(--font-mono)', marginBottom: 8 }}>
            <div style={{ padding: 6, borderRadius: 6, background: 'var(--bg-subtle)' }}>
              D_peak<br /><strong>{lobeData.peakD.toFixed(2)}</strong>
            </div>
            <div style={{ padding: 6, borderRadius: 6, background: 'var(--accent-soft)' }}>
              F(&theta;_v)<br /><strong>{lobeData.fAtView.toFixed(3)}</strong>
            </div>
            <div style={{ padding: 6, borderRadius: 6, background: 'var(--ok-soft)' }}>
              k_D<br /><strong>{lobeData.diffuseWt.toFixed(3)}</strong>
            </div>
          </div>

          <svg viewBox="0 0 272 122" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Schlick Fresnel reflectance rising to 1.0 at 90 degrees grazing angle">
            <rect x="36" y="20" width="220" height="84" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
            <path d={fresnelPath} fill="none" stroke="var(--accent)" strokeWidth="2.5" style={{ transition: transStyle }} />
            <text x="146" y="13" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text-secondary)">
              Schlick Fresnel F(&theta;) — hits 1.0 at grazing!
            </text>
            <text x="36" y="117" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">0&deg;</text>
            <text x="256" y="117" textAnchor="end" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">90&deg;</text>
            <text x="30" y="26" textAnchor="end" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">1.0</text>
            <text x="30" y="104" textAnchor="end" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">0.0</text>
          </svg>
        </div>

        {/* Right: Polar GGX Lobe */}
        <div className="panel-box" style={{ minWidth: 0 }}>
          <div className="panel-box-title" style={{ textTransform: 'none' }}>
            2. Upper-Hemisphere GGX Specular Lobe (Normalized View)
          </div>
          <svg
            viewBox="0 0 300 198"
            style={{ width: '100%', maxWidth: 340, height: 'auto', display: 'block', margin: '0 auto' }}
            role="img"
            aria-label="Polar plot of Cook-Torrance GGX specular reflection lobe and optional clearcoat spike"
          >
            {/* Hemisphere arcs */}
            {[42, 85, 128].map((r) => (
              <path key={r} d={`M ${150 - r} 172 A ${r} ${r} 0 0 1 ${150 + r} 172`} fill="none" stroke="var(--border)" strokeDasharray="3 3" />
            ))}
            <line x1="16" y1="172" x2="284" y2="172" stroke="var(--text)" strokeWidth="2.5" />
            {/* Normal */}
            <line x1="150" y1="172" x2="150" y2="30" stroke="var(--ok)" strokeWidth="1.8" strokeDasharray="4 3" />
            <text x="150" y="22" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">N</text>
            {/* View vector */}
            <line x1="150" y1="172" x2={150 + lobeData.vx * 118} y2={172 - lobeData.vy * 118} stroke="var(--warn)" strokeWidth="2.2" />
            <text x={150 + lobeData.vx * 130} y={172 - lobeData.vy * 130} textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">V</text>

            {/* GGX Lobe */}
            <path d={lobeData.specPath} fill={p.metallic > 0.5 ? 'var(--warn-soft)' : 'var(--accent-soft)'} fillOpacity="0.72" stroke={p.metallic > 0.5 ? 'var(--warn)' : 'var(--accent)'} strokeWidth="2.2" style={{ transition: transStyle }} />

            {/* Optional Clearcoat Spike */}
            {clearcoat > 0.01 && (
              <path d={lobeData.coatPath} fill="var(--purple-soft)" fillOpacity="0.55" stroke="var(--purple)" strokeWidth="2" style={{ transition: transStyle }} />
            )}

            <circle cx="150" cy="172" r="4" fill="var(--text)" />
            <text x="150" y="191" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
              {p.metallic > 0.5 ? 'Conductor: tinted F0 specular, zero diffuse!' : 'Dielectric: neutral F0 specular + colored diffuse k_D'}
            </text>
          </svg>
          <div className="lab-banner lab-banner--ok" style={{ marginTop: 8, fontSize: 11.5 }}>
            <Sparkles size={13} style={{ display: 'inline', marginRight: 5 }} />
            Energy check: <code>k_S + k_D = {((lobeData.fAtView + lobeData.diffuseWt)).toFixed(3)}</code>{' '}
            {p.metallic > 0.5 ? '(metal absorbs all refracted light!)' : '(&le; 1.0 — physically conserved!).'}
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
