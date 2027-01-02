import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { AlertTriangle, CheckCircle2, Cpu, Play, RotateCcw, Sparkles, XCircle, Zap } from 'lucide-react';
import { CustomLab, MathFormula } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type WorkloadId = 'code' | 'chat' | 'creative';
type Lookahead = 3 | 5 | 8;
type BatchMode = 1 | 64;

interface WorkloadSpec {
  id: WorkloadId;
  label: string;
  alpha: number;
  tempLabel: string;
  promptPrefix: string;
  draftTokens: string[];
  altTokens: string[];
  bonusToken: string;
}

const WORKLOADS: Record<WorkloadId, WorkloadSpec> = {
  code: {
    id: 'code',
    label: 'Code / JSON (α=0.90)',
    alpha: 0.9,
    tempLabel: 'T=0.2 · deterministic syntax',
    promptPrefix: '# Python Fibonacci',
    draftTokens: ['def', ' fib', '(n', '):', '\n', '  if', ' n', ' <='],
    altTokens: ['async', ' calc', '(num', ': int', '\n  """', '  return', ' num', ' =='],
    bonusToken: ' 1:',
  },
  chat: {
    id: 'chat',
    label: 'General Chat (α=0.72)',
    alpha: 0.72,
    tempLabel: 'T=0.7 · balanced prose',
    promptPrefix: 'Explain caching:',
    draftTokens: ['The', ' main', ' trade', '-off', ' is', ' extra', ' RAM', ' cost'],
    altTokens: ['A', ' core', ' benefit', ' here', ' lies', ' faster', ' HBM', ' hits'],
    bonusToken: '.',
  },
  creative: {
    id: 'creative',
    label: 'Creative / High-T (α=0.40)',
    alpha: 0.4,
    tempLabel: 'T=1.1 · high entropy',
    promptPrefix: 'At twilight,',
    draftTokens: ['crimson', ' clouds', ' drifted', ' across', ' silent', ' glass', ' spires', ' while'],
    altTokens: ['amber', ' lanterns', ' flickered', ' beneath', ' ancient', ' basalt', ' arches', ' as'],
    bonusToken: ' rain',
  },
};

const WORKLOAD_IDS: WorkloadId[] = ['code', 'chat', 'creative'];
const LOOKAHEADS: Lookahead[] = [3, 5, 8];
const BATCH_MODES: { value: BatchMode; label: string; sub: string }[] = [
  { value: 1, label: 'B=1', sub: 'Latency-Bound' },
  { value: 64, label: 'B=64', sub: 'Compute-Saturated' },
];

type TokenStatus = 'accepted' | 'rejected' | 'skipped' | 'bonus';

interface TokenTrace {
  index: number;
  draftToken: string;
  emittedToken: string;
  pTarget: number;
  qDraft: number;
  acceptProb: number;
  uDraw: number;
  status: TokenStatus;
}

interface StepRun {
  runId: number;
  traces: TokenTrace[];
  acceptedCount: number;
  totalEmitted: number;
  firstRejectIdx: number | null; // 0-indexed into draft tokens, or null if all accepted
  residualNote: string;
}

// Deterministic pseudo-random generator so each step feels genuine yet reproducible
function seededRand(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function simulateSpeculativeStep(
  workloadId: WorkloadId,
  gamma: Lookahead,
  runId: number
): StepRun {
  const spec = WORKLOADS[workloadId];
  const alpha = spec.alpha;
  const traces: TokenTrace[] = [];
  let firstRejectIdx: number | null = null;
  let residualNote = '';

  for (let i = 0; i < gamma; i++) {
    const baseSeed = runId * 97 + i * 19 + gamma * 7 + (workloadId === 'code' ? 11 : workloadId === 'chat' ? 23 : 37);
    const rAccept = seededRand(baseSeed);
    const rProb = seededRand(baseSeed + 5);

    if (firstRejectIdx !== null) {
      traces.push({
        index: i,
        draftToken: spec.draftTokens[i],
        emittedToken: '—',
        pTarget: 0,
        qDraft: 0,
        acceptProb: 0,
        uDraw: 0,
        status: 'skipped',
      });
      continue;
    }

    // Calibrate acceptance probability tightly around alpha
    const willAccept = rAccept < alpha;

    let qDraft: number;
    let pTarget: number;
    let acceptProb: number;
    let uDraw: number;

    if (willAccept) {
      // Either p >= q (auto-accept, ratio=1.0) or u <= p/q
      const highConfidence = rProb > 0.32;
      if (highConfidence) {
        qDraft = Number((0.42 + rProb * 0.36).toFixed(2));
        pTarget = Number(Math.min(0.96, qDraft + 0.04 + seededRand(baseSeed + 9) * 0.16).toFixed(2));
        acceptProb = 1.0;
        uDraw = Number((0.12 + seededRand(baseSeed + 13) * 0.72).toFixed(2));
      } else {
        qDraft = Number((0.55 + rProb * 0.25).toFixed(2));
        pTarget = Number(Math.max(0.28, qDraft * (0.68 + seededRand(baseSeed + 11) * 0.25)).toFixed(2));
        acceptProb = Number(Math.min(1, pTarget / qDraft).toFixed(2));
        uDraw = Number(Math.max(0.05, acceptProb * (0.25 + seededRand(baseSeed + 17) * 0.65)).toFixed(2));
      }
      traces.push({
        index: i,
        draftToken: spec.draftTokens[i],
        emittedToken: spec.draftTokens[i],
        pTarget,
        qDraft,
        acceptProb,
        uDraw,
        status: 'accepted',
      });
    } else {
      // Rejected: q > p and u > p/q
      qDraft = Number((0.52 + rProb * 0.32).toFixed(2));
      pTarget = Number(Math.max(0.08, qDraft * (0.22 + seededRand(baseSeed + 15) * 0.38)).toFixed(2));
      acceptProb = Number(Math.min(0.95, pTarget / qDraft).toFixed(2));
      uDraw = Number(
        Math.min(0.98, acceptProb + 0.08 + seededRand(baseSeed + 21) * (0.88 - acceptProb)).toFixed(2)
      );
      firstRejectIdx = i;
      const resampled = spec.altTokens[i];
      residualNote = `Mismatch at pos ${i + 1} ("${spec.draftTokens[i].trim()}"): p/q = ${pTarget.toFixed(2)}/${qDraft.toFixed(2)} = ${acceptProb.toFixed(2)} < u=${uDraw.toFixed(2)} → discarded pos ${i + 2}..${gamma}, resampled "${resampled.trim()}" from norm(max(0, p − q)).`;
      traces.push({
        index: i,
        draftToken: spec.draftTokens[i],
        emittedToken: resampled,
        pTarget,
        qDraft,
        acceptProb,
        uDraw,
        status: 'rejected',
      });
    }
  }

  // Position γ+1: Bonus token ONLY if all γ draft tokens were accepted
  if (firstRejectIdx === null) {
    traces.push({
      index: gamma,
      draftToken: '+1 bonus',
      emittedToken: spec.bonusToken,
      pTarget: 0.78,
      qDraft: 0,
      acceptProb: 1.0,
      uDraw: 0,
      status: 'bonus',
    });
    residualNote = `All ${gamma} draft tokens accepted! Position ${gamma + 1} of the Target forward pass emits bonus token "${spec.bonusToken.trim()}" for FREE → ${gamma + 1} exact tokens in 1 Target pass.`;
  }

  const acceptedCount = firstRejectIdx === null ? gamma : firstRejectIdx;
  const totalEmitted = acceptedCount + 1;

  return {
    runId,
    traces,
    acceptedCount,
    totalEmitted,
    firstRejectIdx,
    residualNote,
  };
}

// H100 Roofline Timing Model: Target 70B BF16 (140 GB weights) + Draft 1B/EAGLE
const TARGET_WEIGHT_GB = 140;
const HBM3_TB_S = 3.35; // 41.79 ms baseline weight stream
const SUSTAINED_TFLOPS = 420; // Realistic serving GEMM + ragged attention (~42% of 989 peak)

function computeRooflineEconomics(alpha: number, gamma: Lookahead, batchSize: BatchMode) {
  const expectedTokens = (1 - Math.pow(alpha, gamma + 1)) / (1 - alpha);

  // Standard 1-token decode step (K = 1)
  const stdMemMs = (TARGET_WEIGHT_GB / (HBM3_TB_S * 1000)) * 1000 + 0.08 * batchSize; // ~41.8ms at B=1, ~46.9ms at B=64
  const stdCompMs = ((2 * 70e9 * batchSize * 1) / (SUSTAINED_TFLOPS * 1e12)) * 1000; // 0.33ms at B=1, 21.3ms at B=64
  const stdStepMs = Math.max(stdMemMs, stdCompMs) + 0.14 * Math.min(stdMemMs, stdCompMs);

  // Speculative verification step (Target evaluates K = gamma + 1 tokens in parallel!)
  const verifyTokens = batchSize * (gamma + 1);
  const specMemMs = (TARGET_WEIGHT_GB / (HBM3_TB_S * 1000)) * 1000 + 0.095 * batchSize;
  const specCompMs = ((2 * 70e9 * verifyTokens) / (SUSTAINED_TFLOPS * 1e12)) * 1000;
  const lmHeadSoftmaxMs = batchSize === 64 ? 0.042 * verifyTokens : 0.35;
  const targetVerifyMs =
    Math.max(specMemMs, specCompMs) + 0.14 * Math.min(specMemMs, specCompMs) + lmHeadSoftmaxMs;

  // Draft 1B sequential cost (gamma steps) + rejection-sampling sync
  const draftPerStepMs = batchSize === 1 ? 5.1 : 8.6;
  const draftTotalMs = gamma * draftPerStepMs + 1.2;

  const specCycleMs = targetVerifyMs + draftTotalMs;
  const specMsPerToken = specCycleMs / expectedTokens;
  const netSpeedup = stdStepMs / specMsPerToken;

  const isComputeSaturated = specCompMs > specMemMs;
  const wastedFlopPct = (1 - expectedTokens / (gamma + 1)) * 100;

  return {
    expectedTokens,
    verifyTokens,
    stdStepMs,
    targetVerifyMs,
    draftTotalMs,
    specCycleMs,
    specMsPerToken,
    netSpeedup,
    isComputeSaturated,
    wastedFlopPct,
  };
}

export function SpeculativeDecodingLab() {
  const { reducedMotion } = useSlidePlayback();
  const [workloadId, setWorkloadId] = useState<WorkloadId>('code');
  const [gamma, setGamma] = useState<Lookahead>(5);
  const [batchSize, setBatchSize] = useState<BatchMode>(1);
  const [runCounter, setRunCounter] = useState<number>(1);
  const [totalSteps, setTotalSteps] = useState<number>(1);
  const [totalEmittedAcc, setTotalEmittedAcc] = useState<number>(() =>
    simulateSpeculativeStep('code', 5, 1).totalEmitted
  );

  const tokensContainerRef = useRef<HTMLDivElement>(null);
  const speedupBarRef = useRef<HTMLDivElement>(null);

  const spec = WORKLOADS[workloadId];

  const currentRun = useMemo(
    () => simulateSpeculativeStep(workloadId, gamma, runCounter),
    [workloadId, gamma, runCounter]
  );

  const econ = useMemo(
    () => computeRooflineEconomics(spec.alpha, gamma, batchSize),
    [spec.alpha, gamma, batchSize]
  );

  const handleRunStep = () => {
    const nextId = runCounter + 1;
    const nextRun = simulateSpeculativeStep(workloadId, gamma, nextId);
    setRunCounter(nextId);
    setTotalSteps((s) => s + 1);
    setTotalEmittedAcc((acc) => acc + nextRun.totalEmitted);
  };

  const handleConfigChange = (
    nextWorkload: WorkloadId,
    nextGamma: Lookahead,
    nextBatch: BatchMode
  ) => {
    const fresh = simulateSpeculativeStep(nextWorkload, nextGamma, 1);
    setWorkloadId(nextWorkload);
    setGamma(nextGamma);
    setBatchSize(nextBatch);
    setRunCounter(1);
    setTotalSteps(1);
    setTotalEmittedAcc(fresh.totalEmitted);
  };

  useGSAP(
    () => {
      const dur = reducedMotion ? 0 : 0.28;
      if (tokensContainerRef.current) {
        const cards = tokensContainerRef.current.querySelectorAll('.spec-tok-card');
        gsap.fromTo(
          cards,
          { opacity: 0.35, y: 6, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: dur,
            stagger: reducedMotion ? 0 : 0.045,
            ease: 'power2.out',
          }
        );
      }
      if (speedupBarRef.current) {
        const barPct = Math.min(100, Math.max(8, (econ.netSpeedup / 3.8) * 100));
        gsap.to(speedupBarRef.current, {
          width: `${barPct.toFixed(1)}%`,
          duration: dur,
          ease: 'power2.out',
        });
      }
    },
    { dependencies: [runCounter, workloadId, gamma, batchSize, econ.netSpeedup, reducedMotion] }
  );

  const speedupTone =
    econ.netSpeedup >= 1.5
      ? 'var(--ok)'
      : econ.netSpeedup >= 1.0
      ? 'var(--warn)'
      : 'var(--danger)';

  const bannerTone =
    econ.netSpeedup < 1.0
      ? 'lab-banner--danger'
      : econ.isComputeSaturated || econ.netSpeedup < 1.35
      ? 'lab-banner--warn'
      : 'lab-banner--ok';

  const empiricalAvg = totalEmittedAcc / Math.max(1, totalSteps);

  return (
    <CustomLab
      title="Speculative Decoding Acceptance & Exact-Distribution Simulator"
      badge="Target 70B · Draft 1B"
      actions={
        <div className="prim-controls">
          <button
            type="button"
            className="step-btn primary"
            onClick={handleRunStep}
          >
            <Play size={13} /> Run 1 Speculative Step
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => handleConfigChange(workloadId, gamma, batchSize)}
            title="Reset empirical average"
          >
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      {/* Compact 3-Control Selector Strip */}
      <div
        className="lab-grid-3"
        style={{
          gap: '0.55rem',
          padding: '0.5rem 0.7rem',
          borderRadius: 'var(--radius-sm)',
          background: 'var(--bg-subtle)',
          border: '1px solid var(--border)',
        }}
      >
        <div>
          <div className="panel-box-title" style={{ marginBottom: '0.28rem', fontSize: '0.69rem' }}>
            Workload Acceptance Rate (<span style={{ textTransform: 'none' }}>α</span>)
          </div>
          <div className="step-pills" style={{ gap: '0.25rem' }}>
            {WORKLOAD_IDS.map((id) => (
              <button
                key={id}
                type="button"
                className={`step-btn ${workloadId === id ? 'active' : ''}`}
                style={{ padding: '0.2rem 0.46rem', fontSize: '0.72rem' }}
                onClick={() => handleConfigChange(id, gamma, batchSize)}
              >
                {WORKLOADS[id].label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="panel-box-title" style={{ marginBottom: '0.28rem', fontSize: '0.69rem' }}>
            Draft Lookahead (<span style={{ textTransform: 'none' }}>γ</span> tokens)
          </div>
          <div className="step-pills" style={{ gap: '0.25rem' }}>
            {LOOKAHEADS.map((g) => (
              <button
                key={g}
                type="button"
                className={`step-btn ${gamma === g ? 'active' : ''}`}
                style={{ padding: '0.2rem 0.55rem', fontSize: '0.72rem' }}
                onClick={() => handleConfigChange(workloadId, g, batchSize)}
              >
                γ = {g} (+1 bonus)
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="panel-box-title" style={{ marginBottom: '0.28rem', fontSize: '0.69rem' }}>
            Serving Batch Size (B)
          </div>
          <div className="step-pills" style={{ gap: '0.25rem' }}>
            {BATCH_MODES.map((m) => (
              <button
                key={m.value}
                type="button"
                className={`step-btn ${
                  batchSize === m.value
                    ? m.value === 64
                      ? 'danger-active'
                      : 'active'
                    : ''
                }`}
                style={{ padding: '0.2rem 0.52rem', fontSize: '0.72rem' }}
                onClick={() => handleConfigChange(workloadId, gamma, m.value)}
              >
                {m.label} · {m.sub}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Parallel Verification Trace */}
      <div
        className="panel-box"
        style={{ padding: '0.65rem 0.85rem', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.5rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.78rem', fontWeight: 700 }}>
            <Sparkles size={14} style={{ color: 'var(--accent)' }} />
            <span>
              Step #{runCounter}: Draft proposes {gamma} tokens → Target 70B verifies all{' '}
              <span className="mono">{gamma + 1}</span> positions in 1 parallel pass
            </span>
          </div>
          <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
            {spec.tempLabel} · Emitted: <strong style={{ color: 'var(--ok)' }}>{currentRun.totalEmitted} tok</strong> (avg {empiricalAvg.toFixed(2)} over {totalSteps} runs)
          </span>
        </div>

        {/* Token Verification Strip */}
        <div
          ref={tokensContainerRef}
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${currentRun.traces.length}, minmax(0, 1fr))`,
            gap: '0.4rem',
          }}
        >
          {currentRun.traces.map((t) => {
            const isAccepted = t.status === 'accepted';
            const isRejected = t.status === 'rejected';
            const isBonus = t.status === 'bonus';
            const borderCol = isAccepted
              ? 'var(--ok-border)'
              : isRejected
              ? 'var(--danger-border)'
              : isBonus
              ? 'var(--purple-border)'
              : 'var(--border)';
            const bgCol = isAccepted
              ? 'var(--ok-soft)'
              : isRejected
              ? 'var(--danger-soft)'
              : isBonus
              ? 'var(--purple-soft)'
              : 'var(--bg-subtle)';
            const labelCol = isAccepted
              ? 'var(--ok)'
              : isRejected
              ? 'var(--danger)'
              : isBonus
              ? 'var(--purple)'
              : 'var(--text-faint)';

            return (
              <div
                key={`${runCounter}-${t.index}`}
                className="spec-tok-card"
                style={{
                  border: `1.5px solid ${borderCol}`,
                  background: bgCol,
                  borderRadius: 'var(--radius-sm)',
                  padding: '0.4rem 0.45rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.18rem',
                  opacity: t.status === 'skipped' ? 0.52 : 1,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: '0.67rem',
                    fontWeight: 700,
                    color: labelCol,
                  }}
                >
                  <span className="mono">
                    {isBonus ? `pos ${t.index + 1}` : `d${t.index + 1}`}
                  </span>
                  {isAccepted && <CheckCircle2 size={12} />}
                  {isRejected && <XCircle size={12} />}
                  {isBonus && <Zap size={12} />}
                </div>

                <div
                  className="mono"
                  style={{
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    color: 'var(--text)',
                    textDecoration: isRejected || t.status === 'skipped' ? 'line-through' : 'none',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                  title={`Draft: "${t.draftToken}"`}
                >
                  {isBonus ? `"${t.emittedToken}"` : `"${t.draftToken.replace('\n', '\\n')}"`}
                </div>

                {isRejected ? (
                  <>
                    <div className="mono" style={{ fontSize: '0.67rem', color: 'var(--danger)' }}>
                      p/q={t.acceptProb.toFixed(2)} &lt; u={t.uDraw.toFixed(2)}
                    </div>
                    <div
                      className="mono"
                      style={{
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        color: 'var(--accent)',
                        background: 'var(--bg-elevated)',
                        borderRadius: 4,
                        padding: '0.08rem 0.25rem',
                      }}
                    >
                      → &quot;{t.emittedToken.trim()}&quot;
                    </div>
                  </>
                ) : isAccepted ? (
                  <>
                    <div className="mono" style={{ fontSize: '0.67rem', color: 'var(--text-secondary)' }}>
                      p={t.pTarget.toFixed(2)} q={t.qDraft.toFixed(2)}
                    </div>
                    <div className="mono" style={{ fontSize: '0.67rem', fontWeight: 700, color: 'var(--ok)' }}>
                      u={t.uDraw.toFixed(2)} ≤ {t.acceptProb.toFixed(2)} OK
                    </div>
                  </>
                ) : isBonus ? (
                  <>
                    <div className="mono" style={{ fontSize: '0.67rem', color: 'var(--purple)' }}>
                      Target pos γ+1
                    </div>
                    <div className="mono" style={{ fontSize: '0.67rem', fontWeight: 700, color: 'var(--purple)' }}>
                      FREE BONUS
                    </div>
                  </>
                ) : (
                  <div className="mono" style={{ fontSize: '0.66rem', color: 'var(--text-faint)' }}>
                    KV rolled back
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div
          style={{
            fontSize: '0.76rem',
            color: 'var(--text-secondary)',
            padding: '0.32rem 0.55rem',
            borderRadius: 'var(--radius-xs)',
            background: 'var(--bg-subtle)',
            border: '1px solid var(--border)',
          }}
        >
          <strong style={{ color: 'var(--text)' }}>Rejection Sampling Trace:</strong> {currentRun.residualNote}
        </div>
      </div>

      {/* Bottom KPI & Roofline Comparison Row */}
      <div className="lab-grid-2" style={{ gap: '0.7rem' }}>
        <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
          <div className="panel-box-title" style={{ marginBottom: '0.3rem', fontSize: '0.7rem' }}>
            Exact Analytical Expectation (Geometric Series)
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.6rem',
              flexWrap: 'wrap',
            }}
          >
            <div style={{ fontSize: '0.88rem' }}>
              <MathFormula
                tex={`\\mathbb{E}[\\text{tokens}] = \\frac{1 - \\alpha^{\\gamma+1}}{1 - \\alpha} = \\frac{1 - ${spec.alpha.toFixed(2)}^{${gamma + 1}}}{1 - ${spec.alpha.toFixed(2)}}`}
              />
            </div>
            <div
              className="mono"
              style={{
                fontSize: '1.15rem',
                fontWeight: 800,
                color: 'var(--accent)',
                padding: '0.18rem 0.55rem',
                borderRadius: 'var(--radius-xs)',
                background: 'var(--accent-soft)',
                border: '1px solid var(--accent-border)',
              }}
            >
              {econ.expectedTokens.toFixed(2)} tok/step
            </div>
          </div>
          <div className="kv-list" style={{ marginTop: '0.45rem', gap: '0.2rem', fontSize: '0.76rem' }}>
            <div className="kv-row">
              <span style={{ color: 'var(--text-muted)' }}>Parallel tokens verified per pass</span>
              <span className="mono" style={{ fontWeight: 650 }}>
                B·(γ+1) = {batchSize} × {gamma + 1} = {econ.verifyTokens} tokens
              </span>
            </div>
            <div className="kv-row">
              <span style={{ color: 'var(--text-muted)' }}>Rejected-draft FLOP waste</span>
              <span className="mono" style={{ color: econ.isComputeSaturated ? 'var(--danger)' : 'var(--text-secondary)' }}>
                {econ.wastedFlopPct.toFixed(0)}% of verify slots ({econ.isComputeSaturated ? 'burns real TFLOPS!' : 'hidden in free HBM time'})
              </span>
            </div>
          </div>
        </div>

        <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '0.3rem',
            }}
          >
            <div className="panel-box-title" style={{ margin: 0, fontSize: '0.7rem' }}>
              H100 Wall-Clock Speedup ({batchSize === 1 ? 'HBM-Bound' : 'Tensor-Core Saturated'})
            </div>
            <span className="mono" style={{ fontSize: '1.1rem', fontWeight: 800, color: speedupTone }}>
              {econ.netSpeedup.toFixed(2)}×
            </span>
          </div>

          {/* Visual Speedup Gauge with 1.0x Breakeven Line */}
          <div
            style={{
              position: 'relative',
              height: '20px',
              borderRadius: 'var(--radius-xs)',
              background: 'var(--bg-subtle)',
              border: '1px solid var(--border)',
              overflow: 'hidden',
              marginBottom: '0.45rem',
            }}
          >
            <div
              ref={speedupBarRef}
              style={{
                height: '100%',
                width: `${Math.min(100, Math.max(8, (econ.netSpeedup / 3.8) * 100)).toFixed(1)}%`,
                background: speedupTone,
                borderRadius: '3px',
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: `${((1.0 / 3.8) * 100).toFixed(1)}%`,
                top: 0,
                bottom: 0,
                width: '2px',
                background: 'var(--text)',
                opacity: 0.7,
              }}
              title="1.0× breakeven"
            />
            <span
              className="mono"
              style={{
                position: 'absolute',
                left: `${((1.0 / 3.8) * 100 + 1.5).toFixed(1)}%`,
                top: '2px',
                fontSize: '0.66rem',
                fontWeight: 700,
                color: 'var(--text)',
              }}
            >
              1.0× breakeven
            </span>
          </div>

          <div className="kv-list" style={{ gap: '0.2rem', fontSize: '0.76rem' }}>
            <div className="kv-row">
              <span style={{ color: 'var(--text-muted)' }}>Standard decode (K=1)</span>
              <span className="mono">{econ.stdStepMs.toFixed(1)} ms / tok</span>
            </div>
            <div className="kv-row">
              <span style={{ color: 'var(--text-muted)' }}>Speculative cycle (Target + Draft)</span>
              <span className="mono">
                {econ.targetVerifyMs.toFixed(1)} + {econ.draftTotalMs.toFixed(1)} = {econ.specCycleMs.toFixed(1)} ms →{' '}
                <strong style={{ color: speedupTone }}>{econ.specMsPerToken.toFixed(1)} ms/tok</strong>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Regime Diagnosis Banner */}
      <div className={`lab-banner ${bannerTone}`} style={{ padding: '0.48rem 0.78rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.79rem' }}>
          {econ.netSpeedup < 1.0 ? (
            <AlertTriangle size={16} style={{ color: 'var(--danger)', flexShrink: 0 }} />
          ) : (
            <Cpu size={16} style={{ color: speedupTone, flexShrink: 0 }} />
          )}
          <span>
            {econ.netSpeedup < 1.0 ? (
              <>
                <strong>Compute-Saturation Slowdown ({econ.netSpeedup.toFixed(2)}×)!</strong> At B={batchSize}, verifying{' '}
                {econ.verifyTokens} tokens pushes Target 70B past the H100 compute knee ({econ.targetVerifyMs.toFixed(0)} ms vs.{' '}
                {econ.stdStepMs.toFixed(0)} ms). Rejected drafts waste real Tensor Core FLOPs — throttle γ → 0 at high batch!
              </>
            ) : batchSize === 64 ? (
              <>
                <strong>Near the Batch-Size Crossover ({econ.netSpeedup.toFixed(2)}×):</strong> Verifying {econ.verifyTokens} tokens saturates Tensor Cores; even high α=0.90 loses most of its B=1 advantage. Lower γ or switch off speculation as batch climbs!
              </>
            ) : econ.netSpeedup >= 2.0 ? (
              <>
                <strong>HBM-Bound Sweet Spot ({econ.netSpeedup.toFixed(2)}× lossless speedup):</strong> Scoring {gamma + 1} tokens costs ~{econ.targetVerifyMs.toFixed(1)} ms—virtually identical to 1 token ({econ.stdStepMs.toFixed(1)} ms)—turning idle Tensor Core cycles into {econ.expectedTokens.toFixed(2)} exact tokens/step.
              </>
            ) : (
              <>
                <strong>Low-Acceptance Regime ({econ.netSpeedup.toFixed(2)}×):</strong> At α={spec.alpha.toFixed(2)}, Target rejects early (~{econ.expectedTokens.toFixed(2)} tok/step) so sequential draft overhead ({econ.draftTotalMs.toFixed(1)} ms) eats most of the win. Shrink γ to 3!
              </>
            )}
          </span>
        </div>
      </div>
    </CustomLab>
  );
}
