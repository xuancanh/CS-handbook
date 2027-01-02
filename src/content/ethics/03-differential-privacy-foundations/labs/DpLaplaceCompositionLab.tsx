import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ShieldCheck, AlertTriangle, Dices, RotateCcw } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type MechType = 'laplace' | 'gaussian';

function sampleLaplace(scale: number): number {
  const u = Math.random() - 0.5;
  return -scale * Math.sign(u) * Math.log(1 - 2 * Math.abs(u));
}

function sampleNormal(sigma: number): number {
  const u1 = Math.max(1e-12, Math.random());
  const u2 = Math.random();
  return sigma * Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
}

export function DpLaplaceCompositionLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mechanism, setMechanism] = useState<MechType>('laplace');
  const [epsPerQuery, setEpsPerQuery] = useState<number>(0.5);
  const [numQueries, setNumQueries] = useState<number>(10);
  const [deltaExp, setDeltaExp] = useState<number>(5); // 10^-deltaExp
  const [sensitivity, setSensitivity] = useState<number>(1);
  const [lastSample, setLastSample] = useState<{ noisy: number; noise: number; trialMae: number | null }>({
    noisy: 42.0,
    noise: 0.0,
    trialMae: null,
  });

  const curveOverlapRef = useRef<SVGPathElement>(null);

  const trueCount = 42;
  const delta = Math.pow(10, -deltaExp);

  // Per-query noise scale
  const laplaceScale = sensitivity / epsPerQuery;
  const gaussianSigma = (sensitivity * Math.sqrt(2 * Math.log(1.25 / delta))) / epsPerQuery;
  const activeScale = mechanism === 'laplace' ? laplaceScale : gaussianSigma;
  const expectedStd = mechanism === 'laplace' ? Math.SQRT2 * laplaceScale : gaussianSigma;

  // Composition totals across k queries
  const basicEps = numQueries * epsPerQuery;
  const advancedEps =
    Math.sqrt(2 * numQueries * Math.log(1 / delta)) * epsPerQuery +
    numQueries * epsPerQuery * (Math.exp(epsPerQuery) - 1);
  // zCDP / Moments Accountant approximation for Gaussian or bounded pure-DP conversion
  // Pure eps0-DP implies (eps0^2 / 2)-zCDP (Bun & Steinke 2016); Gaussian with sigma gives rho = (Delta/sigma)^2 / 2
  const rhoPerQuery =
    mechanism === 'laplace'
      ? 0.5 * epsPerQuery * epsPerQuery
      : Math.pow(sensitivity / gaussianSigma, 2) / 2;
  const totalRho = numQueries * rhoPerQuery;
  const zcdpEps = totalRho + 2 * Math.sqrt(totalRho * Math.log(1 / delta));

  // Choose tightest valid bound
  const bestEps =
    mechanism === 'laplace'
      ? Math.min(basicEps, advancedEps, zcdpEps)
      : Math.min(basicEps, zcdpEps);

  // Budget threshold (illustrative org SLO cap = 5.0)
  const budgetCap = 5.0;
  const budgetTone: 'ok' | 'warn' | 'danger' =
    bestEps <= 2.0 ? 'ok' : bestEps <= budgetCap ? 'warn' : 'danger';

  // Generate SVG density paths for M(D) centered at 42 and M(D') centered at 42 + sensitivity
  const xMin = trueCount - Math.max(8, activeScale * 4);
  const xMax = trueCount + sensitivity + Math.max(8, activeScale * 4);
  const svgW = 400;
  const svgH = 150;
  const padX = 24;
  const plotW = svgW - padX * 2;
  const baseLineY = 128;

  const pdf = (x: number, mu: number) => {
    if (mechanism === 'laplace') {
      return (1 / (2 * laplaceScale)) * Math.exp(-Math.abs(x - mu) / laplaceScale);
    }
    const z = (x - mu) / gaussianSigma;
    return (1 / (gaussianSigma * Math.sqrt(2 * Math.PI))) * Math.exp(-0.5 * z * z);
  };

  const peakPdf = pdf(trueCount, trueCount);
  const buildPath = (mu: number) => {
    const pts: string[] = [];
    const steps = 80;
    for (let i = 0; i <= steps; i++) {
      const xVal = xMin + (i / steps) * (xMax - xMin);
      const px = padX + (i / steps) * plotW;
      const py = baseLineY - (pdf(xVal, mu) / peakPdf) * 96;
      pts.push(`${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`);
    }
    return pts.join(' ');
  };

  const pathD = buildPath(trueCount);
  const pathDPrime = buildPath(trueCount + sensitivity);

  useEffect(() => {
    if (!curveOverlapRef.current || reducedMotion) return;
    gsap.fromTo(
      curveOverlapRef.current,
      { opacity: 0.45 },
      { opacity: 1, duration: 0.25, ease: 'power1.out' }
    );
  }, [epsPerQuery, mechanism, sensitivity, deltaExp, reducedMotion]);

  const drawOne = () => {
    const noise =
      mechanism === 'laplace' ? sampleLaplace(laplaceScale) : sampleNormal(gaussianSigma);
    setLastSample((prev) => ({
      ...prev,
      noise,
      noisy: trueCount + noise,
    }));
  };

  const run500 = () => {
    let absSum = 0;
    let lastNoise = 0;
    for (let i = 0; i < 500; i++) {
      lastNoise =
        mechanism === 'laplace' ? sampleLaplace(laplaceScale) : sampleNormal(gaussianSigma);
      absSum += Math.abs(lastNoise);
    }
    setLastSample({
      noise: lastNoise,
      noisy: trueCount + lastNoise,
      trialMae: absSum / 500,
    });
  };

  return (
    <CustomLab
      title="DP Noise Scale & Composition Accountant Simulator"
      badge="Interactive DP Lab"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button type="button" className="step-btn primary" onClick={drawOne}>
            <Dices size={13} /> Draw 1 Sample
          </button>
          <button type="button" className="step-btn" onClick={run500}>
            Run 500 Trials
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setMechanism('laplace');
              setEpsPerQuery(0.5);
              setNumQueries(10);
              setDeltaExp(5);
              setSensitivity(1);
              setLastSample({ noisy: 42.0, noise: 0.0, trialMae: null });
            }}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      {/* Budget Banner */}
      <div className={`lab-banner lab-banner--${budgetTone}`}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', fontSize: '0.83rem' }}>
          {budgetTone === 'ok' ? (
            <ShieldCheck size={16} style={{ color: 'var(--ok)', flexShrink: 0 }} />
          ) : (
            <AlertTriangle
              size={16}
              style={{ color: budgetTone === 'danger' ? 'var(--danger)' : 'var(--warn)', flexShrink: 0 }}
            />
          )}
          <span>
            <strong>Tightest Composed Privacy Loss:</strong>{' '}
            <span className="mono">ε_total = {bestEps.toFixed(2)}</span> at{' '}
            <span className="mono">δ = 10⁻{deltaExp}</span>{' '}
            {bestEps > budgetCap
              ? `(EXCEEDS org cap ε=${budgetCap}! Lower ε₀ or fewer queries k)`
              : '(Within org privacy budget SLO)'}
          </span>
        </div>
        <span className="mono" style={{ fontSize: '0.78rem', fontWeight: 700 }}>
          StdDev σ = {expectedStd.toFixed(2)}
        </span>
      </div>

      <div className="lab-grid-2">
        {/* Left: Controls */}
        <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
          <div className="panel-box-title" style={{ marginBottom: 0 }}>
            Mechanism &amp; Query Budget Parameters
          </div>

          <div style={{ display: 'flex', gap: '0.4rem' }}>
            <button
              type="button"
              className={`step-btn ${mechanism === 'laplace' ? 'active' : ''}`}
              onClick={() => setMechanism('laplace')}
            >
              Laplace (Pure ε-DP)
            </button>
            <button
              type="button"
              className={`step-btn ${mechanism === 'gaussian' ? 'active' : ''}`}
              onClick={() => setMechanism('gaussian')}
            >
              Gaussian ((ε,δ)-DP)
            </button>
          </div>

          <label className="slider-control">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Per-Query Privacy Loss (ε₀)</span>
              <strong className="mono">ε₀ = {epsPerQuery.toFixed(2)}</strong>
            </div>
            <input
              type="range"
              min={0.05}
              max={2.0}
              step={0.05}
              value={epsPerQuery}
              onChange={(e) => setEpsPerQuery(Number(e.target.value))}
            />
          </label>

          <label className="slider-control">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Sequential Queries (k)</span>
              <strong className="mono">k = {numQueries}</strong>
            </div>
            <input
              type="range"
              min={1}
              max={200}
              step={1}
              value={numQueries}
              onChange={(e) => setNumQueries(Number(e.target.value))}
            />
          </label>

          <label className="slider-control">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Sensitivity (Δf)</span>
              <strong className="mono">Δf = {sensitivity}</strong>
            </div>
            <input
              type="range"
              min={1}
              max={10}
              step={1}
              value={sensitivity}
              onChange={(e) => setSensitivity(Number(e.target.value))}
            />
          </label>

          <label className="slider-control">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Failure Tail δ (10⁻ˣ)</span>
              <strong className="mono">δ = 10⁻{deltaExp}</strong>
            </div>
            <input
              type="range"
              min={3}
              max={9}
              step={1}
              value={deltaExp}
              onChange={(e) => setDeltaExp(Number(e.target.value))}
            />
          </label>
        </div>

        {/* Right: Indistinguishability Plot & Composition Comparison */}
        <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
          <div className="panel-box-title" style={{ marginBottom: 0 }}>
            Neighboring Output Distributions: M(D) vs. M(D&apos;)
          </div>
          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            style={{ width: '100%', height: 'auto', display: 'block', background: 'var(--bg-subtle)', borderRadius: 6 }}
            role="img"
            aria-label="Output probability density curves for neighboring datasets D and D prime"
          >
            <line x1={padX} y1={baseLineY} x2={svgW - padX} y2={baseLineY} stroke="var(--border-strong)" />
            <path d={pathD} fill="none" stroke="var(--accent)" strokeWidth="2.2" />
            <path
              ref={curveOverlapRef}
              d={pathDPrime}
              fill="none"
              stroke="var(--purple)"
              strokeWidth="2.2"
              strokeDasharray="5 3"
            />
            <text x={32} y={20} fontSize="10" fontWeight="700" fill="var(--accent)">
              — M(D): μ={trueCount}
            </text>
            <text x={145} y={20} fontSize="10" fontWeight="700" fill="var(--purple)">
              -- M(D&apos;): μ={trueCount + sensitivity}
            </text>
            <text x={svgW - 28} y={20} textAnchor="end" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {mechanism === 'laplace' ? `b=${laplaceScale.toFixed(2)}` : `σ=${gaussianSigma.toFixed(2)}`}
            </text>
            <text x={svgW / 2} y={143} textAnchor="middle" fontSize="9" fill="var(--text-muted)">
              Higher ε₀ narrows curves → less overlap → weaker plausible deniability
            </text>
          </svg>

          <div className="kv-list" style={{ fontSize: '0.78rem' }}>
            <div className="kv-row">
              <span>Basic Composition (k · ε₀):</span>
              <strong className="mono">{basicEps.toFixed(2)}</strong>
            </div>
            {mechanism === 'laplace' && (
              <div className="kv-row">
                <span>Advanced Composition (Dwork et al.):</span>
                <strong className="mono">{advancedEps.toFixed(2)}</strong>
              </div>
            )}
            <div className="kv-row">
              <span>zCDP / Moments Accountant (ρ = {totalRho.toFixed(3)}):</span>
              <strong className="mono" style={{ color: 'var(--ok)' }}>
                {zcdpEps.toFixed(2)}
              </strong>
            </div>
            <div className="kv-row" style={{ borderTop: '1px solid var(--border)', paddingTop: '0.3rem' }}>
              <span>Last Sample (True = {trueCount}):</span>
              <strong className="mono">
                {lastSample.noisy.toFixed(2)} (noise {lastSample.noise >= 0 ? '+' : ''}
                {lastSample.noise.toFixed(2)})
              </strong>
            </div>
            {lastSample.trialMae !== null && (
              <div className="kv-row">
                <span>500-Trial Mean Absolute Error:</span>
                <strong className="mono" style={{ color: 'var(--accent)' }}>
                  {lastSample.trialMae.toFixed(2)}
                </strong>
              </div>
            )}
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
