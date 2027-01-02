import { useMemo, useState } from 'react';
import { RotateCcw, RefreshCw } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type Strategy = 'light' | 'brdf' | 'naive' | 'balance' | 'power';

// Deterministic PRNG (Mulberry32) so comparisons are reproducible per seed
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function gaussianPdf(x: number, mu: number, sigma: number) {
  const z = (x - mu) / sigma;
  return Math.exp(-0.5 * z * z) / (sigma * Math.sqrt(2 * Math.PI));
}

function sampleTruncatedGaussian(rng: () => number, mu: number, sigma: number): number {
  const u1 = Math.max(1e-6, rng());
  const u2 = rng();
  const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
  return Math.min(1, Math.max(0, mu + z * sigma));
}

function sampleMixture(rng: () => number, mu: number, sigma: number): number {
  // Reflect smoothly inside [0, 1] approximation via clamping retry
  for (let k = 0; k < 6; k++) {
    const u1 = Math.max(1e-6, rng());
    const u2 = rng();
    const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
    const v = mu + z * sigma;
    if (v >= 0 && v <= 1) return v;
  }
  return sampleTruncatedGaussian(rng, mu, sigma);
}

// Compute exact integral over [0, 1] via dense midpoint rule
function integrateTrue(lightWidth: number, brdfWidth: number): number {
  const N = 400;
  let sum = 0;
  for (let i = 0; i < N; i++) {
    const x = (i + 0.5) / N;
    const L = Math.exp(-0.5 * Math.pow((x - 0.32) / lightWidth, 2)) * 2.5;
    const f = Math.exp(-0.5 * Math.pow((x - 0.62) / brdfWidth, 2)) * 2.0;
    sum += L * f;
  }
  return sum / N;
}

function misWeight(pa: number, pb: number, power: number): number {
  const ap = Math.pow(pa, power);
  const bp = Math.pow(pb, power);
  return ap / Math.max(1e-12, ap + bp);
}

function runTrial(
  seed: number,
  spp: number,
  lightWidth: number,
  brdfWidth: number,
  strategy: Strategy
): { estimate: number; maxSpike: number } {
  const rng = mulberry32(seed);
  const evalIntegrand = (x: number) => {
    const L = Math.exp(-0.5 * Math.pow((x - 0.32) / lightWidth, 2)) * 2.5;
    const f = Math.exp(-0.5 * Math.pow((x - 0.62) / brdfWidth, 2)) * 2.0;
    return L * f;
  };
  const pdfLight = (x: number) => gaussianPdf(x, 0.32, lightWidth);
  const pdfBrdf = (x: number) => gaussianPdf(x, 0.62, brdfWidth);

  let sum = 0;
  let maxSpike = 0;
  const half = Math.max(1, Math.floor(spp / 2));

  if (strategy === 'light') {
    for (let i = 0; i < spp; i++) {
      const x = sampleMixture(rng, 0.32, lightWidth);
      const contrib = evalIntegrand(x) / Math.max(1e-5, pdfLight(x));
      sum += contrib;
      if (contrib > maxSpike) maxSpike = contrib;
    }
    return { estimate: sum / spp, maxSpike };
  }
  if (strategy === 'brdf') {
    for (let i = 0; i < spp; i++) {
      const x = sampleMixture(rng, 0.62, brdfWidth);
      const contrib = evalIntegrand(x) / Math.max(1e-5, pdfBrdf(x));
      sum += contrib;
      if (contrib > maxSpike) maxSpike = contrib;
    }
    return { estimate: sum / spp, maxSpike };
  }

  for (let i = 0; i < half; i++) {
    const xL = sampleMixture(rng, 0.32, lightWidth);
    const pL_L = pdfLight(xL);
    const pB_L = pdfBrdf(xL);
    const wL = strategy === 'naive' ? 0.5 : misWeight(pL_L, pB_L, strategy === 'power' ? 2 : 1);
    const cL = (wL * evalIntegrand(xL)) / Math.max(1e-5, pL_L);

    const xB = sampleMixture(rng, 0.62, brdfWidth);
    const pL_B = pdfLight(xB);
    const pB_B = pdfBrdf(xB);
    const wB = strategy === 'naive' ? 0.5 : misWeight(pB_B, pL_B, strategy === 'power' ? 2 : 1);
    const cB = (wB * evalIntegrand(xB)) / Math.max(1e-5, pB_B);

    sum += cL + cB;
    maxSpike = Math.max(maxSpike, cL, cB);
  }
  return { estimate: sum / half, maxSpike };
}

export function VeachMisVarianceLab() {
  const { reducedMotion } = useSlidePlayback();
  const [lightWidth, setLightWidth] = useState(0.08);
  const [brdfWidth, setBrdfWidth] = useState(0.09);
  const [spp, setSpp] = useState(64);
  const [seed, setSeed] = useState(42);
  const [rrProb, setRrProb] = useState(0.75);

  const groundTruth = useMemo(
    () => integrateTrue(lightWidth, brdfWidth),
    [lightWidth, brdfWidth]
  );

  const strategies: { id: Strategy; label: string; color: string }[] = [
    { id: 'light', label: 'Light Sampling Only', color: 'var(--warn)' },
    { id: 'brdf', label: 'BRDF Sampling Only', color: 'var(--purple)' },
    { id: 'naive', label: 'Naive 50/50 Average', color: 'var(--danger)' },
    { id: 'balance', label: 'MIS Balance (β = 1)', color: 'var(--accent)' },
    { id: 'power', label: 'MIS Power (β = 2)', color: 'var(--ok)' },
  ];

  const stats = useMemo(() => {
    const trials = 40;
    return strategies.map((s) => {
      let sqErr = 0;
      let mean = 0;
      let worstSpike = 0;
      for (let t = 0; t < trials; t++) {
        const res = runTrial(seed * 97 + t * 13, spp, lightWidth, brdfWidth, s.id);
        mean += res.estimate;
        sqErr += Math.pow(res.estimate - groundTruth, 2);
        if (res.maxSpike > worstSpike) worstSpike = res.maxSpike;
      }
      const rmse = Math.sqrt(sqErr / trials);
      return {
        ...s,
        mean: mean / trials,
        rmse,
        relErr: groundTruth > 1e-5 ? rmse / groundTruth : 0,
        worstSpike,
      };
    });
  }, [seed, spp, lightWidth, brdfWidth, groundTruth]);

  const maxRel = Math.max(...stats.map((s) => s.relErr), 0.1);

  // Build SVG path for integrand, light PDF, BRDF PDF
  const svgPaths = useMemo(() => {
    const pts = 80;
    const makePath = (fn: (x: number) => number, scale: number) =>
      Array.from({ length: pts + 1 }, (_, i) => {
        const x = i / pts;
        const px = 20 + x * 360;
        const py = 128 - Math.min(112, fn(x) * scale);
        return `${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`;
      }).join(' ');

    return {
      light: makePath((x) => Math.exp(-0.5 * Math.pow((x - 0.32) / lightWidth, 2)), 95),
      brdf: makePath((x) => Math.exp(-0.5 * Math.pow((x - 0.62) / brdfWidth, 2)), 95),
      product: makePath(
        (x) =>
          Math.exp(-0.5 * Math.pow((x - 0.32) / lightWidth, 2)) *
          Math.exp(-0.5 * Math.pow((x - 0.62) / brdfWidth, 2)) *
          6,
        95
      ),
    };
  }, [lightWidth, brdfWidth]);

  // Russian Roulette expected variance multiplier (for binary Bernoulli weight 1/p)
  const rrVarFactor = 1 / Math.max(0.05, rrProb);
  const transitionStyle = reducedMotion ? 'none' : 'width 180ms ease';

  return (
    <CustomLab
      title="Veach MIS Variance & Russian Roulette Lab"
      badge="Interactive Lab"
      actions={
        <>
          <button type="button" className="step-btn primary" onClick={() => setSeed((s) => s + 1)}>
            <RefreshCw size={13} /> Resample (seed {seed})
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setLightWidth(0.08);
              setBrdfWidth(0.09);
              setSpp(64);
              setSeed(42);
              setRrProb(0.75);
            }}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div className="lab-banner lab-banner--ok">
          <span>
            Exact ground-truth integral <code>I = {groundTruth.toFixed(4)}</code> | Across 40 independent trials at{' '}
            <strong>{spp} spp</strong>, watch <strong>MIS Power (β = 2)</strong> crush firefly spikes when Light &amp;
            BRDF lobes disagree.
          </span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12 }}>
          <div className="panel-box" style={{ minWidth: 0 }}>
            <div className="panel-box-title">Lobe Geometry &amp; Sample Budget</div>
            <div style={{ display: 'grid', gap: 8, fontSize: 12 }}>
              <label style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <span>Light Solid-Angle Width σ_L: <strong>{lightWidth.toFixed(2)}</strong></span>
                <input type="range" min={3} max={25} value={Math.round(lightWidth * 100)} onChange={(e) => setLightWidth(Number(e.target.value) / 100)} />
              </label>
              <label style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <span>BRDF Glossy Width σ_B: <strong>{brdfWidth.toFixed(2)}</strong></span>
                <input type="range" min={3} max={25} value={Math.round(brdfWidth * 100)} onChange={(e) => setBrdfWidth(Number(e.target.value) / 100)} />
              </label>
              <div style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
                <span>Samples/Pixel:</span>
                {[16, 64, 256, 1024].map((n) => (
                  <button key={n} type="button" className={`step-btn ${spp === n ? 'active' : ''}`} onClick={() => setSpp(n)}>
                    {n}
                  </button>
                ))}
              </div>
              <label style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <span>Russian Roulette survival p: <strong>{rrProb.toFixed(2)}</strong> (var ×{rrVarFactor.toFixed(2)})</span>
                <input type="range" min={10} max={100} value={Math.round(rrProb * 100)} onChange={(e) => setRrProb(Number(e.target.value) / 100)} />
              </label>
            </div>
          </div>

          <div className="panel-box" style={{ minWidth: 0 }}>
            <div className="panel-box-title">Disjoint Light vs. BRDF Lobes (1D Slice)</div>
            <svg viewBox="0 0 400 148" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="1D plot showing light PDF, BRDF PDF, and their product integrand">
              <rect x="0" y="0" width="400" height="148" rx="6" fill="var(--bg-code)" stroke="var(--border)" />
              <line x1="20" y1="128" x2="380" y2="128" stroke="var(--border-strong)" strokeWidth="1.2" />
              <path d={svgPaths.light} fill="none" stroke="var(--warn)" strokeWidth="2.2" />
              <path d={svgPaths.brdf} fill="none" stroke="var(--purple)" strokeWidth="2.2" />
              <path d={svgPaths.product} fill="none" stroke="var(--ok)" strokeWidth="2.5" strokeDasharray="5 3" />
              <text x="26" y="18" fontSize="10" fill="var(--warn)" fontWeight="700">Light PDF p_L</text>
              <text x="128" y="18" fontSize="10" fill="var(--purple)" fontWeight="700">BRDF PDF p_B</text>
              <text x="234" y="18" fontSize="10" fill="var(--ok)" fontWeight="700">Integrand L·f (×6)</text>
              <text x="200" y="142" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                Direction ω ∈ [0, 1] — overlap is tiny when σ_L and σ_B are narrow!
              </text>
            </svg>
          </div>
        </div>

        <div className="panel-box">
          <div className="panel-box-title">Relative RMSE Across 40 Trials (Lower = Cleaner Image)</div>
          {stats.map((s) => (
            <div key={s.id} style={{ marginBottom: 8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, marginBottom: 2 }}>
                <span style={{ fontWeight: 700, color: s.color }}>{s.label}</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5 }}>
                  mean={s.mean.toFixed(3)} · relRMSE={(s.relErr * 100).toFixed(1)}% · peak={s.worstSpike.toFixed(1)}
                </span>
              </div>
              <div style={{ height: 11, background: 'var(--bg-muted)', borderRadius: 4, overflow: 'hidden' }}>
                <div
                  style={{
                    width: `${Math.max(2, (s.relErr / maxRel) * 100)}%`,
                    height: '100%',
                    background: s.color,
                    transition: transitionStyle,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </CustomLab>
  );
}
