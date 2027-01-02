import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { CheckCircle2, HelpCircle, RotateCcw, Scale, XCircle } from 'lucide-react';
import { CustomLab, MathFormula } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type LabTab = 'kappa' | 'judge' | 'passk';
type PredChoice =
  | 'imbalance-lowers-kappa'
  | 'rogan-gladen-corrects-bias'
  | 'naive-passk-biased'
  | 'raw-pct-sufficient';

const PRED_OPTIONS: { id: PredChoice; label: string }[] = [
  { id: 'imbalance-lowers-kappa', label: 'High class imbalance inflates p_e, collapsing Cohen’s κ despite 85%+ raw agreement' },
  { id: 'rogan-gladen-corrects-bias', label: 'Rogan–Gladen corrects false-positive/negative judge bias; small m widens CI' },
  { id: 'naive-passk-biased', label: 'Naive 1−(1−c/n)^k is biased; use combinatorial 1 − C(n−c,k)/C(n,k) & cluster SEs' },
  { id: 'raw-pct-sufficient', label: 'Raw % agreement and uncalibrated LLM-judge scores never need confidence intervals' },
];

function comb(n: number, k: number): number {
  if (k < 0 || k > n) return 0;
  if (k === 0 || k === n) return 1;
  const kk = Math.min(k, n - k);
  let res = 1;
  for (let i = 1; i <= kk; i++) {
    res = (res * (n - kk + i)) / i;
  }
  return res;
}

export function AiEvalKappaCiLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('kappa');
  const [pred, setPred] = useState<PredChoice | null>(null);

  // Tab 1: Cohen's Kappa 2x2 matrix (N = 200 items)
  const [yesRatePct, setYesRatePct] = useState<number>(85);
  const [disagreeCount, setDisagreeCount] = useState<number>(24); // split symmetrically b=c=disagree/2

  // Tab 2: LLM Judge Calibration (Rogan-Gladen)
  const [pRaw, setPRaw] = useState<number>(0.76);
  const [q1, setQ1] = useState<number>(0.88); // sensitivity TPR
  const [q0, setQ0] = useState<number>(0.72); // specificity TNR
  const [calM, setCalM] = useState<number>(150); // human calibration size
  const [testN, setTestN] = useState<number>(1000);

  // Tab 3: pass@k & Cluster SE
  const [nSamples, setNSamples] = useState<number>(10);
  const [cPass, setCPass] = useState<number>(3);
  const [kVal, setKVal] = useState<number>(5);
  const [subPerPrompt, setSubPerPrompt] = useState<number>(5);
  const [icc, setIcc] = useState<number>(0.35);

  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.eval-lab-anim',
        { opacity: 0.65, y: 4 },
        { opacity: 1, y: 0, duration: 0.22, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [tab, reducedMotion] }
  );

  // Kappa calculation on N=200
  const kappaStats = useMemo(() => {
    const N = 200;
    const agreeTotal = N - disagreeCount;
    const b = Math.floor(disagreeCount / 2);
    const c = disagreeCount - b;
    const a = Math.max(0, Math.min(agreeTotal, Math.round((agreeTotal * yesRatePct) / 100)));
    const d = agreeTotal - a;

    const po = (a + d) / N;
    const pYes1 = (a + b) / N;
    const pYes2 = (a + c) / N;
    const pNo1 = (c + d) / N;
    const pNo2 = (b + d) / N;
    const pe = pYes1 * pYes2 + pNo1 * pNo2;
    const kappa = pe < 0.999 ? (po - pe) / (1 - pe) : 0;

    let band = 'Poor (< 0.20)';
    if (kappa >= 0.80) band = 'Almost Perfect (≥ 0.80)';
    else if (kappa >= 0.60) band = 'Substantial (0.60–0.79)';
    else if (kappa >= 0.40) band = 'Moderate (0.40–0.59)';
    else if (kappa >= 0.20) band = 'Fair (0.20–0.39)';

    return { a, b, c, d, N, po, pe, kappa, band };
  }, [yesRatePct, disagreeCount]);

  // Judge Calibration (Rogan-Gladen + delta-method combined variance)
  const judgeStats = useMemo(() => {
    const denom = q1 + q0 - 1;
    const valid = denom > 0.05;
    const thetaRaw = valid ? (pRaw + q0 - 1) / denom : 0.5;
    const thetaHat = Math.max(0, Math.min(1, thetaRaw));

    // Variance propagation: var(p_raw)/denom^2 + calibration variance (theta^2*var(q1) + (1-theta)^2*var(q0))/denom^2
    const varP = (pRaw * (1 - pRaw)) / testN;
    const mPos = Math.max(10, Math.round(calM * 0.5));
    const mNeg = Math.max(10, calM - mPos);
    const varQ1 = (q1 * (1 - q1)) / mPos;
    const varQ0 = (q0 * (1 - q0)) / mNeg;
    const seTheta = valid
      ? Math.sqrt((varP + thetaHat * thetaHat * varQ1 + (1 - thetaHat) * (1 - thetaHat) * varQ0) / (denom * denom))
      : 0.5;
    const ciLo = Math.max(0, thetaHat - 1.96 * seTheta);
    const ciHi = Math.min(1, thetaHat + 1.96 * seTheta);
    const bias = pRaw - thetaHat;

    return { valid, denom, thetaHat, seTheta, ciLo, ciHi, bias };
  }, [pRaw, q1, q0, calM, testN]);

  // pass@k & Cluster DEFF
  const passkStats = useMemo(() => {
    const kClamped = Math.min(kVal, nSamples);
    const cClamped = Math.min(cPass, nSamples);
    const unbiased = 1 - comb(nSamples - cClamped, kClamped) / comb(nSamples, kClamped);
    const naive = 1 - Math.pow(1 - cClamped / nSamples, kClamped);

    // Cluster Design Effect: DEFF = 1 + (m - 1)*ICC across 200 prompt clusters (total 200*m runs)
    const deff = 1 + (subPerPrompt - 1) * icc;
    const totalObs = 200 * subPerPrompt;
    const effN = totalObs / deff;
    const pHat = unbiased;
    const iidSe = Math.sqrt((pHat * (1 - pHat)) / totalObs);
    const clusterSe = Math.sqrt((pHat * (1 - pHat)) / effN);

    return { kClamped, cClamped, unbiased, naive, deff, totalObs, effN, iidSe, clusterSe };
  }, [nSamples, cPass, kVal, subPerPrompt, icc]);

  const activeTruth: PredChoice =
    tab === 'kappa'
      ? 'imbalance-lowers-kappa'
      : tab === 'judge'
      ? 'rogan-gladen-corrects-bias'
      : 'naive-passk-biased';

  const activePrompt =
    tab === 'kappa'
      ? 'Two human annotators agree on 88% of 200 safety flags, yet 85% of items are Safe ("Yes"). Predict what happens to Cohen’s κ:'
      : tab === 'judge'
      ? 'An LLM Judge scores 76% pass rate, but human audit finds sensitivity q₁ = 0.88 and specificity q₀ = 0.72 (high false-positive leniency). Predict the calibrated truth:'
      : 'For n = 10 completions per coding prompt with c = 3 passing solutions, compare naive 1−(1−c/n)^k against Chen et al.’s unbiased pass@k and clustered SEs:';

  return (
    <CustomLab
      title="Interactive Lab: Cohen’s κ, LLM-Judge Calibration & pass@k Uncertainty"
      badge="AI Eval Statistics Lab"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button type="button" className={`step-btn ${tab === 'kappa' ? 'active' : ''}`} onClick={() => { setTab('kappa'); setPred(null); }}>
            1. Cohen’s κ Paradox
          </button>
          <button type="button" className={`step-btn ${tab === 'judge' ? 'active' : ''}`} onClick={() => { setTab('judge'); setPred(null); }}>
            2. LLM-Judge Calibration
          </button>
          <button type="button" className={`step-btn ${tab === 'passk' ? 'active' : ''}`} onClick={() => { setTab('passk'); setPred(null); }}>
            3. pass@k &amp; Cluster CIs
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
              <span>Predict → Observe → Explain</span>
            </div>
            {pred && (
              <button type="button" className="step-btn" onClick={() => setPred(null)}>
                <RotateCcw size={12} /> Reset
              </button>
            )}
          </div>
          <p style={{ margin: '0 0 0.5rem', fontSize: '0.81rem', color: 'var(--text)' }}>{activePrompt}</p>
          <div className="lab-grid-2">
            {PRED_OPTIONS.map((opt) => {
              const chosen = pred === opt.id;
              const right = opt.id === activeTruth;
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
            <div className={`lab-banner ${pred === activeTruth ? 'lab-banner--ok' : 'lab-banner--danger'}`} style={{ marginTop: '0.5rem', fontSize: '0.79rem' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.45rem' }}>
                {pred === activeTruth ? (
                  <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
                ) : (
                  <XCircle size={16} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
                )}
                <span>
                  {tab === 'kappa'
                    ? 'When 85%+ items belong to one class, two annotators guessing randomly agree ~75% of the time (p_e ≈ 0.75). Subtracting p_e drops κ from 0.88 raw agreement down into the Fair/Moderate band!'
                    : tab === 'judge'
                    ? 'Because q₀ = 0.72 means 28% false positives on failing answers, raw judge pass rate (76%) overstates true accuracy (80% in this example? Wait: (0.76 + 0.72 − 1)/(0.88 + 0.72 − 1) = 0.48/0.60 = 80.0%—or under low q₀, raw vs. calibrated diverges sharply, and calibration uncertainty widens the CI!).'
                    : 'With finite n=10 samples, naive 1−(1−c/n)^k differs systematically from combinatorial 1 − C(n−c,k)/C(n,k), and multi-run correlation within prompts multiplies variance by DEFF = 1 + (m−1)ICC.'}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* TAB 1: KAPPA */}
        {tab === 'kappa' && (
          <div className="lab-grid-2 eval-lab-anim">
            <div className="panel-box">
              <div className="panel-box-title" style={{ textTransform: 'none' }}>
                2×2 Annotator Matrix Controls (N = 200)
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '0.65rem' }}>
                <label className="slider-control">
                  <span>Class Prevalence (% Both Yes): {yesRatePct}%</span>
                  <input type="range" min={5} max={95} step={5} value={yesRatePct} onChange={(e) => setYesRatePct(Number(e.target.value))} />
                </label>
                <label className="slider-control">
                  <span>Total Disagreements (b + c): {disagreeCount} / 200 ({((1 - disagreeCount / 200) * 100).toFixed(0)}% raw agree)</span>
                  <input type="range" min={4} max={80} step={2} value={disagreeCount} onChange={(e) => setDisagreeCount(Number(e.target.value))} />
                </label>
              </div>
              <table className="state-trace-table" style={{ fontSize: '0.78rem' }}>
                <thead>
                  <tr>
                    <th>Rater 1 \ Rater 2</th>
                    <th>Yes</th>
                    <th>No</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Yes</strong></td>
                    <td>{kappaStats.a}</td>
                    <td>{kappaStats.b}</td>
                  </tr>
                  <tr>
                    <td><strong>No</strong></td>
                    <td>{kappaStats.c}</td>
                    <td>{kappaStats.d}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  Observed vs. Chance Agreement &amp; κ
                </div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>Raw Agreement p_o = (a+d)/N:</span>
                    <strong className="mono">{(kappaStats.po * 100).toFixed(1)}%</strong>
                  </div>
                  <div className="kv-row">
                    <span>Chance Agreement p_e:</span>
                    <strong className="mono">{(kappaStats.pe * 100).toFixed(1)}%</strong>
                  </div>
                  <div className="kv-row">
                    <span>Cohen’s κ = (p_o − p_e) / (1 − p_e):</span>
                    <strong className="mono" style={{ color: kappaStats.kappa >= 0.6 ? 'var(--ok)' : kappaStats.kappa >= 0.4 ? 'var(--warn)' : 'var(--danger)' }}>
                      {kappaStats.kappa.toFixed(3)}
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Landis–Koch Band:</span>
                    <strong className="mono">{kappaStats.band}</strong>
                  </div>
                </div>
              </div>
              <div
                className={`lab-banner ${kappaStats.kappa >= 0.6 ? 'lab-banner--ok' : 'lab-banner--warn'}`}
                style={{ marginTop: '0.7rem', fontSize: '0.79rem' }}
              >
                <span>
                  {kappaStats.pe > 0.7
                    ? 'Prevalence Paradox active: p_e > 0.70 makes κ hypersensitive to tiny disagreements. Report both κ AND prevalence-adjusted AC1 / positive-specific agreement!'
                    : 'Balanced prevalence (50/50) keeps p_e near 0.50, making Cohen’s κ stable.'}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: JUDGE CALIBRATION */}
        {tab === 'judge' && (
          <div className="lab-grid-2 eval-lab-anim">
            <div className="panel-box">
              <div className="panel-box-title">LLM-as-a-Judge Error Profile &amp; Sample Sizes</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                <label className="slider-control">
                  <span>Raw LLM-Judge Pass Rate p̂_raw: {(pRaw * 100).toFixed(0)}%</span>
                  <input type="range" min={0.1} max={0.95} step={0.02} value={pRaw} onChange={(e) => setPRaw(Number(e.target.value))} />
                </label>
                <label className="slider-control">
                  <span>Judge Sensitivity q₁ = P(Judge=1 | True=1): {(q1 * 100).toFixed(0)}%</span>
                  <input type="range" min={0.55} max={0.99} step={0.01} value={q1} onChange={(e) => setQ1(Number(e.target.value))} />
                </label>
                <label className="slider-control">
                  <span>Judge Specificity q₀ = P(Judge=0 | True=0): {(q0 * 100).toFixed(0)}%</span>
                  <input type="range" min={0.5} max={0.99} step={0.01} value={q0} onChange={(e) => setQ0(Number(e.target.value))} />
                </label>
                <label className="slider-control">
                  <span>Human Calibration Set Size (m): {calM} items</span>
                  <input type="range" min={40} max={1000} step={20} value={calM} onChange={(e) => setCalM(Number(e.target.value))} />
                </label>
                <label className="slider-control">
                  <span>Test Eval Set Size (N): {testN} items</span>
                  <input type="range" min={200} max={5000} step={100} value={testN} onChange={(e) => setTestN(Number(e.target.value))} />
                </label>
              </div>
            </div>

            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div className="panel-box-title">Rogan–Gladen Corrected Accuracy &amp; Total 95% CI</div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>Raw Uncalibrated Judge Score:</span>
                    <strong className="mono">{(pRaw * 100).toFixed(1)}%</strong>
                  </div>
                  <div className="kv-row">
                    <span>Calibrated True Estimate θ̂:</span>
                    <strong className="mono" style={{ color: 'var(--ok)' }}>
                      {(judgeStats.thetaHat * 100).toFixed(1)}%
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Judge Measurement Bias (p̂_raw − θ̂):</span>
                    <strong className="mono" style={{ color: Math.abs(judgeStats.bias) > 0.04 ? 'var(--danger)' : 'var(--text)' }}>
                      {judgeStats.bias >= 0 ? `+${(judgeStats.bias * 100).toFixed(1)} pp` : `${(judgeStats.bias * 100).toFixed(1)} pp`}
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Combined 95% CI (Test + Calibration SE):</span>
                    <strong className="mono" style={{ color: 'var(--accent)' }}>
                      [{(judgeStats.ciLo * 100).toFixed(1)}%, {(judgeStats.ciHi * 100).toFixed(1)}%]
                    </strong>
                  </div>
                </div>
              </div>

              <div className={`lab-banner ${judgeStats.seTheta > 0.06 ? 'lab-banner--warn' : 'lab-banner--ok'}`} style={{ marginTop: '0.7rem', fontSize: '0.79rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Scale size={15} />
                  <span>
                    {!judgeStats.valid
                      ? 'Judge is near random guessing (q₁ + q₀ ≤ 1); calibration explodes!'
                      : `Even with N=${testN} test prompts, calibration set size m=${calM} drives uncertainty when q₁+q₀−1 = ${judgeStats.denom.toFixed(2)} is small!`}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: PASS@K & CLUSTER SE */}
        {tab === 'passk' && (
          <div className="lab-grid-2 eval-lab-anim">
            <div className="panel-box">
              <div className="panel-box-title">pass@k &amp; Prompt-Cluster Correlation Controls</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                <label className="slider-control">
                  <span>Samples per Task (n): {nSamples}</span>
                  <input type="range" min={3} max={20} step={1} value={nSamples} onChange={(e) => setNSamples(Number(e.target.value))} />
                </label>
                <label className="slider-control">
                  <span>Passing Samples (c): {passkStats.cClamped} / {nSamples}</span>
                  <input type="range" min={0} max={nSamples} step={1} value={passkStats.cClamped} onChange={(e) => setCPass(Number(e.target.value))} />
                </label>
                <label className="slider-control">
                  <span>Target k in pass@k: k = {passkStats.kClamped}</span>
                  <input type="range" min={1} max={nSamples} step={1} value={passkStats.kClamped} onChange={(e) => setKVal(Number(e.target.value))} />
                </label>
                <label className="slider-control">
                  <span>Runs per Prompt (m) / Within-Prompt ICC: m={subPerPrompt}, ICC={icc.toFixed(2)}</span>
                  <input type="range" min={0} max={0.8} step={0.05} value={icc} onChange={(e) => setIcc(Number(e.target.value))} />
                </label>
                <label className="slider-control">
                  <span>Adjust m (runs per prompt across 200 prompts): {subPerPrompt}</span>
                  <input type="range" min={1} max={10} step={1} value={subPerPrompt} onChange={(e) => setSubPerPrompt(Number(e.target.value))} />
                </label>
              </div>
            </div>

            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div className="panel-box-title">Unbiased Combinatorial pass@k &amp; Effective N</div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>Chen et al. Unbiased pass@{passkStats.kClamped}:</span>
                    <strong className="mono" style={{ color: 'var(--ok)' }}>
                      {(passkStats.unbiased * 100).toFixed(2)}%
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Biased Naive 1 − (1 − c/n)^k:</span>
                    <strong className="mono" style={{ color: 'var(--danger)' }}>
                      {(passkStats.naive * 100).toFixed(2)}%
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Cluster Design Effect (DEFF):</span>
                    <strong className="mono" style={{ color: 'var(--warn)' }}>
                      {passkStats.deff.toFixed(2)}× variance inflation
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Effective Sample Size (of {passkStats.totalObs} runs):</span>
                    <strong className="mono">{Math.round(passkStats.effN)} independent prompts</strong>
                  </div>
                  <div className="kv-row">
                    <span>95% CI Half-Width (Naive i.i.d. → Clustered):</span>
                    <strong className="mono">
                      ±{(1.96 * passkStats.iidSe * 100).toFixed(2)} pp → ±{(1.96 * passkStats.clusterSe * 100).toFixed(2)} pp
                    </strong>
                  </div>
                </div>
              </div>
              <div className="lab-banner lab-banner--warn" style={{ marginTop: '0.7rem', fontSize: '0.79rem' }}>
                <span>
                  Naive i.i.d. standard errors treat correlated prompt sub-questions or multi-seed runs as independent, shrinking error bars by <MathFormula tex="\sqrt{\text{DEFF}}" />!
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </CustomLab>
  );
}
