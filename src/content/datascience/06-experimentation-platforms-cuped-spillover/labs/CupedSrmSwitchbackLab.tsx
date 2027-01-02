import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { CheckCircle2, HelpCircle, RotateCcw, ShieldAlert, XCircle } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type LabTab = 'srm' | 'cuped' | 'spillover';
type PredChoice =
  | 'srm-invalidates'
  | 'cuped-halves-n'
  | 'user-ab-inflates-cannibal'
  | 'switchback-trades-power';

interface Challenge {
  tab: LabTab;
  prompt: string;
  truth: PredChoice;
  explanation: string;
}

const CHALLENGES: Challenge[] = [
  {
    tab: 'srm',
    prompt:
      'A 50/50 split experiment logs 10,380 Control users and 9,620 Treatment users (N = 20,000) with a +1.2% lift (p = 0.009). What should the experimentation platform do?',
    truth: 'srm-invalidates',
    explanation:
      'Expected counts are 10,000 each, so χ² = 380²/10000 + (-380)²/10000 = 28.88 (p = 7.7 × 10⁻⁸ ≪ 0.001). Severe SRM proves non-random attrition (e.g., Treatment crash or redirect delay), completely invalidating the +1.2% lift.',
  },
  {
    tab: 'cuped',
    prompt:
      'If an ML CUPAC covariate achieves correlation ρ = 0.70 with the post-experiment metric Y, roughly how much sample size (or runtime) does CUPED save at fixed power?',
    truth: 'cuped-halves-n',
    explanation:
      'Variance shrinks by factor (1 − ρ²) = 1 − 0.49 = 0.51, cutting required sample size nearly in half (1 / 0.51 ≈ 1.96× speedup) without biasing the ATE!',
  },
  {
    tab: 'spillover',
    prompt:
      'In a supply-constrained rideshare market (fixed drivers), you run a user-level A/B test giving 50% of riders a dispatch priority boost. Why does user-level A/B overstate the global launch lift?',
    truth: 'user-ab-inflates-cannibal',
    explanation:
      'Priority treated riders steal rides from Control riders (SUTVA interference / cannibalization). Control drops while Treatment rises, double-counting the transfer as net market growth!',
  },
];

const PRED_OPTIONS: { id: PredChoice; label: string }[] = [
  { id: 'srm-invalidates', label: 'Block launch: SRM χ² = 28.88 (p ≪ 0.001) invalidates p = 0.009' },
  { id: 'cuped-halves-n', label: 'Cuts required sample size by ~49% (nearly 2× faster test)' },
  { id: 'user-ab-inflates-cannibal', label: 'Treated riders cannibalize Control riders, double-counting transfers' },
  { id: 'switchback-trades-power', label: 'Switchbacks eliminate all carryover without lowering sample size' },
];

// Complementary error function approximation for df=1 chi-square p-value: p = erfc(sqrt(chi2 / 2))
function erfcApprox(x: number): number {
  const z = Math.abs(x);
  const t = 1 / (1 + 0.5 * z);
  const ans =
    t *
    Math.exp(
      -z * z -
        1.26551223 +
        t *
          (1.00002368 +
            t *
              (0.37409196 +
                t *
                  (0.09678418 +
                    t *
                      (-0.18628806 +
                        t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277))))))))
    );
  return x >= 0 ? ans : 2 - ans;
}

export function CupedSrmSwitchbackLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('srm');
  const [pred, setPred] = useState<PredChoice | null>(null);

  // Tab 1: SRM & Bucketing
  const [nCtrl, setNCtrl] = useState<number>(10380);
  const [nTreat, setNTreat] = useState<number>(9620);
  const [targetSplitPct, setTargetSplitPct] = useState<number>(50);

  // Tab 2: CUPED
  const [rho, setRho] = useState<number>(0.7);
  const [nPerArm, setNPerArm] = useState<number>(10000);

  // Tab 3: Spillover & Switchback
  const [cannibal, setCannibal] = useState<number>(0.75);
  const [switchBlocks, setSwitchBlocks] = useState<number>(28);

  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.exp-lab-anim',
        { opacity: 0.65, y: 4 },
        { opacity: 1, y: 0, duration: 0.22, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [tab, reducedMotion] }
  );

  const activeChallenge = useMemo(
    () => CHALLENGES.find((c) => c.tab === tab) ?? CHALLENGES[0],
    [tab]
  );

  // SRM Math
  const srmStats = useMemo(() => {
    const total = nCtrl + nTreat;
    const pExp = targetSplitPct / 100;
    const eCtrl = total * (1 - pExp);
    const eTreat = total * pExp;
    const chi2 =
      Math.pow(nCtrl - eCtrl, 2) / Math.max(1, eCtrl) +
      Math.pow(nTreat - eTreat, 2) / Math.max(1, eTreat);
    const pVal = erfcApprox(Math.sqrt(chi2 / 2));
    const pLabel = pVal < 1e-6 ? pVal.toExponential(2) : pVal.toFixed(5);
    const isCritical = pVal < 0.001;
    const isWarn = !isCritical && pVal < 0.01;
    return { total, eCtrl, eTreat, chi2, pVal, pLabel, isCritical, isWarn };
  }, [nCtrl, nTreat, targetSplitPct]);

  // CUPED Math
  const cupedStats = useMemo(() => {
    const varRatio = Math.max(0.05, 1 - rho * rho);
    const mdeRatio = Math.sqrt(varRatio);
    const speedup = 1 / varRatio;
    const rawSe = 12.0 / Math.sqrt(nPerArm);
    const cupedSe = rawSe * mdeRatio;
    const trueLift = 0.25;
    const rawCiHalf = 1.96 * rawSe;
    const cupedCiHalf = 1.96 * cupedSe;
    const effectiveN = Math.round(nPerArm * speedup);
    return { varRatio, mdeRatio, speedup, rawSe, cupedSe, trueLift, rawCiHalf, cupedCiHalf, effectiveN };
  }, [rho, nPerArm]);

  // Spillover & Switchback Math
  const spillStats = useMemo(() => {
    const trueGlobalLift = 2.0; // +2.0% genuine market expansion
    const cannibalLeak = 6.0 * cannibal; // up to +6.0% stolen from Control -> double-counted in user-level A/B!
    const userAbEst = trueGlobalLift + cannibalLeak;
    const switchbackSe = 3.2 / Math.sqrt(switchBlocks / 14);
    const clusterSe = 2.4;
    return { trueGlobalLift, cannibalLeak, userAbEst, switchbackSe, clusterSe };
  }, [cannibal, switchBlocks]);

  const switchTab = (next: LabTab) => {
    setTab(next);
    setPred(null);
  };

  return (
    <CustomLab
      title="Interactive Lab: SRM Forensics, CUPED Variance Reduction & Network Spillover"
      badge="Experimentation Platform Lab"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button type="button" className={`step-btn ${tab === 'srm' ? 'active' : ''}`} onClick={() => switchTab('srm')}>
            1. SRM Forensics
          </button>
          <button type="button" className={`step-btn ${tab === 'cuped' ? 'active' : ''}`} onClick={() => switchTab('cuped')}>
            2. CUPED / CUPAC
          </button>
          <button type="button" className={`step-btn ${tab === 'spillover' ? 'active' : ''}`} onClick={() => switchTab('spillover')}>
            3. Cannibalization &amp; Switchback
          </button>
        </div>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {/* POE Banner */}
        <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.82rem', fontWeight: 700, color: 'var(--accent)' }}>
              <HelpCircle size={15} />
              <span>Predict → Observe → Explain</span>
            </div>
            {pred && (
              <button type="button" className="step-btn" onClick={() => setPred(null)}>
                <RotateCcw size={12} /> Reset
              </button>
            )}
          </div>
          <p style={{ margin: '0 0 0.5rem', fontSize: '0.82rem', color: 'var(--text)' }}>{activeChallenge.prompt}</p>
          <div className="lab-grid-2">
            {PRED_OPTIONS.map((opt) => {
              const chosen = pred === opt.id;
              const right = opt.id === activeChallenge.truth;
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
                  style={{ padding: '0.48rem 0.65rem', fontSize: '0.78rem' }}
                  onClick={() => setPred(opt.id)}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
          {pred && (
            <div className={`lab-banner ${pred === activeChallenge.truth ? 'lab-banner--ok' : 'lab-banner--danger'}`} style={{ marginTop: '0.5rem', fontSize: '0.79rem' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.45rem' }}>
                {pred === activeChallenge.truth ? (
                  <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
                ) : (
                  <XCircle size={16} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
                )}
                <span>{activeChallenge.explanation}</span>
              </div>
            </div>
          )}
        </div>

        {/* TAB 1: SRM */}
        {tab === 'srm' && (
          <div className="lab-grid-2 exp-lab-anim">
            <div className="panel-box">
              <div className="panel-box-title">Observed Sample Counts &amp; Target Allocation</div>
              <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', marginBottom: '0.6rem' }}>
                <button
                  type="button"
                  className="step-pill"
                  onClick={() => { setNCtrl(10025); setNTreat(9975); setTargetSplitPct(50); }}
                >
                  Clean 50/50
                </button>
                <button
                  type="button"
                  className="step-pill"
                  onClick={() => { setNCtrl(10380); setNTreat(9620); setTargetSplitPct(50); }}
                >
                  Latency Dropout (SRM!)
                </button>
                <button
                  type="button"
                  className="step-pill"
                  onClick={() => { setNCtrl(18120); setNTreat(1880); setTargetSplitPct(10); }}
                >
                  90/10 Asymmetric Split
                </button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                <label className="slider-control">
                  <span>Control Count O_ctrl: {nCtrl.toLocaleString()}</span>
                  <input type="range" min={1000} max={20000} step={20} value={nCtrl} onChange={(e) => setNCtrl(Number(e.target.value))} />
                </label>
                <label className="slider-control">
                  <span>Treatment Count O_treat: {nTreat.toLocaleString()}</span>
                  <input type="range" min={1000} max={20000} step={20} value={nTreat} onChange={(e) => setNTreat(Number(e.target.value))} />
                </label>
                <label className="slider-control">
                  <span>Target Treatment Traffic Share: {targetSplitPct}%</span>
                  <input type="range" min={10} max={50} step={5} value={targetSplitPct} onChange={(e) => setTargetSplitPct(Number(e.target.value))} />
                </label>
              </div>
            </div>

            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div className="panel-box-title">Chi-Square Goodness-of-Fit Gate (df = 1)</div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>Expected Counts (E_ctrl / E_treat):</span>
                    <strong className="mono">{Math.round(srmStats.eCtrl).toLocaleString()} / {Math.round(srmStats.eTreat).toLocaleString()}</strong>
                  </div>
                  <div className="kv-row">
                    <span>Observed Share (Treatment):</span>
                    <strong className="mono">{((nTreat / srmStats.total) * 100).toFixed(2)}% (target {targetSplitPct}%)</strong>
                  </div>
                  <div className="kv-row">
                    <span>SRM χ² Statistic:</span>
                    <strong className="mono" style={{ color: srmStats.isCritical ? 'var(--danger)' : 'var(--ok)' }}>
                      {srmStats.chi2.toFixed(2)}
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Exact p_SRM:</span>
                    <strong className="mono" style={{ color: srmStats.isCritical ? 'var(--danger)' : 'var(--ok)' }}>
                      {srmStats.pLabel}
                    </strong>
                  </div>
                </div>
              </div>
              <div
                className={`lab-banner ${srmStats.isCritical ? 'lab-banner--danger' : srmStats.isWarn ? 'lab-banner--warn' : 'lab-banner--ok'}`}
                style={{ marginTop: '0.7rem', fontSize: '0.8rem' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <ShieldAlert size={16} />
                  <span>
                    {srmStats.isCritical
                      ? 'CRITICAL SRM (p < 0.001): Auto-halt! Audit trigger logging, redirect drops, or asymmetric bot filtering.'
                      : srmStats.isWarn
                      ? 'WARNING (0.001 ≤ p < 0.01): Inspect segment-level ratios before trusting treatment effect.'
                      : 'PASS (p ≥ 0.01): Allocation matches expected hash split; proceed to metric evaluation.'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: CUPED */}
        {tab === 'cuped' && (
          <div className="lab-grid-2 exp-lab-anim">
            <div className="panel-box">
              <div className="panel-box-title">Pre-Experiment Covariate Strength &amp; Sample Size</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '0.7rem' }}>
                <label className="slider-control">
                  <span>Pre/Post Correlation ρ = Corr(X_pre, Y): {rho.toFixed(2)}</span>
                  <input type="range" min={0} max={0.92} step={0.02} value={rho} onChange={(e) => setRho(Number(e.target.value))} />
                </label>
                <label className="slider-control">
                  <span>Users per Arm (n): {nPerArm.toLocaleString()}</span>
                  <input type="range" min={2000} max={30000} step={1000} value={nPerArm} onChange={(e) => setNPerArm(Number(e.target.value))} />
                </label>
              </div>

              <svg
                viewBox="0 0 380 125"
                style={{ width: '100%', height: 'auto', display: 'block', background: 'var(--bg-subtle)', borderRadius: 8, border: '1px solid var(--border)' }}
                role="img"
                aria-label="Comparison of 95% confidence interval width before and after CUPED adjustment"
              >
                <line x1="120" y1="14" x2="120" y2="108" stroke="var(--danger)" strokeWidth="1.4" strokeDasharray="4 3" />
                <text x="120" y="120" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--danger)">Null Δ = 0</text>
                {(() => {
                  const xForVal = (v: number) => 120 + v * 170;
                  const xMean = xForVal(cupedStats.trueLift);
                  const rawL = xForVal(cupedStats.trueLift - cupedStats.rawCiHalf);
                  const rawR = xForVal(cupedStats.trueLift + cupedStats.rawCiHalf);
                  const cL = xForVal(cupedStats.trueLift - cupedStats.cupedCiHalf);
                  const cR = xForVal(cupedStats.trueLift + cupedStats.cupedCiHalf);
                  return (
                    <>
                      <text x="14" y="42" fontSize="9.2" fontWeight="700" fill="var(--text-muted)">Raw Difference</text>
                      <line x1={Math.max(18, rawL)} y1="40" x2={Math.min(368, rawR)} y2="40" stroke="var(--warn)" strokeWidth="4" strokeLinecap="round" />
                      <circle cx={xMean} cy="40" r="4.5" fill="var(--warn)" />

                      <text x="14" y="82" fontSize="9.2" fontWeight="700" fill="var(--ok)">CUPED Adjusted</text>
                      <line x1={Math.max(18, cL)} y1="80" x2={Math.min(368, cR)} y2="80" stroke="var(--ok)" strokeWidth="4.5" strokeLinecap="round" />
                      <circle cx={xMean} cy="80" r="4.5" fill="var(--ok)" />
                    </>
                  );
                })()}
              </svg>
            </div>

            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  CUPED Variance Reduction Readout (1 − ρ²)
                </div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>Remaining Variance Fraction (1 − ρ²):</span>
                    <strong className="mono">{(cupedStats.varRatio * 100).toFixed(1)}%</strong>
                  </div>
                  <div className="kv-row">
                    <span>Effective Sample Size Multiplier:</span>
                    <strong className="mono" style={{ color: 'var(--ok)' }}>{cupedStats.speedup.toFixed(2)}×</strong>
                  </div>
                  <div className="kv-row">
                    <span>Equivalent Unadjusted Users/Arm:</span>
                    <strong className="mono">{cupedStats.effectiveN.toLocaleString()}</strong>
                  </div>
                  <div className="kv-row">
                    <span>95% CI Half-Width (Raw → CUPED):</span>
                    <strong className="mono">
                      ±{cupedStats.rawCiHalf.toFixed(3)} → ±{cupedStats.cupedCiHalf.toFixed(3)}
                    </strong>
                  </div>
                </div>
              </div>
              <div
                className={`lab-banner ${cupedStats.trueLift - cupedStats.cupedCiHalf > 0 ? 'lab-banner--ok' : 'lab-banner--warn'}`}
                style={{ marginTop: '0.7rem', fontSize: '0.8rem' }}
              >
                <span>
                  {cupedStats.trueLift - cupedStats.cupedCiHalf > 0
                    ? `CUPED detects the +0.25 lift cleanly (lower CI = +${(cupedStats.trueLift - cupedStats.cupedCiHalf).toFixed(3)} > 0), whereas ${
                        cupedStats.trueLift - cupedStats.rawCiHalf <= 0 ? 'Raw CI still crosses zero!' : 'Raw CI is much wider.'
                      }`
                    : 'Increase correlation ρ (via CUPAC ML features) or n to tighten the 95% CI past zero.'}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: SPILLOVER & SWITCHBACK */}
        {tab === 'spillover' && (
          <div className="lab-grid-2 exp-lab-anim">
            <div className="panel-box">
              <div className="panel-box-title">Market Cannibalization &amp; Switchback Controls</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label className="slider-control">
                  <span>Supply Tightness / Cannibalization γ: {(cannibal * 100).toFixed(0)}%</span>
                  <input type="range" min={0} max={1} step={0.05} value={cannibal} onChange={(e) => setCannibal(Number(e.target.value))} />
                </label>
                <label className="slider-control">
                  <span>Switchback Time Blocks (B): {switchBlocks} blocks</span>
                  <input type="range" min={8} max={84} step={4} value={switchBlocks} onChange={(e) => setSwitchBlocks(Number(e.target.value))} />
                </label>
              </div>
              <p style={{ margin: '0.65rem 0 0', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                True global launch effect is fixed at <strong>+2.0%</strong>. Under high supply tightness, treated users steal
                scarce supply from Control users—creating positive bias in naive user-level A/B tests.
              </p>
            </div>

            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div className="panel-box-title">Design Bias vs. Precision Comparison</div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>True Global Launch Lift:</span>
                    <strong className="mono" style={{ color: 'var(--ok)' }}>+{spillStats.trueGlobalLift.toFixed(1)}%</strong>
                  </div>
                  <div className="kv-row">
                    <span>Naive User-Level A/B Estimate:</span>
                    <strong className="mono" style={{ color: spillStats.cannibalLeak > 0.5 ? 'var(--danger)' : 'var(--ok)' }}>
                      +{spillStats.userAbEst.toFixed(1)}% (+{spillStats.cannibalLeak.toFixed(1)}% cannibalization bias!)
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Switchback Estimate (Unbiased, ±1.96·SE):</span>
                    <strong className="mono" style={{ color: 'var(--teal)' }}>
                      +{spillStats.trueGlobalLift.toFixed(1)}% ± {(1.96 * spillStats.switchbackSe).toFixed(1)}%
                    </strong>
                  </div>
                </div>
              </div>
              <div
                className={`lab-banner ${spillStats.cannibalLeak > 0.5 ? 'lab-banner--warn' : 'lab-banner--ok'}`}
                style={{ marginTop: '0.7rem', fontSize: '0.8rem' }}
              >
                <span>
                  {spillStats.cannibalLeak > 0.5
                    ? 'User-level randomization breaks SUTVA! Switchbacks (with washout periods) or Market/Cluster randomization remove cannibalization bias, trading higher SEs for unbiased global lift.'
                    : 'With zero cannibalization (γ = 0), user-level randomization is unbiased and has the lowest variance.'}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </CustomLab>
  );
}
