import { useMemo, useState } from 'react';
import { BarChart3, RotateCcw, Shuffle, TrendingDown } from 'lucide-react';
import { CustomLab, MathFormula } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabMode = 'simpson' | 'winsor' | 'bootstrap';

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

export function SimpsonBootstrapLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<LabMode>('simpson');

  // Mode 1: Simpson's Paradox
  const [treatShareMobile, setTreatShareMobile] = useState(80); // % of treatment assigned to harder Mobile segment
  const [ctrlShareMobile, setCtrlShareMobile] = useState(20); // % of control assigned to Mobile

  // Mode 2: Heavy-tail Winsorization
  const [whaleSpend, setWhaleSpend] = useState(1200); // outlier order value
  const [winsorCapPct, setWinsorCapPct] = useState(90); // cap at 90th or 80th or 100 (raw)

  // Mode 3: Bootstrap & Permutation
  const [seed, setSeed] = useState(42);
  const [nBoot, setNBoot] = useState(400);

  const simpson = useMemo(() => {
    // True stratum conversion rates (Treatment beats Control inside BOTH strata!)
    // Desktop: Ctrl 30%, Treat 35% (+5pp)
    // Mobile: Ctrl 10%, Treat 14% (+4pp)
    const nPerArm = 1000;
    const ctrlMobN = Math.round((nPerArm * ctrlShareMobile) / 100);
    const ctrlDeskN = nPerArm - ctrlMobN;
    const treatMobN = Math.round((nPerArm * treatShareMobile) / 100);
    const treatDeskN = nPerArm - treatMobN;

    const ctrlConv = ctrlDeskN * 0.3 + ctrlMobN * 0.1;
    const treatConv = treatDeskN * 0.35 + treatMobN * 0.14;
    const ctrlRate = (ctrlConv / nPerArm) * 100;
    const treatRate = (treatConv / nPerArm) * 100;
    const aggDiff = treatRate - ctrlRate;

    return {
      ctrlDeskN,
      ctrlMobN,
      treatDeskN,
      treatMobN,
      ctrlRate,
      treatRate,
      aggDiff,
      paradoxActive: aggDiff < 0,
    };
  }, [treatShareMobile, ctrlShareMobile]);

  const winsor = useMemo(() => {
    const base = [12, 15, 18, 20, 22, 24, 26, 28, 35];
    const data = [...base, whaleSpend];
    const sorted = [...data].sort((a, b) => a - b);
    const rawMean = data.reduce((s, v) => s + v, 0) / data.length;
    const median = (sorted[4] + sorted[5]) / 2;

    // Percentile cap
    const capVal =
      winsorCapPct === 100 ? whaleSpend : winsorCapPct === 90 ? 35 : 28;
    const winsorized = data.map((v) => Math.min(v, capVal));
    const winMean = winsorized.reduce((s, v) => s + v, 0) / winsorized.length;

    const std = (arr: number[], m: number) =>
      Math.sqrt(arr.reduce((s, v) => s + (v - m) ** 2, 0) / (arr.length - 1));

    return {
      rawMean,
      median,
      winMean,
      capVal,
      rawSd: std(data, rawMean),
      winSd: std(winsorized, winMean),
    };
  }, [whaleSpend, winsorCapPct]);

  const resample = useMemo(() => {
    // 10 observed differences / spend values: Control=[14, 18, 19, 22, 27], Treatment=[21, 24, 26, 30, 44]
    const ctrl = [14, 18, 19, 22, 27];
    const treat = [21, 24, 26, 30, 44];
    const obsDiff =
      treat.reduce((a, b) => a + b, 0) / treat.length -
      ctrl.reduce((a, b) => a + b, 0) / ctrl.length; // 29 - 20 = +9.0

    const rng = mulberry32(seed);
    const bootDiffs: number[] = [];
    const permDiffs: number[] = [];
    const pooled = [...ctrl, ...treat];

    for (let b = 0; b < nBoot; b++) {
      // Bootstrap: sample with replacement within each group
      let sT = 0;
      let sC = 0;
      for (let i = 0; i < 5; i++) {
        sT += treat[Math.floor(rng() * 5)];
        sC += ctrl[Math.floor(rng() * 5)];
      }
      bootDiffs.push(sT / 5 - sC / 5);

      // Permutation: shuffle pooled labels
      const copy = [...pooled];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      const pC = copy.slice(0, 5).reduce((a, x) => a + x, 0) / 5;
      const pT = copy.slice(5).reduce((a, x) => a + x, 0) / 5;
      permDiffs.push(pT - pC);
    }

    bootDiffs.sort((a, b) => a - b);
    const ciLow = bootDiffs[Math.floor(0.025 * nBoot)] ?? 0;
    const ciHigh = bootDiffs[Math.floor(0.975 * nBoot)] ?? 0;
    const extremePerm = permDiffs.filter((d) => Math.abs(d) >= Math.abs(obsDiff)).length;
    const permP = (extremePerm + 1) / (nBoot + 1);

    // 8 histogram bins from -6 to +22
    const bins = Array.from({ length: 8 }, (_, idx) => {
      const lo = -6 + idx * 3.5;
      const hi = lo + 3.5;
      const count = bootDiffs.filter((d) => d >= lo && (idx === 7 ? d <= hi : d < hi)).length;
      return { label: `${lo.toFixed(0)}`, count };
    });

    return { obsDiff, ciLow, ciHigh, permP, bins, maxBin: Math.max(...bins.map((b) => b.count), 1) };
  }, [seed, nBoot]);

  return (
    <CustomLab
      title="Simpson’s Paradox, Heavy-Tail Winsorization & Resampling Lab"
      badge="Interactive Lab"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`step-btn ${mode === 'simpson' ? 'active' : ''}`}
            onClick={() => setMode('simpson')}
          >
            <TrendingDown size={13} /> Simpson&apos;s Paradox
          </button>
          <button
            type="button"
            className={`step-btn ${mode === 'winsor' ? 'active' : ''}`}
            onClick={() => setMode('winsor')}
          >
            <BarChart3 size={13} /> Heavy-Tail Winsorizer
          </button>
          <button
            type="button"
            className={`step-btn ${mode === 'bootstrap' ? 'active' : ''}`}
            onClick={() => setMode('bootstrap')}
          >
            <Shuffle size={13} /> Bootstrap &amp; Permutation
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setTreatShareMobile(80);
              setCtrlShareMobile(20);
              setWhaleSpend(1200);
              setWinsorCapPct(90);
              setSeed(42);
              setNBoot(400);
            }}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      {mode === 'simpson' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div className="lab-grid-2">
            <label className="panel-box slider-control">
              <div className="kv-row">
                <span style={{ fontWeight: 600 }}>Treatment % on Mobile (Harder Segment)</span>
                <span className="mono">{treatShareMobile}%</span>
              </div>
              <input
                type="range"
                min={10}
                max={90}
                value={treatShareMobile}
                onChange={(e) => setTreatShareMobile(Number(e.target.value))}
              />
              <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                Desktop conv: 35% (Treat) vs 30% (Ctrl) | Mobile conv: 14% (Treat) vs 10% (Ctrl)
              </span>
            </label>

            <label className="panel-box slider-control">
              <div className="kv-row">
                <span style={{ fontWeight: 600 }}>Control % on Mobile (Harder Segment)</span>
                <span className="mono">{ctrlShareMobile}%</span>
              </div>
              <input
                type="range"
                min={10}
                max={90}
                value={ctrlShareMobile}
                onChange={(e) => setCtrlShareMobile(Number(e.target.value))}
              />
              <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                Balance both sliders (e.g., 50%/50%) to watch the paradox vanish!
              </span>
            </label>
          </div>

          <div className="lab-grid-3">
            <div className="panel-box">
              <div className="panel-box-title">Within-Stratum Truth</div>
              <div className="kv-list">
                <div className="kv-row">
                  <span>Desktop Lift:</span>
                  <span className="mono" style={{ color: 'var(--ok)', fontWeight: 700 }}>+5.0 pp (35% vs 30%)</span>
                </div>
                <div className="kv-row">
                  <span>Mobile Lift:</span>
                  <span className="mono" style={{ color: 'var(--ok)', fontWeight: 700 }}>+4.0 pp (14% vs 10%)</span>
                </div>
              </div>
            </div>

            <div className="panel-box">
              <div className="panel-box-title">Pooled Aggregate Conversion</div>
              <div className="kv-list">
                <div className="kv-row">
                  <span>Control Pooled:</span>
                  <span className="mono">{simpson.ctrlRate.toFixed(1)}%</span>
                </div>
                <div className="kv-row">
                  <span>Treatment Pooled:</span>
                  <span className="mono">{simpson.treatRate.toFixed(1)}%</span>
                </div>
              </div>
            </div>

            <div className="panel-box">
              <div className="panel-box-title">Aggregate Lift Sign</div>
              <div
                className="mono"
                style={{
                  fontSize: '1.2rem',
                  fontWeight: 700,
                  color: simpson.paradoxActive ? 'var(--danger)' : 'var(--ok)',
                }}
              >
                {simpson.aggDiff >= 0 ? '+' : ''}
                {simpson.aggDiff.toFixed(1)} pp
              </div>
              <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                {simpson.paradoxActive ? 'SIMPSON REVERSAL ACTIVE' : 'Consistent with strata'}
              </div>
            </div>
          </div>

          <div className={`lab-banner ${simpson.paradoxActive ? 'lab-banner--danger' : 'lab-banner--ok'}`}>
            <span style={{ fontSize: '0.84rem' }}>
              {simpson.paradoxActive
                ? 'PARADOX TRIGGERED: Treatment beats Control in BOTH Desktop (+5 pp) and Mobile (+4 pp), yet pooled conversion looks worse because Treatment absorbed far more Mobile traffic!'
                : 'NO REVERSAL: Subgroup proportions are close enough that the pooled lift keeps the positive direction of both strata.'}
            </span>
          </div>
        </div>
      )}

      {mode === 'winsor' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div className="lab-grid-2">
            <label className="panel-box slider-control">
              <div className="kv-row">
                <span style={{ fontWeight: 600 }}>Single Whale Order Value ($)</span>
                <span className="mono">${whaleSpend}</span>
              </div>
              <input
                type="range"
                min={40}
                max={2500}
                step={20}
                value={whaleSpend}
                onChange={(e) => setWhaleSpend(Number(e.target.value))}
              />
              <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                Other 9 orders are $12–$35. Drag the whale outlier to watch raw mean explode!
              </span>
            </label>

            <div className="panel-box">
              <div className="panel-box-title">Winsorization Threshold</div>
              <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                {[100, 90, 80].map((pct) => (
                  <button
                    key={pct}
                    type="button"
                    className={`step-btn ${winsorCapPct === pct ? 'active' : ''}`}
                    onClick={() => setWinsorCapPct(pct)}
                  >
                    {pct === 100 ? 'No Cap (Raw)' : `Cap at P${pct}`}
                  </button>
                ))}
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.4rem' }}>
                Active cap ceiling: <strong className="mono">${winsor.capVal}</strong> (keeps n=10 intact!)
              </div>
            </div>
          </div>

          <div className="lab-grid-3">
            <div className="panel-box">
              <div className="panel-box-title">Raw Sample Mean &amp; SD</div>
              <div className="mono" style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--danger)' }}>
                ${winsor.rawMean.toFixed(2)}
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                SD: ${winsor.rawSd.toFixed(1)} (exploded by 1 user)
              </div>
            </div>
            <div className="panel-box">
              <div className="panel-box-title">Winsorized Mean &amp; SD</div>
              <div className="mono" style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--accent)' }}>
                ${winsor.winMean.toFixed(2)}
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                SD: ${winsor.winSd.toFixed(1)} (high power!)
              </div>
            </div>
            <div className="panel-box">
              <div className="panel-box-title">Sample Median (50% Breakdown)</div>
              <div className="mono" style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--ok)' }}>
                ${winsor.median.toFixed(2)}
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                Unchanged no matter how large the whale gets
              </div>
            </div>
          </div>
        </div>
      )}

      {mode === 'bootstrap' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div className="lab-grid-2">
            <div className="panel-box">
              <div className="panel-box-title">Resampling Controls (Ctrl Mean=20, Treat Mean=29)</div>
              <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <button type="button" className="step-btn primary" onClick={() => setSeed((s) => s + 1)}>
                  <Shuffle size={13} /> New Resample Seed (#{seed})
                </button>
                {[200, 400, 1000].map((b) => (
                  <button
                    key={b}
                    type="button"
                    className={`step-btn ${nBoot === b ? 'active' : ''}`}
                    onClick={() => setNBoot(b)}
                  >
                    B = {b}
                  </button>
                ))}
              </div>
            </div>

            <div className="panel-box">
              <div className="panel-box-title">Nonparametric Inference Results</div>
              <div className="kv-list">
                <div className="kv-row">
                  <span>Observed Diff (<MathFormula tex="\bar{T} - \bar{C}" />):</span>
                  <span className="mono" style={{ fontWeight: 700 }}>+${resample.obsDiff.toFixed(2)}</span>
                </div>
                <div className="kv-row">
                  <span>95% Bootstrap Percentile CI:</span>
                  <span className="mono" style={{ color: 'var(--accent)', fontWeight: 700 }}>
                    [{resample.ciLow.toFixed(2)}, {resample.ciHigh.toFixed(2)}]
                  </span>
                </div>
                <div className="kv-row">
                  <span>Two-Sided Permutation p-value:</span>
                  <span className="mono" style={{ color: 'var(--ok)', fontWeight: 700 }}>
                    p = {resample.permP.toFixed(4)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="panel-box">
            <div className="panel-box-title">Empirical Bootstrap Distribution of Mean Difference ({nBoot} Draws)</div>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '0.45rem', height: 96, paddingTop: '0.5rem' }}>
              {resample.bins.map((b) => (
                <div
                  key={b.label}
                  style={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    height: '100%',
                    justifyContent: 'flex-end',
                  }}
                >
                  <div
                    style={{
                      width: '100%',
                      height: `${Math.max(4, (b.count / resample.maxBin) * 70)}px`,
                      background: Number(b.label) >= 0 ? 'var(--accent)' : 'var(--warn)',
                      borderRadius: '4px 4px 0 0',
                      transition: reducedMotion ? 'none' : 'height 0.2s ease',
                    }}
                    title={`Bin >= ${b.label}: ${b.count}`}
                  />
                  <span className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)', marginTop: 3 }}>
                    {b.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </CustomLab>
  );
}
