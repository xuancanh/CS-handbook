import { useMemo, useState } from 'react';
import { Activity, Calculator, RotateCcw, Sigma } from 'lucide-react';
import { CustomLab, MathFormula } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'power' | 'delta' | 'msprt';

// Standard normal CDF approximation (Abramowitz & Stegun)
function normCdf(x: number): number {
  const t = 1 / (1 + 0.2316419 * Math.abs(x));
  const d = 0.3989422804014327 * Math.exp((-x * x) / 2);
  const p =
    d *
    t *
    (0.31938153 +
      t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
  return x >= 0 ? 1 - p : p;
}

function normPdf(x: number): number {
  return 0.3989422804014327 * Math.exp((-x * x) / 2);
}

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

export function SequentialMsprtPowerLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('power');

  // Tab 1: Power, MDE, Gelman-Carlin Type S / Type M
  const [trueEffect, setTrueEffect] = useState(0.5); // true delta in pp (e.g., 0.5pp)
  const [seDiff, setSeDiff] = useState(0.6); // SE of difference in pp
  const [alphaLevel, setAlphaLevel] = useState(0.05);

  // Tab 2: Delta Method vs Naive Ratio Variance
  const [viewsPerUser, setViewsPerUser] = useState(10);
  const [withinUserCorr, setWithinUserCorr] = useState(0.35); // rho across user's impressions

  // Tab 3: Peeking vs mSPRT
  const [trueLiftSeq, setTrueLiftSeq] = useState(0.0); // 0 = Null (H0), 0.15 = Real Lift
  const [seqSeed, setSeqSeed] = useState(7);

  const powerCalc = useMemo(() => {
    const zCrit = alphaLevel === 0.01 ? 2.576 : alphaLevel === 0.05 ? 1.96 : 1.645;
    const ncp = trueEffect / seDiff; // non-centrality D / SE
    const pRight = 1 - normCdf(zCrit - ncp);
    const pLeft = normCdf(-zCrit - ncp);
    const power = pRight + pLeft;
    const typeS = power > 1e-6 ? (pLeft / power) * 100 : 0;

    // Expected |Z| given |Z| > zCrit, then multiply by SE / trueEffect for Type M exaggeration
    const a = zCrit - ncp;
    const b = -zCrit - ncp;
    const num =
      trueEffect * (1 - normCdf(a) + normCdf(b)) + seDiff * (normPdf(a) + normPdf(b));
    // Exact conditional expectation of |Z*SE| / trueEffect via truncated normal symmetry
    const expAbsZ =
      power > 1e-6
        ? (ncp * (1 - normCdf(a) - normCdf(b)) + (normPdf(a) + normPdf(b))) / power
        : zCrit;
    const typeM = trueEffect > 0.01 ? (expAbsZ * seDiff) / trueEffect : 10;
    const mde80 = (zCrit + 0.8416) * seDiff;
    void num;

    return { zCrit, ncp, power, typeS, typeM, mde80 };
  }, [trueEffect, seDiff, alphaLevel]);

  const deltaCalc = useMemo(() => {
    // Baseline CTR p = 0.10, nUsers = 1000 per arm
    // Under clustered views m = viewsPerUser with intra-user correlation rho:
    // DEFF = 1 + (m - 1) * rho -> True SE(CTR) = sqrt(DEFF) * Naive_SE
    const p = 0.1;
    const nUsers = 1000;
    const totalViews = nUsers * viewsPerUser;
    const naiveVar = (p * (1 - p)) / totalViews;
    const deff = 1 + (viewsPerUser - 1) * withinUserCorr;
    const deltaVar = naiveVar * deff;
    const naiveSe = Math.sqrt(naiveVar) * 100;
    const deltaSe = Math.sqrt(deltaVar) * 100;
    const seRatio = deltaSe / naiveSe;
    // Actual Type I error when using naive SE while true SE is sqrt(DEFF) larger
    const actualFpr = 2 * (1 - normCdf(1.96 / seRatio)) * 100;
    return { naiveSe, deltaSe, seRatio, deff, actualFpr };
  }, [viewsPerUser, withinUserCorr]);

  const seqSim = useMemo(() => {
    const rng = mulberry32(seqSeed);
    const tau2 = 0.04; // mSPRT mixing variance
    const sigma2 = 1.0;
    const looks = 30;
    const steps: {
      day: number;
      n: number;
      naiveP: number;
      msprtLambda: number;
      naiveHit: boolean;
      msprtHit: boolean;
    }[] = [];

    let sumX = 0;
    let naiveEverRejected = false;
    let msprtEverRejected = false;
    const threshold = 1 / 0.05; // 20

    for (let day = 1; day <= looks; day++) {
      // 40 observations per day
      for (let j = 0; j < 40; j++) {
        // Box-Muller normal
        const u1 = Math.max(1e-9, rng());
        const u2 = rng();
        const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
        sumX += trueLiftSeq + z;
      }
      const n = day * 40;
      const mean = sumX / n;
      const zStat = Math.abs(mean) / Math.sqrt(sigma2 / n);
      const naiveP = 2 * (1 - normCdf(zStat));

      // Johari et al. Normal mSPRT mixture likelihood ratio Lambda_n
      const v = sigma2 / n;
      const msprtLambda =
        Math.sqrt(v / (v + tau2)) *
        Math.exp((mean * mean * tau2) / (2 * v * (v + tau2)));

      if (naiveP < 0.05) naiveEverRejected = true;
      if (msprtLambda >= threshold) msprtEverRejected = true;

      steps.push({
        day,
        n,
        naiveP,
        msprtLambda,
        naiveHit: naiveP < 0.05,
        msprtHit: msprtLambda >= threshold,
      });
    }

    return { steps, naiveEverRejected, msprtEverRejected, threshold };
  }, [trueLiftSeq, seqSeed]);

  return (
    <CustomLab
      title="Power / Type S-M, Delta Method Variance & mSPRT Sequential Lab"
      badge="Interactive Lab"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`step-btn ${tab === 'power' ? 'active' : ''}`}
            onClick={() => setTab('power')}
          >
            <Calculator size={13} /> Power &amp; Type S/M
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'delta' ? 'active' : ''}`}
            onClick={() => setTab('delta')}
          >
            <Sigma size={13} /> Delta Method Ratio SE
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'msprt' ? 'active' : ''}`}
            onClick={() => setTab('msprt')}
          >
            <Activity size={13} /> Peeking vs. mSPRT
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setTrueEffect(0.5);
              setSeDiff(0.6);
              setAlphaLevel(0.05);
              setViewsPerUser(10);
              setWithinUserCorr(0.35);
              setTrueLiftSeq(0.0);
              setSeqSeed(7);
            }}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      {tab === 'power' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div className="lab-grid-3">
            <label className="panel-box slider-control">
              <div className="kv-row">
                <span style={{ fontWeight: 600 }}>True Lift (pp)</span>
                <span className="mono">{trueEffect.toFixed(2)} pp</span>
              </div>
              <input
                type="range"
                min={0.1}
                max={2.5}
                step={0.05}
                value={trueEffect}
                onChange={(e) => setTrueEffect(Number(e.target.value))}
              />
            </label>

            <label className="panel-box slider-control">
              <div className="kv-row">
                <span style={{ fontWeight: 600 }}>Standard Error (SE)</span>
                <span className="mono">{seDiff.toFixed(2)} pp</span>
              </div>
              <input
                type="range"
                min={0.15}
                max={1.5}
                step={0.05}
                value={seDiff}
                onChange={(e) => setSeDiff(Number(e.target.value))}
              />
            </label>

            <div className="panel-box">
              <div className="panel-box-title">Significance Level (alpha)</div>
              <div style={{ display: 'flex', gap: '0.35rem' }}>
                {[0.1, 0.05, 0.01].map((a) => (
                  <button
                    key={a}
                    type="button"
                    className={`step-btn ${alphaLevel === a ? 'active' : ''}`}
                    onClick={() => setAlphaLevel(a)}
                  >
                    {a}
                  </button>
                ))}
              </div>
              <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
                80%-Power MDE: <strong className="mono">{powerCalc.mde80.toFixed(2)} pp</strong>
              </div>
            </div>
          </div>

          <div className="lab-grid-3">
            <div className="panel-box">
              <div className="panel-box-title">Statistical Power (1 - beta)</div>
              <div
                className="mono"
                style={{
                  fontSize: '1.25rem',
                  fontWeight: 700,
                  color: powerCalc.power >= 0.8 ? 'var(--ok)' : 'var(--warn)',
                }}
              >
                {(powerCalc.power * 100).toFixed(1)}%
              </div>
              <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                SNR (D / SE) = {powerCalc.ncp.toFixed(2)}
              </div>
            </div>

            <div className="panel-box">
              <div className="panel-box-title">Gelman–Carlin Type S (Sign Error)</div>
              <div
                className="mono"
                style={{
                  fontSize: '1.25rem',
                  fontWeight: 700,
                  color: powerCalc.typeS > 2 ? 'var(--danger)' : 'var(--ok)',
                }}
              >
                {powerCalc.typeS.toFixed(2)}%
              </div>
              <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                Chance a &ldquo;significant&rdquo; hit has the WRONG sign!
              </div>
            </div>

            <div className="panel-box">
              <div className="panel-box-title">Type M (Exaggeration Ratio)</div>
              <div
                className="mono"
                style={{
                  fontSize: '1.25rem',
                  fontWeight: 700,
                  color: powerCalc.typeM > 1.5 ? 'var(--danger)' : 'var(--ok)',
                }}
              >
                {powerCalc.typeM.toFixed(2)}x
              </div>
              <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                Winner&apos;s curse inflation among p &lt; {alphaLevel}
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'delta' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div className="lab-grid-2">
            <label className="panel-box slider-control">
              <div className="kv-row">
                <span style={{ fontWeight: 600 }}>Avg Views per User (m)</span>
                <span className="mono">{viewsPerUser}</span>
              </div>
              <input
                type="range"
                min={1}
                max={30}
                value={viewsPerUser}
                onChange={(e) => setViewsPerUser(Number(e.target.value))}
              />
            </label>

            <label className="panel-box slider-control">
              <div className="kv-row">
                <span style={{ fontWeight: 600 }}>Within-User Click Correlation (rho)</span>
                <span className="mono">{withinUserCorr.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={0}
                max={0.8}
                step={0.05}
                value={withinUserCorr}
                onChange={(e) => setWithinUserCorr(Number(e.target.value))}
              />
            </label>
          </div>

          <div className="lab-grid-3">
            <div className="panel-box">
              <div className="panel-box-title">Naive Binomial SE (Broken)</div>
              <div className="mono" style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--warn)' }}>
                {deltaCalc.naiveSe.toFixed(3)} pp
              </div>
              <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                Pretends all {viewsPerUser * 1000} views are independent
              </div>
            </div>
            <div className="panel-box">
              <div className="panel-box-title">Clustered Delta Method SE</div>
              <div className="mono" style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--accent)' }}>
                {deltaCalc.deltaSe.toFixed(3)} pp ({deltaCalc.seRatio.toFixed(2)}x)
              </div>
              <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                DEFF = {deltaCalc.deff.toFixed(2)} across 1,000 users
              </div>
            </div>
            <div className="panel-box">
              <div className="panel-box-title">Naive False-Positive Rate</div>
              <div
                className="mono"
                style={{
                  fontSize: '1.2rem',
                  fontWeight: 700,
                  color: deltaCalc.actualFpr > 7 ? 'var(--danger)' : 'var(--ok)',
                }}
              >
                {deltaCalc.actualFpr.toFixed(1)}% (target: 5.0%)
              </div>
              <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                Actual Type I error when shipping at naive p &lt; 0.05
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'msprt' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div className="lab-grid-2">
            <div className="panel-box">
              <div className="panel-box-title">True Effect Size &amp; Trajectory Seed</div>
              <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <button
                  type="button"
                  className={`step-btn ${trueLiftSeq === 0 ? 'active' : ''}`}
                  onClick={() => setTrueLiftSeq(0)}
                >
                  H0 True (Lift = 0)
                </button>
                <button
                  type="button"
                  className={`step-btn ${trueLiftSeq > 0 ? 'active' : ''}`}
                  onClick={() => setTrueLiftSeq(0.16)}
                >
                  H1 True (Lift = +0.16)
                </button>
                <button type="button" className="step-btn primary" onClick={() => setSeqSeed((s) => s + 1)}>
                  New Stream (#{seqSeed})
                </button>
              </div>
            </div>

            <div className="panel-box">
              <div className="panel-box-title">30-Day Sequential Verdict (alpha = 0.05)</div>
              <div className="kv-list">
                <div className="kv-row">
                  <span>Naive Daily Peeking (p &lt; 0.05):</span>
                  <span
                    className="mono"
                    style={{
                      fontWeight: 700,
                      color:
                        trueLiftSeq === 0 && seqSim.naiveEverRejected
                          ? 'var(--danger)'
                          : seqSim.naiveEverRejected
                          ? 'var(--ok)'
                          : 'var(--text-muted)',
                    }}
                  >
                    {seqSim.naiveEverRejected ? 'STOPPED / REJECTED' : 'Never Crossed'}
                  </span>
                </div>
                <div className="kv-row">
                  <span>mSPRT Always-Valid (<MathFormula tex="\Lambda_n \ge 20" />):</span>
                  <span
                    className="mono"
                    style={{
                      fontWeight: 700,
                      color:
                        trueLiftSeq === 0 && seqSim.msprtEverRejected
                          ? 'var(--danger)'
                          : seqSim.msprtEverRejected
                          ? 'var(--ok)'
                          : 'var(--accent)',
                    }}
                  >
                    {seqSim.msprtEverRejected ? 'STOPPED / REJECTED' : 'Safe (H0 Retained)'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="panel-box">
            <div className="panel-box-title">
              Daily Look Trajectory (Red bar = naive p &lt; 0.05; Purple border = mSPRT Lambda &ge; 20)
            </div>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 3, height: 84, paddingTop: '0.4rem' }}>
              {seqSim.steps.map((s) => {
                const h = Math.min(72, Math.max(4, (Math.log10(Math.max(1, s.msprtLambda)) / 2.2) * 72));
                return (
                  <div
                    key={s.day}
                    style={{
                      flex: 1,
                      height: `${h}px`,
                      background: s.msprtHit
                        ? 'var(--purple)'
                        : s.naiveHit
                        ? 'var(--danger)'
                        : 'var(--accent-soft)',
                      border: `1px solid ${s.msprtHit ? 'var(--purple)' : s.naiveHit ? 'var(--danger)' : 'var(--accent-border)'}`,
                      borderRadius: '3px 3px 0 0',
                      transition: reducedMotion ? 'none' : 'height 0.18s ease',
                    }}
                    title={`Day ${s.day} (n=${s.n}): naive p=${s.naiveP.toFixed(3)}, Lambda=${s.msprtLambda.toFixed(2)}`}
                  />
                );
              })}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: 4 }}>
              <span>Day 1 (n=40)</span>
              <span>Day 15 (n=600)</span>
              <span>Day 30 (n=1,200)</span>
            </div>
          </div>
        </div>
      )}
    </CustomLab>
  );
}
