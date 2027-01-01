import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { BarChart2, GitBranch, RotateCcw, Scale } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabMode = 'icl_cal' | 'cot_ece';

interface PromptConfig {
  id: string;
  label: string;
  order: 'neg_then_pos' | 'pos_then_neg';
  balance: 'balanced' | 'majority_pos';
  nullProbs: [number, number]; // [P(Pos|null), P(Neg|null)]
  rawQueryProbs: [number, number]; // Query: "Great battery, awful screen -> Mixed/Slightly Neg"
}

const PROMPT_CONFIGS: PromptConfig[] = [
  {
    id: 'bal_neg_pos',
    label: '2 Neg → 2 Pos (Recency Bias Toward Pos)',
    order: 'neg_then_pos',
    balance: 'balanced',
    nullProbs: [0.76, 0.24],
    rawQueryProbs: [0.68, 0.32], // Wrongly flips to Positive due to recency!
  },
  {
    id: 'bal_pos_neg',
    label: '2 Pos → 2 Neg (Recency Bias Toward Neg)',
    order: 'pos_then_neg',
    balance: 'balanced',
    nullProbs: [0.30, 0.70],
    rawQueryProbs: [0.22, 0.78],
  },
  {
    id: 'skew_pos',
    label: '3 Pos / 1 Neg (Majority-Label Bias)',
    order: 'neg_then_pos',
    balance: 'majority_pos',
    nullProbs: [0.84, 0.16],
    rawQueryProbs: [0.77, 0.23],
  },
];

interface CotPath {
  id: number;
  rationale: string;
  answer: '42' | '36' | '48';
  correct: boolean;
  errorType?: 'Intrinsic (misread 14 as 12)' | 'Extrinsic (invented +6 tax)';
}

const COT_POOL: CotPath[] = [
  { id: 1, rationale: '3 boxes × 14 apples = 42; 0 eaten → 42.', answer: '42', correct: true },
  {
    id: 2,
    rationale: '3 boxes × 12 apples (misread 14!) = 36.',
    answer: '36',
    correct: false,
    errorType: 'Intrinsic (misread 14 as 12)',
  },
  { id: 3, rationale: '14 + 14 + 14 = 42 total apples.', answer: '42', correct: true },
  {
    id: 4,
    rationale: '3 × 14 = 42, plus 6 bonus apples from store = 48.',
    answer: '48',
    correct: false,
    errorType: 'Extrinsic (invented +6 tax)',
  },
  { id: 5, rationale: 'Each box holds 14; 3 × 14 = 42.', answer: '42', correct: true },
  {
    id: 6,
    rationale: '3 boxes × 12 = 36 apples.',
    answer: '36',
    correct: false,
    errorType: 'Intrinsic (misread 14 as 12)',
  },
  { id: 7, rationale: '3 × 10 + 3 × 4 = 30 + 12 = 42.', answer: '42', correct: true },
];

const ECE_ITEMS = [
  { id: 'q1', q: 'Capital of Estonia?', conf: 0.92, correct: true },
  { id: 'q2', q: '2024 Turing Award winner?', conf: 0.88, correct: false },
  { id: 'q3', q: 'Boiling point of ethanol (°C)?', conf: 0.78, correct: true },
  { id: 'q4', q: 'Author of obscure 1912 patent?', conf: 0.84, correct: false },
  { id: 'q5', q: 'HTTP status for Too Many Requests?', conf: 0.95, correct: true },
  { id: 'q6', q: 'Exact population of Tuvalu in 1991?', conf: 0.52, correct: false },
  { id: 'q7', q: 'Derivative of sin(2x)?', conf: 0.97, correct: true },
  { id: 'q8', q: 'CEO of synthetic startup X?', conf: 0.45, correct: false },
];

export function IclReasoningCalibrationLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<LabMode>('icl_cal');
  const [promptId, setPromptId] = useState<string>('bal_neg_pos');
  const [useCalibration, setUseCalibration] = useState<boolean>(false);
  const [numPaths, setNumPaths] = useState<number>(5);
  const [abstainTau, setAbstainTau] = useState<number>(0.75);
  const stageRef = useRef<HTMLDivElement>(null);

  const cfg = useMemo(
    () => PROMPT_CONFIGS.find((p) => p.id === promptId) ?? PROMPT_CONFIGS[0],
    [promptId]
  );

  const calResult = useMemo(() => {
    const [pPosRaw, pNegRaw] = cfg.rawQueryProbs;
    const [pPosNull, pNegNull] = cfg.nullProbs;

    // Zhao et al. Contextual Calibration: q(y) = normalize(W_diag^-1 * p_raw(y))
    const unnormPos = pPosRaw / pPosNull;
    const unnormNeg = pNegRaw / pNegNull;
    const denom = unnormPos + unnormNeg;
    const pPosCal = unnormPos / denom;
    const pNegCal = unnormNeg / denom;

    const activePos = useCalibration ? pPosCal : pPosRaw;
    const activeNeg = useCalibration ? pNegCal : pNegRaw;
    const predicted = activePos >= activeNeg ? 'Positive' : 'Negative';
    // True label for "Slow shipping, decent build" / "Great battery, awful screen" is Negative
    const isRight = predicted === 'Negative';

    return {
      pPosRaw,
      pNegRaw,
      pPosNull,
      pNegNull,
      pPosCal,
      pNegCal,
      activePos,
      activeNeg,
      predicted,
      isRight,
    };
  }, [cfg, useCalibration]);

  const cotStats = useMemo(() => {
    const active = COT_POOL.slice(0, numPaths);
    const counts: Record<string, number> = {};
    for (const p of active) {
      counts[p.answer] = (counts[p.answer] ?? 0) + 1;
    }
    const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    const winner = sorted[0]?.[0] ?? '42';
    const winnerVotes = sorted[0]?.[1] ?? 0;
    const agreement = winnerVotes / active.length;

    // ECE across 2 confidence bins: [0.4-0.7) and [0.7-1.0]
    const lowBin = ECE_ITEMS.filter((x) => x.conf < 0.7);
    const highBin = ECE_ITEMS.filter((x) => x.conf >= 0.7);
    const binErr = (bin: typeof ECE_ITEMS) => {
      if (bin.length === 0) return 0;
      const avgConf = bin.reduce((a, b) => a + b.conf, 0) / bin.length;
      const avgAcc = bin.filter((b) => b.correct).length / bin.length;
      return (bin.length / ECE_ITEMS.length) * Math.abs(avgAcc - avgConf);
    };
    const ece = binErr(lowBin) + binErr(highBin);

    const answered = ECE_ITEMS.filter((x) => x.conf >= abstainTau);
    const coverage = answered.length / ECE_ITEMS.length;
    const selectiveAcc =
      answered.length > 0 ? answered.filter((x) => x.correct).length / answered.length : 1;
    const selectiveRisk = 1 - selectiveAcc;

    return { active, counts, winner, winnerVotes, agreement, ece, answered, coverage, selectiveAcc, selectiveRisk };
  }, [numPaths, abstainTau]);

  useEffect(() => {
    if (reducedMotion || !stageRef.current) return;
    gsap.fromTo(
      stageRef.current,
      { opacity: 0.72, y: 4 },
      { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out' }
    );
  }, [mode, promptId, useCalibration, numPaths, reducedMotion]);

  return (
    <CustomLab
      title="ICL Calibration, CoT Self-Consistency & Abstention Lab"
      badge="Chapter 9 Lab"
      actions={
        <div className="prim-controls">
          <button
            type="button"
            className={`step-btn ${mode === 'icl_cal' ? 'active' : ''}`}
            onClick={() => setMode('icl_cal')}
          >
            <Scale size={13} /> Few-Shot Calibration
          </button>
          <button
            type="button"
            className={`step-btn ${mode === 'cot_ece' ? 'active' : ''}`}
            onClick={() => setMode('cot_ece')}
          >
            <GitBranch size={13} /> CoT-SC &amp; Abstention Curve
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setPromptId('bal_neg_pos');
              setUseCalibration(false);
              setNumPaths(5);
              setAbstainTau(0.75);
            }}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      <div ref={stageRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
        {mode === 'icl_cal' ? (
          <>
            <div className="step-pills">
              {PROMPT_CONFIGS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className={`step-pill ${p.id === promptId ? 'active' : ''}`}
                  onClick={() => setPromptId(p.id)}
                >
                  {p.label}
                </button>
              ))}
            </div>

            <div className="lab-grid-2">
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Prompt Context &amp; Null-Input Baseline</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.55rem' }}>
                  <strong>Target Query (Gold = Negative):</strong>{' '}
                  <code>&quot;Great battery, awful screen and crashes hourly.&quot;</code>
                </div>
                <div style={{ fontSize: '0.79rem', color: 'var(--text-muted)', marginBottom: '0.6rem' }}>
                  Null Prompt (<code>&quot;Input: N/A → Sentiment:&quot;</code>) prior probabilities:
                  <br />
                  <span className="mono">
                    p_null(Pos) = {calResult.pPosNull.toFixed(2)}, p_null(Neg) = {calResult.pNegNull.toFixed(2)}
                  </span>
                </div>
                <button
                  type="button"
                  className={`step-btn ${useCalibration ? 'primary' : ''}`}
                  onClick={() => setUseCalibration((v) => !v)}
                >
                  {useCalibration ? 'Contextual Calibration: ON (W = diag(p_null)⁻¹)' : 'Enable Contextual Calibration (N/A Debiasing)'}
                </button>
              </div>

              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Output Distribution &amp; Prediction</div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>P(Positive)</span>
                    <strong className="mono">{(calResult.activePos * 100).toFixed(1)}%</strong>
                  </div>
                  <div className="kv-row">
                    <span>P(Negative) [Gold]</span>
                    <strong className="mono">{(calResult.activeNeg * 100).toFixed(1)}%</strong>
                  </div>
                  <div className="kv-row">
                    <span>Predicted Class</span>
                    <strong
                      className="mono"
                      style={{ color: calResult.isRight ? 'var(--ok)' : 'var(--danger)' }}
                    >
                      {calResult.predicted} ({calResult.isRight ? 'CORRECT' : 'BIAS FLIP!'})
                    </strong>
                  </div>
                </div>
                <div style={{ marginTop: '0.55rem', fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                  Formula: <span className="mono">q(y) ∝ p_raw(y) / p_null(y)</span>
                </div>
              </div>
            </div>

            <div className={`lab-banner ${calResult.isRight ? 'lab-banner--ok' : 'lab-banner--danger'}`}>
              <span style={{ fontSize: '0.82rem' }}>
                {useCalibration
                  ? `Dividing by the content-free null prior (${calResult.pPosNull.toFixed(2)} / ${calResult.pNegNull.toFixed(2)}) cancels order and majority-label bias, restoring Negative (${(calResult.pNegCal * 100).toFixed(1)}%)!`
                  : calResult.isRight
                  ? 'Here recency bias happens to point toward Negative — try switching to "2 Neg → 2 Pos" or "3 Pos / 1 Neg" to watch the raw prediction flip!'
                  : 'Raw ICL prediction flipped to Positive solely because the final/majority prompt labels skewed p_null(Pos) upward! Toggle Contextual Calibration ON to fix it.'}
              </span>
            </div>
          </>
        ) : (
          <>
            <div className="lab-grid-2">
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">CoT-SC Sampling Budget (K Paths)</div>
                <div className="slider-control">
                  <div className="kv-row">
                    <span>Sampled Reasoning Chains (K)</span>
                    <strong className="mono">K = {numPaths}</strong>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={7}
                    step={2}
                    value={numPaths}
                    onChange={(e) => setNumPaths(Number(e.target.value))}
                  />
                </div>
                <div style={{ marginTop: '0.5rem', fontSize: '0.8rem' }}>
                  Majority Answer:{' '}
                  <strong className="mono" style={{ color: cotStats.winner === '42' ? 'var(--ok)' : 'var(--danger)' }}>
                    {cotStats.winner}
                  </strong>{' '}
                  ({cotStats.winnerVotes}/{numPaths} votes · {(cotStats.agreement * 100).toFixed(0)}% agreement)
                </div>
              </div>

              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">
                  <BarChart2 size={13} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                  Selective Abstention &amp; ECE (8-Item Probe)
                </div>
                <div className="slider-control">
                  <div className="kv-row">
                    <span>Abstention Threshold (τ_conf)</span>
                    <strong className="mono">{abstainTau.toFixed(2)}</strong>
                  </div>
                  <input
                    type="range"
                    min={0.4}
                    max={0.95}
                    step={0.05}
                    value={abstainTau}
                    onChange={(e) => setAbstainTau(Number(e.target.value))}
                  />
                </div>
                <div className="kv-list" style={{ marginTop: '0.45rem' }}>
                  <div className="kv-row">
                    <span>Coverage (Answered / Total)</span>
                    <strong className="mono">
                      {cotStats.answered.length}/{ECE_ITEMS.length} ({(cotStats.coverage * 100).toFixed(0)}%)
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Selective Accuracy / Error Risk</span>
                    <strong className="mono" style={{ color: cotStats.selectiveRisk <= 0.2 ? 'var(--ok)' : 'var(--warn)' }}>
                      {(cotStats.selectiveAcc * 100).toFixed(0)}% acc · {(cotStats.selectiveRisk * 100).toFixed(0)}% risk
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Dataset ECE (2-bin)</span>
                    <strong className="mono">{cotStats.ece.toFixed(3)}</strong>
                  </div>
                </div>
              </div>
            </div>

            <div className="panel-box">
              <div className="panel-box-title">Sampled CoT Rationales &amp; Hallucination Classification</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                {cotStats.active.map((p) => (
                  <div
                    key={p.id}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: '0.75rem',
                      padding: '0.38rem 0.6rem',
                      borderRadius: 'var(--radius-xs)',
                      background: p.correct ? 'var(--ok-soft)' : 'var(--danger-soft)',
                      border: `1px solid ${p.correct ? 'var(--ok-border)' : 'var(--danger-border)'}`,
                      fontSize: '0.79rem',
                    }}
                  >
                    <span>
                      <strong className="mono">Path #{p.id}:</strong> {p.rationale}
                    </span>
                    <span className="mono" style={{ fontWeight: 700, whiteSpace: 'nowrap' }}>
                      Ans={p.answer} {p.correct ? '✓' : `(${p.errorType})`}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </CustomLab>
  );
}
