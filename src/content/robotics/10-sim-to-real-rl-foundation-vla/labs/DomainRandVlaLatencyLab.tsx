import { useMemo, useState } from 'react';
import { RotateCcw, Clock, Layers } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

export function DomainRandVlaLatencyLab() {
  const { reducedMotion } = useSlidePlayback();
  const [drSpread, setDrSpread] = useState(0.35); // +/- friction/mass spread (0..0.8)
  const [vlaHz, setVlaHz] = useState(10); // 2..30 Hz
  const [chunkHorizon, setChunkHorizon] = useState(16); // action steps @ 50Hz
  const [ensembleAlpha, setEnsembleAlpha] = useState(0.5); // 0 = no blending, 1 = heavy smoothing

  const metrics = useMemo(() => {
    const inferenceMs = 1000 / vlaHz;
    const stepMs = 20; // 50 Hz low-level chunk rate
    const staleSteps = inferenceMs / stepMs;
    const chunkMs = chunkHorizon * stepMs;
    const staleRatio = staleSteps / Math.max(chunkHorizon, 1);

    // Sim-to-real transfer model: moderate DR closes the gap; extreme DR hurts nominal precision
    const realShift = 0.42; // nominal physical plant shift vs sim
    const coverage = Math.min(1, drSpread / realShift);
    const overRandPenalty = Math.max(0, drSpread - 0.52) * 38;
    const simReward = Math.max(48, 96 - drSpread * 28);
    const realSuccessBase = 34 + coverage * 56 - overRandPenalty;

    // Latency & chunking impact
    const starvationPenalty = staleRatio > 0.85 ? (staleRatio - 0.85) * 95 : 0;
    const openLoopDriftPenalty = Math.max(0, chunkHorizon - 22) * 1.15;
    const smoothingPenalty = Math.max(0, ensembleAlpha - 0.65) * 18;
    const smoothingBenefit = Math.min(ensembleAlpha, 0.55) * 11;

    const realSuccess = Math.max(
      8,
      Math.min(97, realSuccessBase - starvationPenalty - openLoopDriftPenalty - smoothingPenalty + smoothingBenefit)
    );
    const gap = Math.max(0, simReward - realSuccess);
    const jitterMs = Math.max(0.4, (1 - Math.min(1, ensembleAlpha)) * 8 + staleSteps * 0.9);
    const deadlineOk = inferenceMs < chunkMs * 0.85;

    return {
      inferenceMs,
      chunkMs,
      staleSteps,
      staleRatio,
      simReward,
      realSuccess,
      gap,
      jitterMs,
      deadlineOk,
    };
  }, [drSpread, vlaHz, chunkHorizon, ensembleAlpha]);

  // Dual-rate timeline SVG coordinates (0..400 ms window)
  const tToX = (ms: number) => 84 + Math.min(1, ms / 400) * 340;
  const vlaPeriods = [0, metrics.inferenceMs, metrics.inferenceMs * 2, metrics.inferenceMs * 3].filter((t) => t < 400);

  return (
    <CustomLab
      title="Domain Randomization & Async VLA + 1 kHz RT Timeline Lab"
      badge="Interactive Lab"
      actions={
        <button
          type="button"
          className="step-btn"
          onClick={() => {
            setDrSpread(0.35);
            setVlaHz(10);
            setChunkHorizon(16);
            setEnsembleAlpha(0.5);
          }}
        >
          <RotateCcw size={13} /> Reset
        </button>
      }
    >
      <div className="lab-grid-2">
        {/* Left: Async Dual-Rate Execution Timeline */}
        <div className="panel-box" style={{ padding: '0.65rem' }}>
          <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Clock size={13} /> Dual-Rate Timeline (0 → 400 ms)
          </div>
          <svg
            viewBox="0 0 440 165"
            style={{ width: '100%', height: 'auto', display: 'block', background: 'var(--bg-subtle)', borderRadius: 8 }}
            role="img"
            aria-label="Timeline showing slow VLA chunk inference overlapped with fast 50 Hz chunk replay and 1 kHz servo loop"
          >
            {/* Row labels */}
            <text x={76} y={40} textAnchor="end" fontSize="10" fontWeight="700" fill="var(--purple)">
              VLA ({vlaHz} Hz)
            </text>
            <text x={76} y={84} textAnchor="end" fontSize="10" fontWeight="700" fill="var(--accent)">
              Chunk 50 Hz
            </text>
            <text x={76} y={124} textAnchor="end" fontSize="10" fontWeight="700" fill="var(--ok)">
              Servo 1 kHz
            </text>

            {/* VLA inference blocks */}
            {vlaPeriods.map((t0, idx) => {
              const x0 = tToX(t0);
              const x1 = tToX(t0 + metrics.inferenceMs);
              const w = Math.max(8, x1 - x0 - 3);
              return (
                <g key={idx}>
                  <rect
                    x={x0}
                    y={24}
                    width={w}
                    height={26}
                    rx={5}
                    fill="var(--purple-soft)"
                    stroke="var(--purple)"
                    strokeWidth="1.4"
                    style={{ transition: reducedMotion ? 'none' : 'all 140ms ease' }}
                  />
                  {w > 34 && (
                    <text x={x0 + w / 2} y={41} textAnchor="middle" fontSize="9.5" fill="var(--purple)" fontWeight="650">
                      {metrics.inferenceMs.toFixed(0)}ms
                    </text>
                  )}
                </g>
              );
            })}

            {/* Action Chunk execution span */}
            {vlaPeriods.slice(0, 3).map((t0, idx) => {
              const start = t0 + metrics.inferenceMs;
              if (start >= 400) return null;
              const x0 = tToX(start);
              const x1 = tToX(start + metrics.chunkMs);
              const w = Math.max(6, x1 - x0 - 2);
              return (
                <g key={idx}>
                  <rect
                    x={x0}
                    y={66}
                    width={w}
                    height={24}
                    rx={4}
                    fill={metrics.deadlineOk ? 'var(--accent-soft)' : 'var(--danger-soft)'}
                    stroke={metrics.deadlineOk ? 'var(--accent)' : 'var(--danger)'}
                    strokeWidth="1.3"
                  />
                  {w > 40 && (
                    <text x={x0 + w / 2} y={81} textAnchor="middle" fontSize="9" fill={metrics.deadlineOk ? 'var(--accent)' : 'var(--danger)'}>
                      H={chunkHorizon} ({metrics.chunkMs}ms)
                    </text>
                  )}
                </g>
              );
            })}

            {/* 1 kHz real-time servo pulse bar */}
            <rect x={84} y={110} width={340} height={20} rx={4} fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.2" />
            {Array.from({ length: 34 }).map((_, i) => (
              <line key={i} x1={90 + i * 10} y1={113} x2={90 + i * 10} y2={127} stroke="var(--ok)" strokeOpacity="0.65" strokeWidth="1" />
            ))}
            <text x={254} y={150} textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
              Time (ms) · Stale steps during inference: {metrics.staleSteps.toFixed(1)} of {chunkHorizon}
            </text>
          </svg>
        </div>

        {/* Right: Sim-to-Real Gap Gauges */}
        <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '0.6rem' }}>
          <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Layers size={13} /> Sim-to-Real Transfer Performance
          </div>

          {[
            { label: 'Simulation Score', val: metrics.simReward, color: 'var(--accent)' },
            { label: 'Real-World Success', val: metrics.realSuccess, color: metrics.realSuccess > 70 ? 'var(--ok)' : metrics.realSuccess > 45 ? 'var(--warn)' : 'var(--danger)' },
            { label: 'Sim→Real Gap', val: metrics.gap, color: metrics.gap < 18 ? 'var(--teal)' : 'var(--danger)' },
          ].map((bar) => (
            <div key={bar.label} style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span>{bar.label}</span>
                <strong style={{ fontFamily: 'var(--font-mono)' }}>{bar.val.toFixed(1)}%</strong>
              </div>
              <div style={{ height: 10, borderRadius: 6, background: 'var(--bg-muted)', overflow: 'hidden' }}>
                <div
                  style={{
                    height: '100%',
                    width: `${Math.max(2, Math.min(100, bar.val))}%`,
                    background: bar.color,
                    borderRadius: 6,
                    transition: reducedMotion ? 'none' : 'width 180ms ease',
                  }}
                />
              </div>
            </div>
          ))}

          <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
            Too little DR fails on unseen real friction; too much DR collapses precision into a timid policy.
          </div>
        </div>
      </div>

      <div className="panel-box">
        <div className="lab-grid-4">
          <label style={{ fontSize: '0.79rem', display: 'flex', flexDirection: 'column', gap: 2 }}>
            <span>DR spread ±Δ(μ, m): <strong>±{Math.round(drSpread * 100)}%</strong></span>
            <input type="range" min={0} max={0.8} step={0.05} value={drSpread} onChange={(e) => setDrSpread(Number(e.target.value))} />
          </label>
          <label style={{ fontSize: '0.79rem', display: 'flex', flexDirection: 'column', gap: 2 }}>
            <span>VLA rate: <strong>{vlaHz} Hz ({metrics.inferenceMs.toFixed(0)} ms)</strong></span>
            <input type="range" min={2} max={30} step={1} value={vlaHz} onChange={(e) => setVlaHz(Number(e.target.value))} />
          </label>
          <label style={{ fontSize: '0.79rem', display: 'flex', flexDirection: 'column', gap: 2 }}>
            <span>Chunk horizon H: <strong>{chunkHorizon} steps</strong></span>
            <input type="range" min={4} max={40} step={2} value={chunkHorizon} onChange={(e) => setChunkHorizon(Number(e.target.value))} />
          </label>
          <label style={{ fontSize: '0.79rem', display: 'flex', flexDirection: 'column', gap: 2 }}>
            <span>Ensemble blend: <strong>{ensembleAlpha.toFixed(2)}</strong></span>
            <input type="range" min={0} max={1} step={0.05} value={ensembleAlpha} onChange={(e) => setEnsembleAlpha(Number(e.target.value))} />
          </label>
        </div>
      </div>

      <div className={`lab-banner ${metrics.deadlineOk && metrics.realSuccess > 68 ? 'lab-banner--ok' : metrics.deadlineOk ? 'lab-banner--warn' : 'lab-banner--danger'}`}>
        <div style={{ fontSize: '0.8rem' }}>
          <strong>
            {!metrics.deadlineOk
              ? 'Chunk Starvation — VLA Inference Exceeds Chunk Horizon'
              : metrics.realSuccess > 68
                ? 'Balanced Dual-Rate Stack & Transfer Envelope'
                : 'Suboptimal Transfer — Tune DR Spread or Action Horizon'}
          </strong>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem', fontSize: '0.78rem', fontFamily: 'var(--font-mono)' }}>
          <span>jitter={metrics.jitterMs.toFixed(1)}ms</span>
          <span>gap={metrics.gap.toFixed(1)}%</span>
          <span>chunk={metrics.chunkMs}ms</span>
        </div>
      </div>
    </CustomLab>
  );
}
