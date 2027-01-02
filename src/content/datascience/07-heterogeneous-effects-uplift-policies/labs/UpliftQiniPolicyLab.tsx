import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { CheckCircle2, HelpCircle, RotateCcw, TrendingUp, XCircle } from 'lucide-react';
import { CustomLab, MathFormula } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type RankMode = 'cate' | 'propensity' | 'random';
type PredChoice = 'persuadables-first' | 'sure-things-waste' | 'sleeping-dogs-dip' | 'treat-all-optimal';

interface SegmentDecile {
  id: number;
  name: string;
  // Per-1000 users in decile: baseline conversion p0, treated conversion p1, propensity score p1
  p0: number;
  p1: number;
  cate: number; // p1 - p0
  quadrant: 'Persuadable' | 'Sure Thing' | 'Lost Cause' | 'Sleeping Dog';
}

// 10 realistic user segments (100 treated + 100 control per decile -> 1,000 total per arm)
const SEGMENTS: SegmentDecile[] = [
  { id: 1, name: 'Price-Sensitive New', p0: 0.12, p1: 0.38, cate: 0.26, quadrant: 'Persuadable' },
  { id: 2, name: 'Cart Abandoners', p0: 0.18, p1: 0.38, cate: 0.20, quadrant: 'Persuadable' },
  { id: 3, name: 'Lapsed Active', p0: 0.10, p1: 0.24, cate: 0.14, quadrant: 'Persuadable' },
  { id: 4, name: 'Window Shoppers', p0: 0.08, p1: 0.17, cate: 0.09, quadrant: 'Persuadable' },
  { id: 5, name: 'Loyal VIPs', p0: 0.78, p1: 0.80, cate: 0.02, quadrant: 'Sure Thing' },
  { id: 6, name: 'Habit Buyers', p0: 0.65, p1: 0.66, cate: 0.01, quadrant: 'Sure Thing' },
  { id: 7, name: 'Low-Intent Cold', p0: 0.03, p1: 0.03, cate: 0.00, quadrant: 'Lost Cause' },
  { id: 8, name: 'One-Time Bouncers', p0: 0.02, p1: 0.02, cate: 0.00, quadrant: 'Lost Cause' },
  { id: 9, name: 'Ad-Fatigued Pro', p0: 0.42, p1: 0.36, cate: -0.06, quadrant: 'Sleeping Dog' },
  { id: 10, name: 'Privacy-Sensitive VIP', p0: 0.55, p1: 0.43, cate: -0.12, quadrant: 'Sleeping Dog' },
];

const PRED_OPTIONS: { id: PredChoice; label: string }[] = [
  { id: 'persuadables-first', label: 'Uplift CATE ranks Persuadables first, beating Propensity on net profit' },
  { id: 'sure-things-waste', label: 'Propensity targeting prioritizes Sure Things (78% baseline), burning coupon cost' },
  { id: 'sleeping-dogs-dip', label: 'Targeting beyond ~50% hits Sleeping Dogs, causing Qini curve to slope DOWN' },
  { id: 'treat-all-optimal', label: 'Shipping to 100% of users maximizes profit when Sleeping Dogs exist' },
];

export function UpliftQiniPolicyLab() {
  const { reducedMotion } = useSlidePlayback();
  const [rankMode, setRankMode] = useState<RankMode>('cate');
  const [budgetPct, setBudgetPct] = useState<number>(40);
  const [costPerOffer, setCostPerOffer] = useState<number>(5);
  const [pred, setPred] = useState<PredChoice | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const rewardPerConv = 40;

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.uplift-lab-anim',
        { opacity: 0.65, y: 4 },
        { opacity: 1, y: 0, duration: 0.22, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [rankMode, reducedMotion] }
  );

  const ranked = useMemo(() => {
    const copy = [...SEGMENTS];
    if (rankMode === 'cate') {
      copy.sort((a, b) => b.cate - a.cate);
    } else if (rankMode === 'propensity') {
      copy.sort((a, b) => b.p1 - a.p1);
    } else {
      // deterministic pseudo-random mix
      const order = [5, 7, 2, 9, 1, 8, 4, 10, 3, 6];
      copy.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
    }
    return copy;
  }, [rankMode]);

  const metrics = useMemo(() => {
    // 100 users per arm per decile (1,000 total per arm)
    const nPerDecile = 100;
    const totalLift = SEGMENTS.reduce((acc, s) => acc + s.cate * nPerDecile, 0); // +54 net conversions across 1000
    const curvePts: { pct: number; gain: number; randomGain: number }[] = [{ pct: 0, gain: 0, randomGain: 0 }];

    let cumGain = 0;
    let aucModel = 0;
    let aucRandom = 0;

    ranked.forEach((seg, idx) => {
      const prevGain = cumGain;
      cumGain += seg.cate * nPerDecile;
      const pct = (idx + 1) * 10;
      const randG = (totalLift * pct) / 100;
      curvePts.push({ pct, gain: cumGain, randomGain: randG });
      aucModel += 0.5 * (prevGain + cumGain) * 0.1;
      aucRandom += 0.5 * (((totalLift * idx) / 10) + randG) * 0.1;
    });

    const qiniCoeff = aucModel - aucRandom;
    const kDeciles = Math.round(budgetPct / 10);
    const targeted = ranked.slice(0, kDeciles);
    const incrementalConversions = targeted.reduce((acc, s) => acc + s.cate * nPerDecile, 0);
    const targetedUsers = kDeciles * nPerDecile;
    const grossRev = incrementalConversions * rewardPerConv;
    const offerCost = targetedUsers * costPerOffer;
    const netProfit = grossRev - offerCost;

    // Optimal threshold check: target iff cate * rewardPerConv > costPerOffer
    const breakEvenCate = costPerOffer / rewardPerConv;
    const optimalDeciles = SEGMENTS.filter((s) => s.cate > breakEvenCate).length;

    return {
      totalLift,
      curvePts,
      qiniCoeff,
      incrementalConversions,
      targetedUsers,
      grossRev,
      offerCost,
      netProfit,
      breakEvenCate,
      optimalDeciles,
      targeted,
    };
  }, [ranked, budgetPct, costPerOffer]);

  // Truth for POE depends on mode
  const truth: PredChoice =
    rankMode === 'propensity'
      ? 'sure-things-waste'
      : budgetPct >= 80
      ? 'sleeping-dogs-dip'
      : 'persuadables-first';

  return (
    <CustomLab
      title="Interactive Lab: Uplift Ranking, Qini Curves & Budget-Constrained Policy"
      badge="CATE & Policy Simulator"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`step-btn ${rankMode === 'cate' ? 'active' : ''}`}
            onClick={() => { setRankMode('cate'); setPred(null); }}
          >
            1. CATE τ̂(x) Ranker
          </button>
          <button
            type="button"
            className={`step-btn ${rankMode === 'propensity' ? 'active' : ''}`}
            onClick={() => { setRankMode('propensity'); setPred(null); }}
          >
            2. Propensity P(Y|T=1) Ranker
          </button>
          <button
            type="button"
            className={`step-btn ${rankMode === 'random' ? 'active' : ''}`}
            onClick={() => { setRankMode('random'); setPred(null); }}
          >
            3. Random Baseline
          </button>
        </div>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {/* POE */}
        <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.82rem', fontWeight: 700, color: 'var(--accent)' }}>
              <HelpCircle size={15} />
              <span>Predict → Observe → Explain (1,000 Users, $40/Conversion, ${costPerOffer}/Offer)</span>
            </div>
            {pred && (
              <button type="button" className="step-btn" onClick={() => setPred(null)}>
                <RotateCcw size={12} /> Reset
              </button>
            )}
          </div>
          <p style={{ margin: '0 0 0.5rem', fontSize: '0.81rem', color: 'var(--text)' }}>
            Inspect how <strong>{rankMode.toUpperCase()}</strong> ordering at <strong>{budgetPct}% budget</strong> behaves across
            Persuadables, Sure Things, Lost Causes, and Sleeping Dogs:
          </p>
          <div className="lab-grid-2">
            {PRED_OPTIONS.map((opt) => {
              const chosen = pred === opt.id;
              const right = opt.id === truth;
              let cls = 'check-option';
              if (pred) {
                if (right) cls += ' correct';
                else if (chosen) cls += ' wrong';
              }
              return (
                <button
                  key={opt.id}
                  type="button"
                  className={cls}
                  style={{ padding: '0.45rem 0.65rem', fontSize: '0.78rem' }}
                  onClick={() => setPred(opt.id)}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
          {pred && (
            <div className={`lab-banner ${pred === truth ? 'lab-banner--ok' : 'lab-banner--danger'}`} style={{ marginTop: '0.5rem', fontSize: '0.79rem' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.45rem' }}>
                {pred === truth ? (
                  <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
                ) : (
                  <XCircle size={16} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
                )}
                <span>
                  {rankMode === 'propensity'
                    ? 'Propensity-to-buy targets Loyal VIPs (p₁ = 80%, τ = +2%) and Habit Buyers (p₁ = 66%, τ = +1%) first—spending coupon budget on users who would have converted anyway!'
                    : budgetPct >= 80
                    ? 'Targeting 80%–100% of users reaches Ad-Fatigued and Privacy-Sensitive Sleeping Dogs (τ = −6% to −12%), pulling the Qini curve downward at the tail.'
                    : 'CATE τ̂(x) places Persuadables (+26%, +20%, +14%, +9%) at the very front of the Qini curve, maximizing net profit at low budgets!'}
                </span>
              </div>
            </div>
          )}
        </div>

        <div className="lab-grid-2 uplift-lab-anim">
          {/* Left: Qini SVG & Sliders */}
          <div className="panel-box">
            <div className="panel-box-title">Cumulative Qini Curve &amp; Policy Cutoff</div>
            <svg
              viewBox="0 0 380 185"
              style={{ width: '100%', height: 'auto', display: 'block', background: 'var(--bg-subtle)', borderRadius: 8, border: '1px solid var(--border)' }}
              role="img"
              aria-label="Qini cumulative uplift curve comparing model ranking against random baseline and budget cutoff"
            >
              <line x1="40" y1="154" x2="358" y2="154" stroke="var(--border-strong)" strokeWidth="1.2" />
              <line x1="40" y1="20" x2="40" y2="154" stroke="var(--border-strong)" strokeWidth="1.2" />

              {(() => {
                const xMap = (pct: number) => 40 + (pct / 100) * 310;
                const yMap = (g: number) => 148 - (g / 80) * 118;
                const modelPath = metrics.curvePts
                  .map((p, i) => `${i === 0 ? 'M' : 'L'} ${xMap(p.pct).toFixed(1)} ${yMap(p.gain).toFixed(1)}`)
                  .join(' ');
                const randPath = `M ${xMap(0)} ${yMap(0)} L ${xMap(100)} ${yMap(metrics.totalLift).toFixed(1)}`;
                const cutoffX = xMap(budgetPct);
                return (
                  <>
                    {/* Budget cutoff shading */}
                    <rect x="40" y="20" width={cutoffX - 40} height="134" fill="var(--accent-soft)" fillOpacity="0.35" />
                    <line x1={cutoffX} y1="20" x2={cutoffX} y2="154" stroke="var(--warn)" strokeWidth="1.6" strokeDasharray="4 3" />
                    <text x={Math.min(315, cutoffX + 4)} y="32" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                      Budget {budgetPct}%
                    </text>

                    <path d={randPath} fill="none" stroke="var(--text-muted)" strokeWidth="1.5" strokeDasharray="4 3" />
                    <path
                      d={modelPath}
                      fill="none"
                      stroke={rankMode === 'cate' ? 'var(--ok)' : rankMode === 'propensity' ? 'var(--danger)' : 'var(--accent)'}
                      strokeWidth="2.5"
                    />

                    {[0, 20, 40, 60, 80, 100].map((p) => (
                      <text key={p} x={xMap(p)} y="170" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                        {p}%
                      </text>
                    ))}
                  </>
                );
              })()}
            </svg>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', marginTop: '0.6rem' }}>
              <label className="slider-control">
                <span>Targeting Budget Cap: Top {budgetPct}% ({metrics.targetedUsers} users)</span>
                <input type="range" min={10} max={100} step={10} value={budgetPct} onChange={(e) => setBudgetPct(Number(e.target.value))} />
              </label>
              <label className="slider-control">
                <span>Cost per Offer (c): ${costPerOffer} (Break-even τ* = {(metrics.breakEvenCate * 100).toFixed(1)}%)</span>
                <input type="range" min={0} max={15} step={1} value={costPerOffer} onChange={(e) => setCostPerOffer(Number(e.target.value))} />
              </label>
            </div>
          </div>

          {/* Right: Policy Economics & Top Segments */}
          <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div className="panel-box-title">Policy Economics &amp; Qini Summary</div>
              <div className="kv-list">
                <div className="kv-row">
                  <span>Qini Coefficient (AUUC − Random):</span>
                  <strong className="mono" style={{ color: metrics.qiniCoeff > 5 ? 'var(--ok)' : 'var(--danger)' }}>
                    {metrics.qiniCoeff >= 0 ? `+${metrics.qiniCoeff.toFixed(1)}` : metrics.qiniCoeff.toFixed(1)}
                  </strong>
                </div>
                <div className="kv-row">
                  <span>Incremental Conversions (at {budgetPct}%):</span>
                  <strong className="mono">{metrics.incrementalConversions.toFixed(1)}</strong>
                </div>
                <div className="kv-row">
                  <span>Gross Value − Offer Cost:</span>
                  <strong className="mono">
                    ${metrics.grossRev.toFixed(0)} − ${metrics.offerCost.toFixed(0)}
                  </strong>
                </div>
                <div className="kv-row">
                  <span>Net Policy Profit:</span>
                  <strong className="mono" style={{ color: metrics.netProfit > 0 ? 'var(--ok)' : 'var(--danger)' }}>
                    {metrics.netProfit >= 0 ? `+$${metrics.netProfit.toFixed(0)}` : `-$${Math.abs(metrics.netProfit).toFixed(0)}`}
                  </strong>
                </div>
              </div>

              <div style={{ marginTop: '0.65rem', fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                <strong>Top-Ranked Targeted Segments ({metrics.targeted.length} deciles):</strong>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem', marginTop: '0.3rem' }}>
                  {metrics.targeted.map((s) => (
                    <span
                      key={s.id}
                      className="status-pill"
                      style={{
                        fontSize: '0.71rem',
                        background: s.cate > 0.05 ? 'var(--ok-soft)' : s.cate < 0 ? 'var(--danger-soft)' : 'var(--warn-soft)',
                        border: '1px solid var(--border)',
                      }}
                    >
                      {s.name} ({s.cate >= 0 ? `+${(s.cate * 100).toFixed(0)}%` : `${(s.cate * 100).toFixed(0)}%`})
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div
              className={`lab-banner ${metrics.netProfit > 500 ? 'lab-banner--ok' : metrics.netProfit > 0 ? 'lab-banner--warn' : 'lab-banner--danger'}`}
              style={{ marginTop: '0.65rem', fontSize: '0.79rem' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <TrendingUp size={15} />
                <span>
                  Optimal unconstrained policy treats only segments with <MathFormula tex="\tau(x) > c/V" /> ({metrics.optimalDeciles * 10}% of users here)!
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
