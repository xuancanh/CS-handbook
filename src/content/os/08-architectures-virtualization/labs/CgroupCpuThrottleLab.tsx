import { useState } from 'react';
import { CustomLab, MathFormula } from '@/primitives';

type ControlMode = 'cpu_max' | 'cpu_weight';

export function CgroupCpuThrottleLab() {
  const [mode, setMode] = useState<ControlMode>('cpu_max');
  const [cpuCores, setCpuCores] = useState(2); // Effective CPU limit/request in cores (e.g., 2.0 = 200ms / 100ms or cpu.weight = 200)
  const [periodMs, setPeriodMs] = useState(100); // cgroup v2 cpu.max period (Linux default: 100ms)
  const [threads, setThreads] = useState(16); // Active worker threads in container (e.g., Go/JVM/Node on 64-core host)
  const [burstEnabled, setBurstEnabled] = useState(false); // Linux 5.14+ cpu.max.burst (+100% saved burst credit from prior idle period)
  const [hostSaturated, setHostSaturated] = useState(false); // Host contention toggle: idle 64-core host vs. noisy neighbor saturating host

  const quotaMs = cpuCores * periodMs;
  const quotaUs = Math.round(quotaMs * 1000);
  const periodUs = Math.round(periodMs * 1000);
  const burstUs = burstEnabled ? quotaUs : 0;
  const weightVal = Math.round(cpuCores * 100);
  // Under host contention, assume sibling noisy neighbor has equal baseline weight (200) on a constrained host slice:
  // Container gets w / (w + 200) of the contended pool, smoothly multiplexed (no binary period freeze!).
  const neighborWeight = 200;
  const weightSharePct = Math.round((weightVal / (weightVal + neighborWeight)) * 100);

  // Under cpu.max (hard non-work-conserving cap):
  // Period 1 gets quotaMs + (burstEnabled ? quotaMs : 0) saved credit from prior idle period.
  // Period 2 (under sustained load) has exhausted the burst bucket and reverts to quotaMs.
  const p1BudgetMs = mode === 'cpu_max' ? quotaMs + (burstEnabled ? quotaMs : 0) : periodMs * threads;
  const p2BudgetMs = mode === 'cpu_max' ? quotaMs : periodMs * threads;

  const p1BurnMs = mode === 'cpu_max' ? Math.min(periodMs, p1BudgetMs / threads) : periodMs;
  const p1FreezeMs = mode === 'cpu_max' ? Math.max(0, periodMs - p1BurnMs) : 0;
  const p2BurnMs = mode === 'cpu_max' ? Math.min(periodMs, p2BudgetMs / threads) : periodMs;
  const p2FreezeMs = mode === 'cpu_max' ? Math.max(0, periodMs - p2BurnMs) : 0;

  const isP1Throttled = mode === 'cpu_max' && p1FreezeMs > 0.05;
  const isP2Throttled = mode === 'cpu_max' && p2FreezeMs > 0.05;
  const isAnyThrottled = isP1Throttled || isP2Throttled;

  // Under cpu.weight:
  // - Host idle: all threads finish the burst in Q / N ms and remain immediately runnable (0 ms stall).
  // - Host saturated: EEVDF/CFS smoothly gives the container its proportional share (~weightSharePct%) with ~1-4 ms scheduling slices (no 87.5 ms binary freeze).
  const weightBurstFinishMs = hostSaturated
    ? Math.min(periodMs, (quotaMs / threads) / Math.max(0.15, weightVal / (weightVal + neighborWeight)))
    : Math.min(periodMs, quotaMs / threads);

  // SVG timeline geometry across 2 consecutive periods
  const w = 560;
  const maxVisualLanes = Math.min(threads, 8);
  const laneH = 14;
  const laneGap = 4;
  const padL = 62;
  const padR = 16;
  const padT = 26;
  const padB = 34;
  const lanesH = maxVisualLanes * (laneH + laneGap);
  const h = padT + lanesH + padB + 10;
  const plotW = w - padL - padR;
  const totalWindowMs = periodMs * 2;

  const xOf = (ms: number) => padL + (ms / totalWindowMs) * plotW;

  const applyPreset = (preset: 'cliff' | 'short_period' | 'matched' | 'burst' | 'weight') => {
    if (preset === 'cliff') {
      setMode('cpu_max');
      setCpuCores(2);
      setPeriodMs(100);
      setThreads(16);
      setBurstEnabled(false);
      setHostSaturated(false);
    } else if (preset === 'short_period') {
      setMode('cpu_max');
      setCpuCores(2);
      setPeriodMs(10);
      setThreads(16);
      setBurstEnabled(false);
      setHostSaturated(false);
    } else if (preset === 'matched') {
      setMode('cpu_max');
      setCpuCores(2);
      setPeriodMs(100);
      setThreads(2);
      setBurstEnabled(false);
      setHostSaturated(false);
    } else if (preset === 'burst') {
      setMode('cpu_max');
      setCpuCores(2);
      setPeriodMs(100);
      setThreads(4);
      setBurstEnabled(true);
      setHostSaturated(false);
    } else {
      setMode('cpu_weight');
      setCpuCores(2);
      setPeriodMs(100);
      setThreads(16);
      setBurstEnabled(false);
      setHostSaturated(false);
    }
  };

  return (
    <CustomLab
      title="cgroup v2 cpu.max Multi-Thread Burst Throttling Simulator"
      badge="Interactive Kernel Lab"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`step-btn ${mode === 'cpu_max' ? 'active' : ''}`}
            onClick={() => setMode('cpu_max')}
          >
            cpu.max (Hard Cap)
          </button>
          <button
            type="button"
            className={`step-btn ${mode === 'cpu_weight' ? 'active' : ''}`}
            onClick={() => setMode('cpu_weight')}
          >
            cpu.weight (Work-Conserving)
          </button>
        </div>
      }
    >
      {/* Presets + Production Toggles */}
      <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <span style={{ fontSize: '0.73rem', color: 'var(--text-muted)', fontWeight: 600 }}>
            Scenarios:
          </span>
          <button type="button" className="step-btn" onClick={() => applyPreset('cliff')}>
            2c / 16T (100ms cliff)
          </button>
          <button type="button" className="step-btn" onClick={() => applyPreset('short_period')}>
            2c / 16T (10ms period)
          </button>
          <button type="button" className="step-btn" onClick={() => applyPreset('matched')}>
            2c / 2T (matched)
          </button>
          <button type="button" className="step-btn" onClick={() => applyPreset('burst')}>
            cpu.max.burst (4T)
          </button>
          <button type="button" className="step-btn" onClick={() => applyPreset('weight')}>
            cpu.weight
          </button>
        </div>

        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', alignItems: 'center' }}>
          {mode === 'cpu_max' && (
            <button
              type="button"
              className={`step-btn ${burstEnabled ? 'active' : ''}`}
              onClick={() => setBurstEnabled((b) => !b)}
              title="Linux 5.14+ cpu.max.burst saves unused quota from prior idle periods to absorb short spikes"
            >
              cpu.max.burst: {burstEnabled ? 'ON (+100% P1)' : 'OFF'}
            </button>
          )}
          <button
            type="button"
            className={`step-btn ${hostSaturated ? 'active' : ''}`}
            onClick={() => setHostSaturated((s) => !s)}
            title="Toggle between an uncongested host with idle cores vs. a noisy neighbor saturating the host"
          >
            Host: {hostSaturated ? 'Contended (Noisy Neighbor)' : 'Idle Cores Free'}
          </button>
        </div>
      </div>

      {/* Controls */}
      <div className="lab-grid-3">
        <label className="slider-control">
          {mode === 'cpu_max' ? (
            <span>
              Quota (<code>cpu.max</code>):{' '}
              <strong className="mono">
                {quotaMs.toFixed(0)} ms / {periodMs} ms
              </strong>{' '}
              ({cpuCores.toFixed(1)} cores)
            </span>
          ) : (
            <span>
              Share (<code>cpu.weight</code>):{' '}
              <strong className="mono">{weightVal}</strong>{' '}
              (≈ {cpuCores.toFixed(1)} K8s <code>requests.cpu</code>)
            </span>
          )}
          <input
            type="range"
            min={0.5}
            max={8}
            step={0.5}
            value={cpuCores}
            onChange={(e) => setCpuCores(Number(e.target.value))}
          />
        </label>

        <label className="slider-control" style={{ opacity: mode === 'cpu_weight' ? 0.55 : 1 }}>
          <span>
            {mode === 'cpu_weight' ? (
              <>
                CFS Period: <strong className="mono">N/A</strong> (no hard cap)
              </>
            ) : (
              <>
                CFS Period: <strong className="mono">{periodMs} ms</strong>{' '}
                {periodMs === 100 ? '(Linux default)' : periodMs === 10 ? '(low-latency)' : ''}
              </>
            )}
          </span>
          <input
            type="range"
            min={10}
            max={100}
            step={10}
            value={periodMs}
            disabled={mode === 'cpu_weight'}
            onChange={(e) => setPeriodMs(Number(e.target.value))}
          />
        </label>

        <label className="slider-control">
          <span>
            Active Worker Threads: <strong className="mono">{threads}</strong> (64-core host)
          </span>
          <input
            type="range"
            min={1}
            max={32}
            step={1}
            value={threads}
            onChange={(e) => setThreads(Number(e.target.value))}
          />
        </label>
      </div>

      {/* Timeline + Telemetry */}
      <div className="lab-grid-2" style={{ alignItems: 'start' }}>
        <div className="panel-box" style={{ padding: '0.65rem 0.75rem' }}>
          <div
            className="panel-box-title"
            style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.25rem' }}
          >
            <span>2-Period Wall-Clock Execution Timeline</span>
            <span className="mono" style={{ fontSize: '0.69rem', color: 'var(--text-muted)' }}>
              {mode === 'cpu_max'
                ? `cpu.max = ${quotaUs} ${periodUs}${burstEnabled ? ` | burst = ${burstUs}` : ''}`
                : `cpu.max = max | cpu.weight = ${weightVal}`}
            </span>
          </div>

          <svg
            viewBox={`0 0 ${w} ${h}`}
            style={{ width: '100%', height: 'auto', display: 'block' }}
            role="img"
            aria-label="cgroup v2 CPU burst and throttling timeline across two periods"
          >
            {/* Period background bands */}
            {[0, 1].map((pIdx) => {
              const pStart = pIdx * periodMs;
              const pX = xOf(pStart);
              const pW = xOf(pStart + periodMs) - pX;
              const curBurnMs = pIdx === 0 ? p1BurnMs : p2BurnMs;
              const curFreezeMs = pIdx === 0 ? p1FreezeMs : p2FreezeMs;
              const curThrottled = pIdx === 0 ? isP1Throttled : isP2Throttled;
              const burnW = xOf(pStart + curBurnMs) - pX;
              const freezeX = pX + burnW;
              const freezeW = pW - burnW;

              return (
                <g key={pIdx}>
                  {/* Period label */}
                  <text
                    x={pX + pW / 2}
                    y={14}
                    textAnchor="middle"
                    fontSize="9.8"
                    fontWeight="600"
                    fill="var(--text-muted)"
                    fontFamily="var(--font-mono)"
                  >
                    {mode === 'cpu_weight'
                      ? `Window ${pIdx + 1} (${pStart}–${pStart + periodMs} ms)`
                      : pIdx === 0 && burstEnabled
                        ? `Period 1 (+burst credit: ${p1BudgetMs.toFixed(0)} ms)`
                        : `Period ${pIdx + 1} (${pStart}–${pStart + periodMs} ms)`}
                  </text>

                  {/* Freeze zone shading */}
                  {curThrottled && freezeW > 1 && (
                    <rect
                      x={freezeX}
                      y={padT - 4}
                      width={freezeW}
                      height={lanesH + 6}
                      rx={3}
                      fill="var(--danger-soft)"
                      stroke="var(--danger-border)"
                      strokeDasharray="3 3"
                    />
                  )}

                  {/* Period boundary line */}
                  <line
                    x1={pX}
                    y1={padT - 6}
                    x2={pX}
                    y2={padT + lanesH + 4}
                    stroke="var(--border-strong)"
                    strokeWidth={1.25}
                  />

                  {/* Per-thread bars */}
                  {Array.from({ length: maxVisualLanes }).map((_, tIdx) => {
                    const y = padT + tIdx * (laneH + laneGap);
                    if (mode === 'cpu_weight') {
                      if (hostSaturated) {
                        // Show smooth time-sliced proportional scheduling (no long binary freeze!)
                        const sliceCount = 6;
                        const sliceStep = pW / sliceCount;
                        const activeW = Math.max(2, sliceStep * (weightSharePct / 100) - 1.5);
                        return (
                          <g key={tIdx}>
                            {Array.from({ length: sliceCount }).map((__, sIdx) => (
                              <rect
                                key={sIdx}
                                x={pX + sIdx * sliceStep + 1}
                                y={y}
                                width={activeW}
                                height={laneH}
                                rx={2}
                                fill="var(--warn)"
                                opacity={0.85}
                              />
                            ))}
                          </g>
                        );
                      }
                      const burstW = xOf(pStart + weightBurstFinishMs) - pX;
                      return (
                        <g key={tIdx}>
                          <rect
                            x={pX + 1}
                            y={y}
                            width={Math.max(2, burstW - 1)}
                            height={laneH}
                            rx={2.5}
                            fill="var(--ok)"
                            opacity={0.9}
                          />
                          {pW - burstW > 4 && (
                            <rect
                              x={pX + burstW + 1}
                              y={y}
                              width={Math.max(2, pW - burstW - 2)}
                              height={laneH}
                              rx={2.5}
                              fill="var(--ok-soft)"
                              stroke="var(--ok-border)"
                              strokeWidth={0.8}
                            />
                          )}
                        </g>
                      );
                    }

                    return (
                      <g key={tIdx}>
                        {/* Active burning bar */}
                        <rect
                          x={pX + 1}
                          y={y}
                          width={Math.max(2, burnW - 1)}
                          height={laneH}
                          rx={2.5}
                          fill={curThrottled ? 'var(--accent)' : 'var(--ok)'}
                          opacity={0.92}
                        />
                        {/* Throttled / frozen bar */}
                        {curThrottled && freezeW > 2 && (
                          <rect
                            x={freezeX + 1}
                            y={y + 3}
                            width={Math.max(1, freezeW - 2)}
                            height={laneH - 6}
                            rx={2}
                            fill="var(--danger)"
                            opacity={0.35}
                          />
                        )}
                      </g>
                    );
                  })}

                  {/* Annotation inside freeze zone */}
                  {curThrottled && freezeW > 54 && (
                    <text
                      x={freezeX + freezeW / 2}
                      y={padT + lanesH / 2 + 3}
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="700"
                      fill="var(--danger)"
                      fontFamily="var(--font-mono)"
                    >
                      FROZEN {curFreezeMs.toFixed(1)} ms
                    </text>
                  )}
                  {pIdx === 0 && mode === 'cpu_max' && burstEnabled && !isP1Throttled && (
                    <text
                      x={pX + pW / 2}
                      y={padT + lanesH / 2 + 3}
                      textAnchor="middle"
                      fontSize="9.8"
                      fontWeight="700"
                      fill="var(--bg)"
                      fontFamily="var(--font-mono)"
                    >
                      BURST ABSORBED (0 ms stall)
                    </text>
                  )}
                  {pIdx === 0 && mode === 'cpu_weight' && (
                    <text
                      x={pX + pW / 2}
                      y={padT + lanesH / 2 + 3}
                      textAnchor="middle"
                      fontSize="9.8"
                      fontWeight="700"
                      fill={hostSaturated ? 'var(--text)' : 'var(--ok)'}
                      fontFamily="var(--font-mono)"
                    >
                      {hostSaturated ? `PROPORTIONAL ${weightSharePct}% (NO CLIFF)` : 'RUNNABLE (0 ms stall)'}
                    </text>
                  )}
                </g>
              );
            })}

            {/* End border */}
            <line
              x1={xOf(totalWindowMs)}
              y1={padT - 6}
              x2={xOf(totalWindowMs)}
              y2={padT + lanesH + 4}
              stroke="var(--border-strong)"
              strokeWidth={1.25}
            />

            {/* Thread labels on left */}
            {Array.from({ length: maxVisualLanes }).map((_, tIdx) => {
              const y = padT + tIdx * (laneH + laneGap) + laneH - 3;
              const isLastTruncated = threads > maxVisualLanes && tIdx === maxVisualLanes - 1;
              return (
                <text
                  key={tIdx}
                  x={padL - 8}
                  y={y}
                  textAnchor="end"
                  fontSize="9.5"
                  fill="var(--text-muted)"
                  fontFamily="var(--font-mono)"
                >
                  {isLastTruncated ? `T${tIdx + 1}..T${threads}` : `Thread ${tIdx + 1}`}
                </text>
              );
            })}

            {/* Time axis */}
            <line
              x1={padL}
              y1={padT + lanesH + 8}
              x2={w - padR}
              y2={padT + lanesH + 8}
              stroke="var(--border-strong)"
            />
            {[0, periodMs * 0.5, periodMs, periodMs * 1.5, totalWindowMs].map((t) => (
              <text
                key={t}
                x={xOf(t)}
                y={h - 6}
                textAnchor="middle"
                fontSize="9.5"
                fill="var(--text-muted)"
                fontFamily="var(--font-mono)"
              >
                {t.toFixed(0)}ms
              </text>
            ))}
          </svg>
        </div>

        {/* Right telemetry panel */}
        <div className="panel-box">
          <div className="panel-box-title">
            {mode === 'cpu_max' ? 'Hard Quota Telemetry (cpu.max)' : 'Work-Conserving Share (cpu.weight)'}
          </div>
          <div className="kv-list" style={{ fontSize: '0.81rem' }}>
            <div className="kv-row">
              <span>Parallel CPU burn rate</span>
              <strong className="mono">{threads}× wall clock</strong>
            </div>
            <div className="kv-row">
              <span>{mode === 'cpu_max' ? 'Budget (P1 / P2)' : 'Effective host share'}</span>
              <strong className="mono">
                {mode === 'cpu_max'
                  ? `${p1BudgetMs.toFixed(0)} ms / ${p2BudgetMs.toFixed(0)} ms`
                  : hostSaturated
                    ? `${weightSharePct}% vs noisy neighbor`
                    : 'Unbounded (idle cores free)'}
              </strong>
            </div>
            <div className="kv-row">
              <span>{mode === 'cpu_max' ? 'Burn time (P1 / P2)' : 'Burst completion'}</span>
              <strong className="mono" style={{ color: isAnyThrottled ? 'var(--accent)' : 'var(--ok)' }}>
                {mode === 'cpu_max'
                  ? `${p1BurnMs.toFixed(1)} ms / ${p2BurnMs.toFixed(1)} ms`
                  : `${weightBurstFinishMs.toFixed(1)} ms`}
              </strong>
            </div>
            <div
              className="kv-row"
              style={{ paddingTop: '0.35rem', borderTop: '1px solid var(--border)' }}
            >
              <span>p99 throttle stall (P1 / P2)</span>
              <strong
                className="mono"
                style={{
                  color: isAnyThrottled ? 'var(--danger)' : 'var(--ok)',
                  fontSize: '0.9rem',
                }}
              >
                {mode === 'cpu_max'
                  ? `${p1FreezeMs.toFixed(1)} ms / ${p2FreezeMs.toFixed(1)} ms`
                  : '0.0 ms (no hard cap)'}
              </strong>
            </div>
          </div>

          <div
            className={`lab-banner ${isAnyThrottled ? 'lab-banner--danger' : 'lab-banner--ok'}`}
            style={{ marginTop: '0.5rem', fontSize: '0.77rem' }}
          >
            {mode === 'cpu_weight' ? (
              hostSaturated ? (
                <>
                  <strong>Contended proportional fairness:</strong> Under a saturated noisy neighbor (weight 200),
                  EEVDF/CFS smoothly allocates <strong>{weightSharePct}%</strong> of CPU time via fine-grained slices —
                  zero 87.5 ms hard period freezes.
                </>
              ) : (
                <>
                  <strong>Work-conserving:</strong> <code>cpu.weight = {weightVal}</code> lets bursts borrow idle host
                  cores freely (0 ms stall) and kicks in only when sibling cgroups contend for CPU.
                </>
              )
            ) : burstEnabled && !isP1Throttled && isP2Throttled ? (
              <>
                <strong>Burst credit absorbed Period 1!</strong> Saved <code>cpu.max.burst</code> credit prevented a
                stall in Period 1, while sustained saturation still throttles Period 2 ({p2FreezeMs.toFixed(1)} ms).
              </>
            ) : isAnyThrottled ? (
              <>
                <strong>Latency cliff!</strong> {threads} threads burn {p2BudgetMs.toFixed(0)} ms in{' '}
                <strong>{p2BurnMs.toFixed(1)} ms</strong>, freezing the entire cgroup for{' '}
                <strong>{p2FreezeMs.toFixed(1)} ms</strong>{hostSaturated ? ' (even worse if host is contended!)' : ' — even with idle host cores!'}.
              </>
            ) : (
              <>
                <strong>No burst throttling:</strong> {threads} active thread{threads > 1 ? 's' : ''} stay within the{' '}
                {quotaMs.toFixed(0)} ms quota across each {periodMs} ms period.
              </>
            )}
          </div>

          <div style={{ marginTop: '0.45rem', fontSize: '0.75rem' }}>
            <MathFormula tex="t_{\text{burn}} = \min\!\left(P,\;\frac{Q + B_{\text{burst}}}{N_{\text{threads}}}\right),\quad t_{\text{freeze}} = P - t_{\text{burn}}" />
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
