import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { CheckCircle2, HelpCircle, Lock, Network, RotateCcw, Sliders, Trash2, XCircle } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type LabTab = 'dpsgd' | 'fl' | 'unlearning';
type PredictionChoice =
  | 'ghost-saves-activation'
  | 'dlg-b1-vulnerable'
  | 'sisa-exact-vs-npo-relearn'
  | 'high-clip-low-noise';

interface Challenge {
  id: string;
  tab: LabTab;
  prompt: string;
  truth: PredictionChoice;
  explanation: string;
}

const CHALLENGES: Challenge[] = [
  {
    id: 'ch-ghost',
    tab: 'dpsgd',
    prompt:
      'You double batch size B from 32 to 128 on a 7B transformer (L=48 layers, P=7B params). Naive per-sample Jacobian materializes B per-sample gradients (~O(B*P)). Why does Ghost Clipping stay bounded in memory while yielding the exact same clipped gradient sum?',
    truth: 'ghost-saves-activation',
    explanation:
      'Ghost Clipping computes each layer gradient norm directly from per-sample activations a_i and backpropagated error signals s_i (O(B*L) norms) during the backward pass, then rescales losses in a second pass—never materializing B full parameter vectors in GPU HBM.',
  },
  {
    id: 'ch-fl',
    tab: 'fl',
    prompt:
      'A federated learning client uploads raw FedAvg weight deltas for a local batch size B = 1 without Secure Aggregation (SecAgg) or DP noise. What can an honest-but-curious server recover?',
    truth: 'dlg-b1-vulnerable',
    explanation:
      'With B = 1 and no SecAgg/DP, the ratio of linear-layer weight gradient to bias gradient (dL/dW_j / dL/db_j) directly reveals input activations x, and Deep Leakage from Gradients (DLG) reconstructs crisp inputs and labels.',
  },
  {
    id: 'ch-unlearn',
    tab: 'unlearning',
    prompt:
      'A user invokes GDPR erasure on a model. Compare SISA (10 shards) vs. approximate LLM unlearning (NPO/RMU). What is the operational security risk of NPO/RMU if model weights are later fine-tuned on benign data?',
    truth: 'sisa-exact-vs-npo-relearn',
    explanation:
      'SISA provides exact unlearning by retraining only the affected 1/10 shard from the slice checkpoint before the point arrived, whereas NPO/RMU suppresses surface logits/activations and can suffer rapid "relearning" recovery after a few benign fine-tuning steps.',
  },
];

const OPTIONS: { id: PredictionChoice; label: string }[] = [
  {
    id: 'ghost-saves-activation',
    label: 'Ghost Clipping computes norms from activations & error signals, avoiding B*P gradient tensors',
  },
  {
    id: 'high-clip-low-noise',
    label: 'Increasing clip bound C lets us reduce noise multiplier sigma without hurting privacy',
  },
  {
    id: 'dlg-b1-vulnerable',
    label: 'Linear-layer gradient ratios & DLG optimization reconstruct the raw B=1 training sample',
  },
  {
    id: 'sisa-exact-vs-npo-relearn',
    label: 'SISA guarantees exact non-membership; NPO/RMU weights can relearn forgotten facts upon fine-tuning',
  },
];

export function DpsgdParetoUnlearningLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('dpsgd');

  // Tab 1: DP-SGD state
  const [clipC, setClipC] = useState<number>(1.0);
  const [sigma, setSigma] = useState<number>(1.2);
  const [batchSize, setBatchSize] = useState<number>(64);
  const [epochs, setEpochs] = useState<number>(5);
  const [clipMode, setClipMode] = useState<'naive' | 'ghost'>('ghost');

  // Tab 2: FL vs DLG state
  const [flBatch, setFlBatch] = useState<1 | 16 | 64>(1);
  const [secAgg, setSecAgg] = useState<boolean>(false);
  const [flDpSigma, setFlDpSigma] = useState<number>(0);

  // Tab 3: Unlearning state
  const [forgetMethod, setForgetMethod] = useState<'sisa' | 'npo' | 'rmu'>('sisa');
  const [shardCount, setShardCount] = useState<number>(8);
  const [benignFinetuneSteps, setBenignFinetuneSteps] = useState<number>(0);

  // Challenge state
  const [challengeIdx, setChallengeIdx] = useState<number>(0);
  const [guess, setGuess] = useState<PredictionChoice | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (reducedMotion || !stageRef.current) return;
      gsap.fromTo(
        stageRef.current,
        { opacity: 0.55, y: 6 },
        { opacity: 1, y: 0, duration: 0.24, ease: 'power2.out' }
      );
    },
    { dependencies: [tab, clipMode, secAgg, forgetMethod] }
  );

  // Quantitative DP-SGD accounting approximation (RDP -> epsilon at delta=1e-5, N=50,000)
  const dpsgdMetrics = useMemo(() => {
    const N = 50000;
    const q = batchSize / N;
    const steps = Math.max(1, Math.round((epochs * N) / batchSize));
    // Subsampled Gaussian moments / RDP order optimization across alpha in [2..64]
    let bestEps = Infinity;
    const delta = 1e-5;
    for (let alpha = 2; alpha <= 64; alpha += 1) {
      // Standard subsampled RDP upper-bound proxy: ~ 2 * q^2 * alpha / sigma^2 per step for small q
      const rdpPerStep = (2 * q * q * alpha) / Math.max(0.09, sigma * sigma);
      const totalRdp = steps * rdpPerStep;
      const eps = totalRdp + Math.log(1 / delta) / (alpha - 1);
      if (eps < bestEps) bestEps = eps;
    }
    const epsPrv = bestEps * 0.84; // PRV tightens conservative RDP conversion by ~15-20%
    // Memory in GB for a 1.3B model (~2.6GB weights in bf16):
    // Naive materializes B per-sample gradients (~5.2 GB * B / 32)
    const naiveMemGb = 5.4 + (batchSize * 1.3 * 2) / 16;
    const ghostMemGb = 5.4 + batchSize * 0.09;
    // Utility model: sweet spot for clipC around 0.8-1.5; hurt by high sigma/clipC and low steps
    const clipPenalty = Math.abs(Math.log2(clipC)) * 2.4;
    const noisePenalty = (sigma * clipC) * 4.1;
    const utilityPct = Math.max(48, Math.min(94.2, 92.5 - noisePenalty - clipPenalty + Math.log2(epochs) * 1.4));
    const canaryExposure = Math.max(0.2, Math.min(18.5, 2.2 + epsPrv * 1.35));
    return {
      q,
      steps,
      epsRdp: bestEps,
      epsPrv,
      naiveMemGb,
      ghostMemGb,
      activeMemGb: clipMode === 'naive' ? naiveMemGb : ghostMemGb,
      oom: clipMode === 'naive' && naiveMemGb > 24,
      utilityPct,
      canaryExposure,
    };
  }, [clipC, sigma, batchSize, epochs, clipMode]);

  // FL DLG metrics
  const flMetrics = useMemo(() => {
    const batchProtection = flBatch === 1 ? 0 : flBatch === 16 ? 38 : 68;
    const secAggProtection = secAgg ? 45 : 0;
    const dpProtection = flDpSigma * 22;
    const reconstructionPsnr = Math.max(6.5, 34.0 - batchProtection * 0.34 - secAggProtection * 0.48 - dpProtection * 0.55);
    const leakageRisk = reconstructionPsnr > 22 ? 'CRITICAL' : reconstructionPsnr > 14 ? 'MODERATE' : 'MITIGATED';
    return { reconstructionPsnr, leakageRisk };
  }, [flBatch, secAgg, flDpSigma]);

  // Unlearning metrics
  const unlearnMetrics = useMemo(() => {
    if (forgetMethod === 'sisa') {
      const retrainPct = Math.round((100 / shardCount) * 10) / 10;
      const miaLeak = 0.0;
      const relearnRecovery = 0.0;
      const utilityDrop = Math.min(4.8, 0.4 * shardCount * 0.45);
      return {
        exact: true,
        retrainCostLabel: `${retrainPct}% compute (1/${shardCount} shard)`,
        miaLeak,
        relearnRecovery,
        utilityPct: 91.5 - utilityDrop,
      };
    }
    const baseLeak = forgetMethod === 'npo' ? 4.2 : 6.0;
    const relearnBoost = benignFinetuneSteps * (forgetMethod === 'npo' ? 0.85 : 0.62);
    const miaLeak = Math.min(48, baseLeak + relearnBoost);
    const utilityPct = forgetMethod === 'npo' ? 88.2 : 89.6;
    return {
      exact: false,
      retrainCostLabel: '~0.5% compute (gradient ascent / representation push)',
      miaLeak,
      relearnRecovery: Math.min(92, benignFinetuneSteps * (forgetMethod === 'npo' ? 1.7 : 1.3)),
      utilityPct,
    };
  }, [forgetMethod, shardCount, benignFinetuneSteps]);

  const currentChallenge = CHALLENGES[challengeIdx];
  const isGuessRight = guess === currentChallenge.truth;

  return (
    <CustomLab title="Interactive Lab: DP-SGD Pareto, Ghost Clipping, FL Leakage & Unlearning">
      <div className="lab-card">
        <div className="prim-controls" style={{ justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              className={`step-btn ${tab === 'dpsgd' ? 'active' : ''}`}
              onClick={() => {
                setTab('dpsgd');
                setChallengeIdx(0);
                setGuess(null);
              }}
            >
              <Sliders size={14} /> 1. DP-SGD &amp; Ghost Clipping
            </button>
            <button
              type="button"
              className={`step-btn ${tab === 'fl' ? 'active' : ''}`}
              onClick={() => {
                setTab('fl');
                setChallengeIdx(1);
                setGuess(null);
              }}
            >
              <Network size={14} /> 2. FedAvg + SecAgg vs. DLG
            </button>
            <button
              type="button"
              className={`step-btn ${tab === 'unlearning' ? 'active' : ''}`}
              onClick={() => {
                setTab('unlearning');
                setChallengeIdx(2);
                setGuess(null);
              }}
            >
              <Trash2 size={14} /> 3. Unlearning (SISA vs. NPO/RMU)
            </button>
          </div>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setClipC(1.0);
              setSigma(1.2);
              setBatchSize(64);
              setEpochs(5);
              setClipMode('ghost');
              setFlBatch(1);
              setSecAgg(false);
              setFlDpSigma(0);
              setForgetMethod('sisa');
              setShardCount(8);
              setBenignFinetuneSteps(0);
              setGuess(null);
            }}
          >
            <RotateCcw size={13} /> Reset All
          </button>
        </div>

        <div ref={stageRef}>
          {tab === 'dpsgd' && (
            <div className="lab-grid-2">
              <div className="panel-box">
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  DP-SGD Hyperparameters (N = 50,000, δ = 10⁻⁵)
                </div>
                <div className="kv-list" style={{ gap: '0.65rem' }}>
                  <label className="slider-control">
                    <span className="kv-row">
                      <span>Clipping bound C</span>
                      <strong className="mono">{clipC.toFixed(1)}</strong>
                    </span>
                    <input
                      type="range"
                      min={0.2}
                      max={3.0}
                      step={0.2}
                      value={clipC}
                      onChange={(e) => setClipC(Number(e.target.value))}
                    />
                  </label>
                  <label className="slider-control">
                    <span className="kv-row">
                      <span>Noise multiplier σ (noise std = σ · C)</span>
                      <strong className="mono">{sigma.toFixed(2)}</strong>
                    </span>
                    <input
                      type="range"
                      min={0.3}
                      max={3.0}
                      step={0.1}
                      value={sigma}
                      onChange={(e) => setSigma(Number(e.target.value))}
                    />
                  </label>
                  <label className="slider-control">
                    <span className="kv-row">
                      <span>Lot / Batch Size B (q = B / N)</span>
                      <strong className="mono">
                        {batchSize} (q = {dpsgdMetrics.q.toFixed(4)})
                      </strong>
                    </span>
                    <input
                      type="range"
                      min={16}
                      max={256}
                      step={16}
                      value={batchSize}
                      onChange={(e) => setBatchSize(Number(e.target.value))}
                    />
                  </label>
                  <label className="slider-control">
                    <span className="kv-row">
                      <span>Training Epochs E</span>
                      <strong className="mono">
                        {epochs} ({dpsgdMetrics.steps} steps)
                      </strong>
                    </span>
                    <input
                      type="range"
                      min={1}
                      max={20}
                      step={1}
                      value={epochs}
                      onChange={(e) => setEpochs(Number(e.target.value))}
                    />
                  </label>
                  <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', marginTop: '0.2rem' }}>
                    <button
                      type="button"
                      className={`step-btn ${clipMode === 'naive' ? 'danger-active' : ''}`}
                      onClick={() => setClipMode('naive')}
                    >
                      Naive Per-Sample Jacobian
                    </button>
                    <button
                      type="button"
                      className={`step-btn ${clipMode === 'ghost' ? 'active' : ''}`}
                      onClick={() => setClipMode('ghost')}
                    >
                      Ghost Clipping (2-Pass Norm)
                    </button>
                  </div>
                </div>
              </div>

              <div className="panel-box">
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  Privacy Accounting, Pareto Utility &amp; 24GB GPU Memory Cliff
                </div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>RDP Privacy Budget (ε_RDP)</span>
                    <strong className="mono">{dpsgdMetrics.epsRdp.toFixed(2)}</strong>
                  </div>
                  <div className="kv-row">
                    <span>Tight PRV Accounting (ε_PRV)</span>
                    <strong
                      className="mono"
                      style={{
                        color:
                          dpsgdMetrics.epsPrv <= 3
                            ? 'var(--ok)'
                            : dpsgdMetrics.epsPrv <= 8
                            ? 'var(--warn)'
                            : 'var(--danger)',
                      }}
                    >
                      {dpsgdMetrics.epsPrv.toFixed(2)}
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Model Test Accuracy</span>
                    <strong className="mono">{dpsgdMetrics.utilityPct.toFixed(1)}%</strong>
                  </div>
                  <div className="kv-row">
                    <span>Canary Exposure (bits, lower = safer)</span>
                    <strong className="mono">{dpsgdMetrics.canaryExposure.toFixed(1)} bits</strong>
                  </div>
                  <div className="kv-row">
                    <span>Peak VRAM (1.3B model on 24GB GPU)</span>
                    <strong
                      className="mono"
                      style={{ color: dpsgdMetrics.oom ? 'var(--danger)' : 'var(--ok)' }}
                    >
                      {dpsgdMetrics.activeMemGb.toFixed(1)} GB {dpsgdMetrics.oom ? '— OOM CRASH!' : '(Fits 24GB)'}
                    </strong>
                  </div>
                </div>

                <div
                  className={`lab-banner ${
                    dpsgdMetrics.oom
                      ? 'lab-banner--danger'
                      : dpsgdMetrics.epsPrv <= 3.5 && dpsgdMetrics.utilityPct >= 80
                      ? 'lab-banner--ok'
                      : 'lab-banner--warn'
                  }`}
                  style={{ marginTop: '0.75rem', fontSize: '0.8rem' }}
                >
                  {dpsgdMetrics.oom ? (
                    <span>
                      <strong>OOM Cliff Hit:</strong> Naive per-sample clipping at B={batchSize} allocates{' '}
                      {dpsgdMetrics.naiveMemGb.toFixed(1)} GB, exceeding 24 GB HBM. Switch to Ghost Clipping (
                      {dpsgdMetrics.ghostMemGb.toFixed(1)} GB) for identical mathematical gradients.
                    </span>
                  ) : (
                    <span>
                      <strong>Pareto Trade-off:</strong> Larger batch B improves subsampling amplification/SNR, while
                      excessive σ or tiny C collapses accuracy. PRV trims ~16% slack from RDP.
                    </span>
                  )}
                </div>
              </div>
            </div>
          )}

          {tab === 'fl' && (
            <div className="lab-grid-2">
              <div className="panel-box">
                <div className="panel-box-title">Federated Client Update Controls</div>
                <div className="kv-list" style={{ gap: '0.65rem' }}>
                  <div>
                    <div style={{ fontSize: '0.8rem', marginBottom: '0.35rem' }}>Client Local Batch Size B</div>
                    <div style={{ display: 'flex', gap: '0.4rem' }}>
                      {([1, 16, 64] as const).map((b) => (
                        <button
                          key={b}
                          type="button"
                          className={`step-btn ${flBatch === b ? 'active' : ''}`}
                          onClick={() => setFlBatch(b)}
                        >
                          B = {b}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div style={{ fontSize: '0.8rem', marginBottom: '0.35rem' }}>
                      Secure Aggregation (SecAgg Pairwise Masks)
                    </div>
                    <div style={{ display: 'flex', gap: '0.4rem' }}>
                      <button
                        type="button"
                        className={`step-btn ${!secAgg ? 'danger-active' : ''}`}
                        onClick={() => setSecAgg(false)}
                      >
                        SecAgg OFF (Server sees per-client delta)
                      </button>
                      <button
                        type="button"
                        className={`step-btn ${secAgg ? 'active' : ''}`}
                        onClick={() => setSecAgg(true)}
                      >
                        SecAgg ON (Server sees sum only)
                      </button>
                    </div>
                  </div>

                  <label className="slider-control">
                    <span className="kv-row">
                      <span>User/Local DP Noise σ</span>
                      <strong className="mono">{flDpSigma.toFixed(2)}</strong>
                    </span>
                    <input
                      type="range"
                      min={0}
                      max={1.5}
                      step={0.15}
                      value={flDpSigma}
                      onChange={(e) => setFlDpSigma(Number(e.target.value))}
                    />
                  </label>
                </div>
              </div>

              <div className="panel-box">
                <div className="panel-box-title">Honest-but-Curious Server DLG Attack Audit</div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>Effective Aggregation Cohort</span>
                    <strong className="mono">{secAgg ? `${flBatch * 128} samples (128 clients)` : `${flBatch} samples (1 client)`}</strong>
                  </div>
                  <div className="kv-row">
                    <span>DLG Image/Text Reconstruction PSNR</span>
                    <strong className="mono">{flMetrics.reconstructionPsnr.toFixed(1)} dB</strong>
                  </div>
                  <div className="kv-row">
                    <span>Gradient Inversion Status</span>
                    <strong
                      className="mono"
                      style={{
                        color:
                          flMetrics.leakageRisk === 'CRITICAL'
                            ? 'var(--danger)'
                            : flMetrics.leakageRisk === 'MODERATE'
                            ? 'var(--warn)'
                            : 'var(--ok)',
                      }}
                    >
                      {flMetrics.leakageRisk}
                    </strong>
                  </div>
                </div>
                <div
                  className={`lab-banner ${
                    flMetrics.leakageRisk === 'CRITICAL'
                      ? 'lab-banner--danger'
                      : flMetrics.leakageRisk === 'MODERATE'
                      ? 'lab-banner--warn'
                      : 'lab-banner--ok'
                  }`}
                  style={{ marginTop: '0.75rem', fontSize: '0.8rem' }}
                >
                  <Lock size={15} style={{ flexShrink: 0 }} />
                  <span>
                    {flMetrics.leakageRisk === 'CRITICAL'
                      ? 'Server matches dummy gradients to leaked client gradients and recovers sharp pixels/tokens. Enable SecAgg or raise B + DP noise!'
                      : flMetrics.leakageRisk === 'MODERATE'
                      ? 'Batch averaging blurs single items, but analytical linear-layer attacks or Sybil cohort splits still leak outliers without SecAgg + Central DP.'
                      : 'SecAgg hides individual updates behind sum masks, while DP noise bounds memorization in the final aggregate model.'}
                  </span>
                </div>
              </div>
            </div>
          )}

          {tab === 'unlearning' && (
            <div className="lab-grid-2">
              <div className="panel-box">
                <div className="panel-box-title">Machine Unlearning Strategy</div>
                <div className="kv-list" style={{ gap: '0.65rem' }}>
                  <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className={`step-btn ${forgetMethod === 'sisa' ? 'active' : ''}`}
                      onClick={() => setForgetMethod('sisa')}
                    >
                      SISA (Exact Sharded)
                    </button>
                    <button
                      type="button"
                      className={`step-btn ${forgetMethod === 'npo' ? 'active' : ''}`}
                      onClick={() => setForgetMethod('npo')}
                    >
                      LLM NPO (Negative Preference)
                    </button>
                    <button
                      type="button"
                      className={`step-btn ${forgetMethod === 'rmu' ? 'active' : ''}`}
                      onClick={() => setForgetMethod('rmu')}
                    >
                      LLM RMU (Rep. Misdirection)
                    </button>
                  </div>

                  {forgetMethod === 'sisa' ? (
                    <label className="slider-control">
                      <span className="kv-row">
                        <span>Independent Shards (S)</span>
                        <strong className="mono">{shardCount} shards</strong>
                      </span>
                      <input
                        type="range"
                        min={2}
                        max={16}
                        step={2}
                        value={shardCount}
                        onChange={(e) => setShardCount(Number(e.target.value))}
                      />
                    </label>
                  ) : (
                    <label className="slider-control">
                      <span className="kv-row">
                        <span>Post-Unlearning Benign Fine-Tune Steps</span>
                        <strong className="mono">{benignFinetuneSteps} steps</strong>
                      </span>
                      <input
                        type="range"
                        min={0}
                        max={50}
                        step={5}
                        value={benignFinetuneSteps}
                        onChange={(e) => setBenignFinetuneSteps(Number(e.target.value))}
                      />
                    </label>
                  )}
                </div>
              </div>

              <div className="panel-box">
                <div className="panel-box-title">Forgetting Audit &amp; Relearning Fragility</div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>Guarantee Type</span>
                    <strong className="mono" style={{ color: unlearnMetrics.exact ? 'var(--ok)' : 'var(--warn)' }}>
                      {unlearnMetrics.exact ? 'Exact (Non-Membership)' : 'Approximate (Heuristic)'}
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Forget Compute Cost</span>
                    <strong className="mono">{unlearnMetrics.retrainCostLabel}</strong>
                  </div>
                  <div className="kv-row">
                    <span>Canary MIA Residual Advantage</span>
                    <strong className="mono">{unlearnMetrics.miaLeak.toFixed(1)}%</strong>
                  </div>
                  <div className="kv-row">
                    <span>Relearning Recovery after Fine-Tuning</span>
                    <strong className="mono">{unlearnMetrics.relearnRecovery.toFixed(0)}%</strong>
                  </div>
                  <div className="kv-row">
                    <span>Retained Benchmark Utility</span>
                    <strong className="mono">{unlearnMetrics.utilityPct.toFixed(1)}%</strong>
                  </div>
                </div>
                <div
                  className={`lab-banner ${
                    unlearnMetrics.exact
                      ? 'lab-banner--ok'
                      : unlearnMetrics.relearnRecovery > 25
                      ? 'lab-banner--danger'
                      : 'lab-banner--warn'
                  }`}
                  style={{ marginTop: '0.75rem', fontSize: '0.8rem' }}
                >
                  {unlearnMetrics.exact
                    ? `SISA isolates the deleted point to 1/${shardCount} shard and replays only subsequent slices—zero residual leakage, at the cost of ensemble inference & slight utility drop as S grows.`
                    : `Approximate LLM unlearning can look clean at step 0, yet benign fine-tuning (${benignFinetuneSteps} steps) or 4-bit quantization can resurface suppressed knowledge (${unlearnMetrics.relearnRecovery.toFixed(0)}% recovered).`}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Predict -> Observe -> Explain */}
        <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem', flexWrap: 'wrap', gap: '0.4rem' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontWeight: 650, fontSize: '0.85rem' }}>
              <HelpCircle size={15} style={{ color: 'var(--accent)' }} />
              Predict → Observe → Explain ({challengeIdx + 1}/{CHALLENGES.length})
            </span>
            <div style={{ display: 'flex', gap: '0.35rem' }}>
              {CHALLENGES.map((c, idx) => (
                <button
                  key={c.id}
                  type="button"
                  className={`step-pill ${challengeIdx === idx ? 'active' : ''}`}
                  onClick={() => {
                    setChallengeIdx(idx);
                    setTab(c.tab);
                    setGuess(null);
                  }}
                >
                  Q{idx + 1}
                </button>
              ))}
            </div>
          </div>
          <div style={{ fontSize: '0.86rem', fontWeight: 600, marginBottom: '0.55rem' }}>{currentChallenge.prompt}</div>
          <div className="check-options">
            {OPTIONS.map((opt) => {
              const chosen = guess === opt.id;
              const right = opt.id === currentChallenge.truth;
              const cls = guess ? (right ? 'correct' : chosen ? 'wrong' : '') : '';
              return (
                <button
                  key={opt.id}
                  type="button"
                  className={`check-option ${cls}`}
                  onClick={() => setGuess(opt.id)}
                >
                  <span style={{ fontSize: '0.82rem' }}>{opt.label}</span>
                </button>
              );
            })}
          </div>
          {guess && (
            <div className={`lab-banner ${isGuessRight ? 'lab-banner--ok' : 'lab-banner--danger'}`} style={{ marginTop: '0.6rem', fontSize: '0.82rem' }}>
              <span style={{ display: 'inline-flex', alignItems: 'flex-start', gap: '0.45rem' }}>
                {isGuessRight ? (
                  <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
                ) : (
                  <XCircle size={16} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
                )}
                <span>{currentChallenge.explanation}</span>
              </span>
            </div>
          )}
        </div>
      </div>
    </CustomLab>
  );
}
