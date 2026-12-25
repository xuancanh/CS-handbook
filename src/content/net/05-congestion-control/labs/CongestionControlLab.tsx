import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  FastForward,
  Gauge,
  Pause,
  Play,
  RotateCcw,
  Wifi,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type AlgoId = 'reno' | 'cubic' | 'bbr';
type QueueMode = 'shallow' | 'bloated';
type LossMode = '0' | '1';

interface SimSample {
  tick: number; // RTT round index
  cwndKB: number; // Effective inflight / cwnd in KB
  throughputMbps: number; // Achieved goodput in Mbps
  rttMs: number; // Measured RTT = RTprop + queueDelayMs
  queueKB: number; // Standing bytes in bottleneck router queue
  dropEvent: 'none' | 'tail' | 'wireless';
  phase: string;
}

interface SimState {
  tick: number;
  cwndKB: number;
  ssthreshKB: number;
  // CUBIC state
  wMaxKB: number;
  ticksSinceLoss: number;
  // BBR state
  bbrPhase: 'STARTUP' | 'DRAIN' | 'PROBE_BW' | 'PROBE_RTT';
  bbrCycleIdx: number;
  bbrEstBwMbps: number;
  bbrInStartup: boolean;
  bbrTicksSinceProbeRtt: number;
  bbrProbeRttLeft: number;
  // Deterministic PRNG state for repeatable wireless drops
  rng: number;
  samples: SimSample[];
}

// Link Constants: BtlBw = 100 Mbps, RTprop = 20 ms -> BDP = 250 KB
const BTL_BW_MBPS = 100;
const RT_PROP_MS = 20;
const BDP_KB = 250; // (100e6 bits/s * 0.020 s) / 8 = 250,000 B = 250 KB
const ROUNDS_PER_TICK = 12; // 1 visual tick compresses 12 RTT rounds so full cycles remain crisp
const RENO_AI_STEP_KB = ROUNDS_PER_TICK * 1.5; // +1 MSS (1.5 KB) per RTT * 12 RTTs/tick = +18 KB/tick
const MAX_HISTORY = 64;
const INITIAL_PRE_TICKS = 56;

const ALGO_META: Record<
  AlgoId,
  { label: string; shortLabel: string; color: string; tagline: string }
> = {
  reno: {
    label: 'TCP Reno (AIMD)',
    shortLabel: 'TCP Reno',
    color: 'var(--accent)',
    tagline: 'Loss-based sawtooth (+linear / ×0.5 on drop)',
  },
  cubic: {
    label: 'TCP CUBIC (Linux)',
    shortLabel: 'TCP CUBIC',
    color: 'var(--purple)',
    tagline: 'Loss-based cubic curve (W_max plateau, ×0.7 on drop)',
  },
  bbr: {
    label: 'Google BBR (Pacing)',
    shortLabel: 'Google BBR',
    color: 'var(--ok)',
    tagline: 'Model-based pacing at BtlBw × RTprop (1×–1.25× BDP)',
  },
};

const BBR_PROBE_GAINS = [1.25, 0.75, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0];

function nextRand(seed: number): { val: number; nextSeed: number } {
  // Deterministic Park-Miller LCG so toggles yield crisp, reproducible traces
  const nextSeed = (seed * 16807) % 2147483647;
  return { val: (nextSeed - 1) / 2147483646, nextSeed };
}

function getMaxQueueKB(queueMode: QueueMode): number {
  return queueMode === 'shallow' ? 125 : 1250; // 0.5x BDP vs 5x BDP
}

function createInitialState(algo: AlgoId): SimState {
  const startCwnd = 20; // ~13 MSS initial window
  return {
    tick: 0,
    cwndKB: startCwnd,
    ssthreshKB: 1800,
    wMaxKB: 375,
    ticksSinceLoss: 0,
    bbrPhase: 'STARTUP',
    bbrCycleIdx: 0,
    bbrEstBwMbps: 16,
    bbrInStartup: true,
    bbrTicksSinceProbeRtt: 0,
    bbrProbeRttLeft: 0,
    rng: 133742,
    samples: [
      {
        tick: 0,
        cwndKB: startCwnd,
        throughputMbps: (startCwnd / BDP_KB) * BTL_BW_MBPS,
        rttMs: RT_PROP_MS,
        queueKB: 0,
        dropEvent: 'none',
        phase: algo === 'bbr' ? 'STARTUP' : 'SLOW START',
      },
    ],
  };
}

function stepOnce(
  prev: SimState,
  algo: AlgoId,
  queueMode: QueueMode,
  lossMode: LossMode
): SimState {
  const maxQueueKB = getMaxQueueKB(queueMode);
  const pipeLimitKB = BDP_KB + maxQueueKB;
  const tick = prev.tick + 1;
  let cwndKB = prev.cwndKB;
  let ssthreshKB = prev.ssthreshKB;
  let wMaxKB = prev.wMaxKB;
  let ticksSinceLoss = prev.ticksSinceLoss;
  let bbrPhase = prev.bbrPhase;
  let bbrCycleIdx = prev.bbrCycleIdx;
  let bbrEstBwMbps = prev.bbrEstBwMbps;
  let bbrInStartup = prev.bbrInStartup;
  let bbrTicksSinceProbeRtt = prev.bbrTicksSinceProbeRtt;
  let bbrProbeRttLeft = prev.bbrProbeRttLeft;
  let rng = prev.rng;
  let dropEvent: 'none' | 'tail' | 'wireless' = 'none';
  let phase = 'CONG AVOID';

  // Per-tick wireless drop check at p = 1% random packet loss (1.5 KB MSS).
  // Each visual tick represents 12 RTTs of link evolution so sawtooth cycles remain crisp.
  const pktsSentInTick = Math.max(1, (cwndKB / 1.5) * ROUNDS_PER_TICK);
  let wirelessDropped = false;
  if (lossMode === '1') {
    const r = nextRand(rng);
    rng = r.nextSeed;
    const probLossThisTick = 1 - Math.pow(0.99, pktsSentInTick);
    if (r.val < probLossThisTick) {
      wirelessDropped = true;
    }
  }

  if (algo === 'reno') {
    // True constant additive increase (+1 MSS/RTT = +18 KB/tick) regardless of router buffer size
    if (wirelessDropped) {
      // Loss-based TCP mistakes random wireless corruption for severe congestion
      dropEvent = 'wireless';
      ssthreshKB = Math.max(12, cwndKB * 0.5);
      cwndKB = ssthreshKB;
      phase = 'FAST RECOV';
    } else if (cwndKB > pipeLimitKB) {
      dropEvent = 'tail';
      ssthreshKB = Math.max(24, pipeLimitKB * 0.5);
      cwndKB = ssthreshKB;
      phase = 'FAST RECOV';
    } else if (cwndKB < ssthreshKB) {
      cwndKB = Math.min(pipeLimitKB + 40, cwndKB * 1.9);
      phase = 'SLOW START';
    } else {
      cwndKB = cwndKB + RENO_AI_STEP_KB;
      phase = 'CONG AVOID';
    }

    // Immediate overflow check after growth
    if (dropEvent === 'none' && cwndKB > pipeLimitKB) {
      dropEvent = 'tail';
      ssthreshKB = Math.max(24, pipeLimitKB * 0.5);
      cwndKB = ssthreshKB;
      phase = 'FAST RECOV';
    }
  } else if (algo === 'cubic') {
    // TCP CUBIC: W(t) = C*(t - K)^3 + W_max, beta_cubic = 0.7 (no artificial floor so plateau at t ≈ K is flat)
    if (wirelessDropped) {
      dropEvent = 'wireless';
      wMaxKB = Math.max(28, cwndKB);
      cwndKB = Math.max(16, cwndKB * 0.7);
      ssthreshKB = cwndKB;
      ticksSinceLoss = 0;
      phase = 'FAST RECOV';
    } else if (cwndKB < ssthreshKB && ticksSinceLoss === 0 && prev.tick < 8) {
      cwndKB = Math.min(pipeLimitKB + 60, cwndKB * 1.95);
      phase = 'SLOW START';
      if (cwndKB > pipeLimitKB) {
        dropEvent = 'tail';
        // Apply fast-convergence anchor (0.95 * pipeLimit) so concave -> flat plateau -> convex probe all appear clearly
        wMaxKB = pipeLimitKB * 0.95;
        cwndKB = pipeLimitKB * 0.7;
        ssthreshKB = cwndKB;
        ticksSinceLoss = 0;
        phase = 'FAST RECOV';
      }
    } else {
      ticksSinceLoss += 1;
      const cCoeff = lossMode === '1' ? 0.27 : queueMode === 'bloated' ? 1.1 : 0.27;
      const dropDelta = Math.max(1, wMaxKB - ssthreshKB);
      const kTicks = Math.cbrt(dropDelta / cCoeff);
      const tDiff = ticksSinceLoss - kTicks;
      const cubicTarget = cCoeff * tDiff * tDiff * tDiff + wMaxKB;
      cwndKB = Math.max(16, cubicTarget);
      phase =
        Math.abs(tDiff) <= 1.35
          ? 'PLATEAU'
          : tDiff < 0
          ? 'CONCAVE'
          : 'CONVEX PROBE';

      if (cwndKB > pipeLimitKB) {
        dropEvent = 'tail';
        wMaxKB = pipeLimitKB * 0.95;
        cwndKB = pipeLimitKB * 0.7;
        ssthreshKB = cwndKB;
        ticksSinceLoss = 0;
        phase = 'FAST RECOV';
      }
    }
  } else {
    // Google BBR (v1 pacing model): Model-Based Pacing around BtlBw x RTprop = 250 KB
    // BBRv1 ignores 1% non-congestive random wireless loss and does not halve cwnd on shallow-buffer overflow drops
    if (wirelessDropped) {
      dropEvent = 'wireless';
    }

    if (bbrPhase === 'STARTUP') {
      bbrEstBwMbps = Math.min(BTL_BW_MBPS, bbrEstBwMbps * 2.15);
      cwndKB = Math.min(BDP_KB * 2.1, cwndKB * 2.25);
      phase = 'STARTUP (2.89×)';
      if (bbrEstBwMbps >= BTL_BW_MBPS && cwndKB >= BDP_KB * 1.85) {
        bbrPhase = 'DRAIN';
        bbrInStartup = false;
      }
    } else if (bbrPhase === 'DRAIN') {
      cwndKB = BDP_KB * 1.02;
      bbrEstBwMbps = BTL_BW_MBPS;
      phase = 'DRAIN (0.35×)';
      bbrPhase = 'PROBE_BW';
      bbrCycleIdx = 0;
    } else if (bbrPhase === 'PROBE_RTT') {
      // Brief 2-tick drain to re-measure true RTprop = 20 ms
      cwndKB = 38;
      phase = 'PROBE_RTT';
      bbrProbeRttLeft -= 1;
      if (bbrProbeRttLeft <= 0) {
        bbrPhase = 'PROBE_BW';
        bbrTicksSinceProbeRtt = 0;
        bbrCycleIdx = 2; // Resume cruising at 1.0x
      }
    } else {
      // PROBE_BW 8-cycle pacing_gain
      bbrTicksSinceProbeRtt += 1;
      if (bbrTicksSinceProbeRtt >= 26) {
        bbrPhase = 'PROBE_RTT';
        bbrProbeRttLeft = 2;
        cwndKB = 38;
        phase = 'PROBE_RTT';
      } else {
        const gain = BBR_PROBE_GAINS[bbrCycleIdx % BBR_PROBE_GAINS.length];
        bbrCycleIdx = (bbrCycleIdx + 1) % BBR_PROBE_GAINS.length;
        bbrEstBwMbps = BTL_BW_MBPS;
        // Inflight tracks gain * BDP, clamped neatly so standing queue stays near zero
        const targetInflight = gain === 1.25 ? BDP_KB * 1.22 : gain === 0.75 ? BDP_KB * 0.96 : BDP_KB * 1.04;
        cwndKB = targetInflight;
        phase =
          gain > 1
            ? 'PROBE_BW (1.25×)'
            : gain < 1
            ? 'PROBE_BW (0.75×)'
            : 'PROBE_BW (1.0×)';
      }
    }

    // Explicitly flag tail drops whenever BBR's inflight exceeds a shallow buffer (e.g. Startup overshoot on 0.5x BDP)
    if (cwndKB > pipeLimitKB) {
      dropEvent = 'tail';
    }
  }

  const effectiveInflightKB = Math.min(cwndKB, pipeLimitKB);
  const queueKB = Math.max(0, Math.min(maxQueueKB, effectiveInflightKB - BDP_KB));
  const queueDelayMs = (queueKB / BDP_KB) * RT_PROP_MS;
  const rttMs = RT_PROP_MS + queueDelayMs;

  // Throughput: saturates at 100 Mbps once inflight >= BDP, minus 1% retransmit overhead under wireless loss
  const rawThroughput = Math.min(BTL_BW_MBPS, (effectiveInflightKB / BDP_KB) * BTL_BW_MBPS);
  const lossPenalty = lossMode === '1' ? 0.985 : 1.0;
  const throughputMbps = Math.max(2, rawThroughput * lossPenalty);

  const sample: SimSample = {
    tick,
    cwndKB: Math.round(cwndKB),
    throughputMbps: Number(throughputMbps.toFixed(1)),
    rttMs: Number(rttMs.toFixed(1)),
    queueKB: Math.round(queueKB),
    dropEvent,
    phase,
  };

  const nextSamples = [...prev.samples, sample].slice(-MAX_HISTORY);

  return {
    tick,
    cwndKB,
    ssthreshKB,
    wMaxKB,
    ticksSinceLoss,
    bbrPhase,
    bbrCycleIdx,
    bbrEstBwMbps,
    bbrInStartup,
    bbrTicksSinceProbeRtt,
    bbrProbeRttLeft,
    rng,
    samples: nextSamples,
  };
}

function runSimulation(
  algo: AlgoId,
  queueMode: QueueMode,
  lossMode: LossMode,
  steps: number
): SimState {
  let state = createInitialState(algo);
  for (let i = 0; i < steps; i++) {
    state = stepOnce(state, algo, queueMode, lossMode);
  }
  return state;
}

export function CongestionControlLab() {
  const { reducedMotion } = useSlidePlayback();
  const [algo, setAlgo] = useState<AlgoId>('reno');
  const [queueMode, setQueueMode] = useState<QueueMode>('bloated');
  const [lossMode, setLossMode] = useState<LossMode>('0');
  const [isPlaying, setIsPlaying] = useState(false);
  const [sim, setSim] = useState<SimState>(() =>
    runSimulation('reno', 'bloated', '0', INITIAL_PRE_TICKS)
  );

  const queueBarRef = useRef<HTMLDivElement>(null);
  const pulseDotRef = useRef<SVGCircleElement>(null);

  // Re-simulate cleanly whenever configuration changes so the contrast is instant
  const applyConfig = (nextAlgo: AlgoId, nextQueue: QueueMode, nextLoss: LossMode) => {
    setAlgo(nextAlgo);
    setQueueMode(nextQueue);
    setLossMode(nextLoss);
    setIsPlaying(false);
    setSim(runSimulation(nextAlgo, nextQueue, nextLoss, INITIAL_PRE_TICKS));
  };

  const handleReset = () => {
    setIsPlaying(false);
    setSim(createInitialState(algo));
  };

  const handleStep5 = () => {
    setSim((prev) => {
      let next = prev;
      for (let i = 0; i < 5; i++) {
        next = stepOnce(next, algo, queueMode, lossMode);
      }
      return next;
    });
  };

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setSim((prev) => stepOnce(prev, algo, queueMode, lossMode));
    }, 260);
    return () => window.clearInterval(timer);
  }, [isPlaying, algo, queueMode, lossMode]);

  const maxQueueKB = getMaxQueueKB(queueMode);
  const pipeLimitKB = BDP_KB + maxQueueKB;
  const latest = sim.samples[sim.samples.length - 1];
  const queueFillPct = Math.min(100, (latest.queueKB / maxQueueKB) * 100);

  // Animate router queue bar & live cursor dot with GSAP
  useGSAP(
    () => {
      if (queueBarRef.current) {
        gsap.to(queueBarRef.current, {
          width: `${queueFillPct}%`,
          duration: reducedMotion ? 0 : 0.22,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }
      if (pulseDotRef.current && !reducedMotion) {
        gsap.fromTo(
          pulseDotRef.current,
          { attr: { r: 6.2 }, opacity: 0.95 },
          { attr: { r: 3.8 }, opacity: 1, duration: 0.28, ease: 'power2.out' }
        );
      }
    },
    { dependencies: [latest.tick, queueFillPct, reducedMotion] }
  );

  // Compute summary stats over the steady-state window (last 24 samples)
  const stats = useMemo(() => {
    const windowSamples =
      sim.samples.length > 10 ? sim.samples.slice(-24) : sim.samples;
    const avgBw =
      windowSamples.reduce((acc, s) => acc + s.throughputMbps, 0) /
      windowSamples.length;
    const avgRtt =
      windowSamples.reduce((acc, s) => acc + s.rttMs, 0) / windowSamples.length;
    const peakRtt = Math.max(...windowSamples.map((s) => s.rttMs));
    const tailDrops = sim.samples.filter((s) => s.dropEvent === 'tail').length;
    const wirelessDrops = sim.samples.filter(
      (s) => s.dropEvent === 'wireless'
    ).length;
    return { avgBw, avgRtt, peakRtt, tailDrops, wirelessDrops };
  }, [sim.samples]);

  // SVG chart layout coordinates (reserve right margin for Goodput Mbps Y-axis)
  const W = 760;
  const padL = 54;
  const padR = 54;
  const plotW = W - padL - padR;

  // Top panel: cwnd (KB) & Throughput (Mbps)
  const topY0 = 16;
  const topH = 104;
  const maxCwndScale = queueMode === 'bloated' ? 1600 : 450;

  // Bottom panel: Measured RTT (ms)
  const botY0 = 148;
  const botH = 92;
  const maxRttScale = 130;

  const samples = sim.samples;
  const xForIdx = (idx: number) => {
    const denom = Math.max(MAX_HISTORY - 1, samples.length - 1, 1);
    return padL + (idx / denom) * plotW;
  };

  const yForCwnd = (kb: number) =>
    topY0 + topH - (Math.min(kb, maxCwndScale) / maxCwndScale) * topH;

  const yForBw = (mbps: number) =>
    topY0 + topH - (Math.min(mbps, 110) / 110) * topH;

  const yForRtt = (ms: number) =>
    botY0 + botH - (Math.min(ms, maxRttScale) / maxRttScale) * botH;

  const cwndPolyline = samples
    .map((s, i) => `${xForIdx(i).toFixed(1)},${yForCwnd(s.cwndKB).toFixed(1)}`)
    .join(' ');

  const bwPolyline = samples
    .map(
      (s, i) =>
        `${xForIdx(i).toFixed(1)},${yForBw(s.throughputMbps).toFixed(1)}`
    )
    .join(' ');

  const rttPolyline = samples
    .map((s, i) => `${xForIdx(i).toFixed(1)},${yForRtt(s.rttMs).toFixed(1)}`)
    .join(' ');

  const rttAreaPath =
    samples.length > 1
      ? `M ${xForIdx(0).toFixed(1)},${(botY0 + botH).toFixed(1)} ` +
        samples
          .map(
            (s, i) =>
              `L ${xForIdx(i).toFixed(1)},${yForRtt(s.rttMs).toFixed(1)}`
          )
          .join(' ') +
        ` L ${xForIdx(samples.length - 1).toFixed(1)},${(botY0 + botH).toFixed(1)} Z`
      : '';

  const algoMeta = ALGO_META[algo];

  // Diagnostic banner message
  const banner = useMemo(() => {
    if (lossMode === '1' && algo !== 'bbr') {
      return {
        tone: 'lab-banner--danger',
        icon: <AlertTriangle size={15} style={{ color: 'var(--danger)', flexShrink: 0 }} />,
        text: `${algoMeta.shortLabel} mistakes 1% random wireless packet loss for bottleneck congestion — repeatedly slashing cwnd and collapsing throughput to ~${stats.avgBw.toFixed(0)} Mbps even though the pipe is mostly empty!`,
      };
    }
    if (queueMode === 'bloated' && algo !== 'bbr') {
      return {
        tone: 'lab-banner--danger',
        icon: <AlertTriangle size={15} style={{ color: 'var(--danger)', flexShrink: 0 }} />,
        text: `Bufferbloat! Loss-based ${algoMeta.shortLabel} must fill the entire 5× BDP router queue (1,250 KB) to trigger a tail drop — spiking RTT from 20 ms to ${stats.peakRtt.toFixed(0)} ms and keeping a huge standing queue.`,
      };
    }
    if (algo === 'bbr') {
      if (lossMode === '1') {
        return {
          tone: 'lab-banner--ok',
          icon: <CheckCircle2 size={15} style={{ color: 'var(--ok)', flexShrink: 0 }} />,
          text: `BBR ignores 1% non-congestive wireless loss and paces at estimated BtlBw (100 Mbps) × RTprop (20 ms) — sustaining ~${stats.avgBw.toFixed(0)} Mbps at flat ~${stats.avgRtt.toFixed(0)} ms RTT!`,
        };
      }
      if (queueMode === 'shallow') {
        return {
          tone: 'lab-banner--ok',
          icon: <CheckCircle2 size={15} style={{ color: 'var(--ok)', flexShrink: 0 }} />,
          text: `Shallow 0.5× BDP buffer (125 KB): Watch BBRv1’s Startup overshoot (2.89×) briefly overflow the 375 KB ceiling (${stats.tailDrops} tail drop${stats.tailDrops === 1 ? '' : 's'} — why BBRv2/v3 added inflight_hi!), before Drain & ProbeBW lock smoothly at ~${stats.avgBw.toFixed(0)} Mbps and ~${stats.avgRtt.toFixed(0)} ms RTT.`,
        };
      }
      return {
        tone: 'lab-banner--ok',
        icon: <CheckCircle2 size={15} style={{ color: 'var(--ok)', flexShrink: 0 }} />,
        text: `Kleinrock’s Optimal Operating Point: BBR keeps inflight near 1× BDP (250 KB), achieving ~${stats.avgBw.toFixed(0)} Mbps at ~${stats.avgRtt.toFixed(0)} ms RTT with zero bufferbloat even on a 5× BDP router queue.`,
      };
    }
    return {
      tone: 'lab-banner--warn',
      icon: <Gauge size={15} style={{ color: 'var(--warn)', flexShrink: 0 }} />,
      text: `${algoMeta.shortLabel} on a shallow 0.5× BDP buffer keeps RTT bounded (≤ 30 ms), but ${
        algo === 'reno'
          ? 'Reno’s 50% multiplicative cut under-fills the pipe below 250 KB after every drop (avg ~' + stats.avgBw.toFixed(0) + ' Mbps).'
          : 'CUBIC’s 0.7× drop keeps inflight above 250 KB BDP for higher link utilization (~' + stats.avgBw.toFixed(0) + ' Mbps).'
      }`,
    };
  }, [algo, algoMeta.shortLabel, lossMode, queueMode, stats.avgBw, stats.avgRtt, stats.peakRtt, stats.tailDrops]);

  const queueToneColor =
    latest.rttMs >= 60
      ? 'var(--danger)'
      : latest.rttMs >= 32
      ? 'var(--warn)'
      : 'var(--ok)';

  const lastX = xForIdx(samples.length - 1);
  const lastYCwnd = yForCwnd(latest.cwndKB);
  const lastYRtt = yForRtt(latest.rttMs);

  return (
    <CustomLab
      title="Bottleneck Link Congestion Simulator — BtlBw = 100 Mbps · RTprop = 20 ms · BDP = 250 KB"
      badge={algoMeta.shortLabel}
      actions={
        <>
          <button
            type="button"
            className="step-btn"
            onClick={handleStep5}
            title={`Advance simulation by 5 ticks (~${5 * ROUNDS_PER_TICK} RTTs)`}
          >
            <FastForward size={13} /> Step 5 Ticks
          </button>
          <button
            type="button"
            className={`step-btn ${isPlaying ? 'danger-active' : 'primary'}`}
            onClick={() => setIsPlaying((p) => !p)}
          >
            {isPlaying ? <Pause size={13} /> : <Play size={13} />}
            {isPlaying ? 'Pause' : 'Play'}
          </button>
          <button type="button" className="step-btn" onClick={handleReset}>
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      {/* Top Control Strip */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '0.65rem',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0.45rem 0.7rem',
          borderRadius: 'var(--radius-sm)',
          background: 'var(--bg-subtle)',
          border: '1px solid var(--border)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
          <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 700 }}>
            CC ALGO:
          </span>
          {(['reno', 'cubic', 'bbr'] as AlgoId[]).map((id) => (
            <button
              key={id}
              type="button"
              className={`step-pill ${algo === id ? 'active' : ''}`}
              onClick={() => applyConfig(id, queueMode, lossMode)}
            >
              {ALGO_META[id].shortLabel}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
          <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 700 }}>
            ROUTER QUEUE:
          </span>
          <button
            type="button"
            className={`step-pill ${queueMode === 'shallow' ? 'active' : ''}`}
            onClick={() => applyConfig(algo, 'shallow', lossMode)}
          >
            Shallow 0.5× BDP
          </button>
          <button
            type="button"
            className={`step-pill ${queueMode === 'bloated' ? 'active' : ''}`}
            onClick={() => applyConfig(algo, 'bloated', lossMode)}
            style={
              queueMode === 'bloated'
                ? {
                    background: 'var(--danger-soft)',
                    borderColor: 'var(--danger-border)',
                    color: 'var(--danger)',
                  }
                : undefined
            }
          >
            Bloated 5× BDP
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
          <Wifi size={13} style={{ color: 'var(--text-muted)' }} />
          <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 700 }}>
            RANDOM LOSS:
          </span>
          <button
            type="button"
            className={`step-pill ${lossMode === '0' ? 'active' : ''}`}
            onClick={() => applyConfig(algo, queueMode, '0')}
          >
            0%
          </button>
          <button
            type="button"
            className={`step-pill ${lossMode === '1' ? 'active' : ''}`}
            onClick={() => applyConfig(algo, queueMode, '1')}
            style={
              lossMode === '1'
                ? {
                    background: 'var(--warn-soft)',
                    borderColor: 'var(--warn-border)',
                    color: 'var(--warn)',
                  }
                : undefined
            }
          >
            1% Wireless
          </button>
        </div>
      </div>

      {/* Live Metrics + Bottleneck Queue Fill Bar */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, minmax(0, 1fr)) minmax(180px, 1.4fr)',
          gap: '0.5rem',
          alignItems: 'center',
        }}
      >
        <div className="panel-box" style={{ padding: '0.42rem 0.65rem' }}>
          <div style={{ fontSize: '0.67rem', color: 'var(--text-muted)', fontWeight: 650 }}>
            AVG GOODPUT
          </div>
          <div
            className="mono"
            style={{
              fontSize: '0.98rem',
              fontWeight: 750,
              color: stats.avgBw >= 85 ? 'var(--ok)' : stats.avgBw >= 50 ? 'var(--warn)' : 'var(--danger)',
            }}
          >
            {stats.avgBw.toFixed(1)} Mbps
          </div>
        </div>

        <div className="panel-box" style={{ padding: '0.42rem 0.65rem' }}>
          <div style={{ fontSize: '0.67rem', color: 'var(--text-muted)', fontWeight: 650 }}>
            RTT (NOW / PEAK)
          </div>
          <div className="mono" style={{ fontSize: '0.98rem', fontWeight: 750, color: queueToneColor }}>
            {latest.rttMs.toFixed(0)} / {stats.peakRtt.toFixed(0)} ms
          </div>
        </div>

        <div className="panel-box" style={{ padding: '0.42rem 0.65rem' }}>
          <div style={{ fontSize: '0.67rem', color: 'var(--text-muted)', fontWeight: 650 }}>
            CWND / INFLIGHT
          </div>
          <div className="mono" style={{ fontSize: '0.98rem', fontWeight: 750, color: algoMeta.color }}>
            {latest.cwndKB} KB
          </div>
        </div>

        <div className="panel-box" style={{ padding: '0.42rem 0.65rem' }}>
          <div style={{ fontSize: '0.67rem', color: 'var(--text-muted)', fontWeight: 650 }}>
            STATE · DROPS
          </div>
          <div className="mono" style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text)' }}>
            {latest.phase} · <span style={{ color: 'var(--danger)' }}>{stats.tailDrops + stats.wirelessDrops}</span>
          </div>
        </div>

        <div className="panel-box" style={{ padding: '0.42rem 0.65rem' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '0.67rem',
              color: 'var(--text-muted)',
              fontWeight: 650,
              marginBottom: '0.28rem',
            }}
          >
            <span>ROUTER QUEUE ({latest.queueKB} / {maxQueueKB} KB)</span>
            <span className="mono" style={{ color: queueToneColor }}>
              +{Math.max(0, latest.rttMs - RT_PROP_MS).toFixed(0)} ms
            </span>
          </div>
          <div className="metric-track" style={{ height: 12 }}>
            <div
              ref={queueBarRef}
              style={{
                height: '100%',
                width: `${queueFillPct}%`,
                background: queueToneColor,
                borderRadius: 3,
              }}
            />
          </div>
        </div>
      </div>

      {/* Dual Synchronized Time-Series SVG Chart */}
      <div
        className="panel-box"
        style={{ padding: '0.5rem 0.65rem', background: 'var(--bg-elevated)' }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '0.25rem',
            fontSize: '0.72rem',
            flexWrap: 'wrap',
            gap: '0.45rem',
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontWeight: 700 }}>
            <Activity size={13} style={{ color: algoMeta.color }} />
            <span>Dual Trace: cwnd &amp; Goodput (Top) vs. Measured RTT &amp; Queue Delay (Bottom)</span>
          </span>
          <span className="mono" style={{ display: 'inline-flex', gap: '0.75rem', fontSize: '0.69rem', color: 'var(--text-muted)' }}>
            <span>
              <strong style={{ color: algoMeta.color }}>━</strong> cwnd (KB)
            </span>
            <span>
              <strong style={{ color: 'var(--teal)' }}>┄</strong> Goodput (Mbps)
            </span>
            <span>
              <strong style={{ color: 'var(--danger)' }}>✕</strong> Drop
            </span>
            <span>
              <strong style={{ color: 'var(--warn)' }}>━</strong> RTT (ms)
            </span>
          </span>
        </div>

        <svg
          viewBox={`0 0 ${W} 254`}
          style={{ width: '100%', height: 'auto', display: 'block' }}
          role="img"
          aria-label={`Dual time-series chart for ${algoMeta.label} showing congestion window, throughput, and measured RTT across ${samples.length} ticks`}
        >
          {/* Top Panel Background */}
          <rect
            x={padL}
            y={topY0}
            width={plotW}
            height={topH}
            rx={4}
            fill="var(--bg-subtle)"
            stroke="var(--border)"
          />

          {/* Top Panel Reference Lines: 1x BDP and Queue Overflow */}
          <line
            x1={padL}
            y1={yForCwnd(BDP_KB)}
            x2={padL + plotW}
            y2={yForCwnd(BDP_KB)}
            stroke="var(--ok)"
            strokeWidth={1.1}
            strokeDasharray="4 3"
          />
          <text
            x={padL + plotW - 4}
            y={yForCwnd(BDP_KB) - 3}
            textAnchor="end"
            fontSize={8.5}
            fontFamily="var(--font-mono)"
            fontWeight={650}
            fill="var(--ok)"
          >
            1× BDP = 250 KB (100 Mbps optimal)
          </text>

          <line
            x1={padL}
            y1={yForCwnd(pipeLimitKB)}
            x2={padL + plotW}
            y2={yForCwnd(pipeLimitKB)}
            stroke="var(--danger)"
            strokeWidth={1}
            strokeDasharray="3 3"
            opacity={0.75}
          />
          <text
            x={padL + 6}
            y={yForCwnd(pipeLimitKB) + 10}
            fontSize={8.2}
            fontFamily="var(--font-mono)"
            fill="var(--danger)"
          >
            Tail-drop ceiling ({pipeLimitKB} KB)
          </text>

          {/* Top Left Y-Axis Labels (cwnd in KB) */}
          <text x={padL - 6} y={topY0 + 9} textAnchor="end" fontSize={8.2} fontFamily="var(--font-mono)" fill="var(--text-faint)">
            {maxCwndScale}K
          </text>
          <text x={padL - 6} y={topY0 + topH / 2 + 3} textAnchor="end" fontSize={8.2} fontFamily="var(--font-mono)" fill="var(--text-faint)">
            {Math.round(maxCwndScale / 2)}K
          </text>
          <text x={padL - 6} y={topY0 + topH} textAnchor="end" fontSize={8.2} fontFamily="var(--font-mono)" fill="var(--text-faint)">
            0 KB
          </text>
          <text
            x={14}
            y={topY0 + topH / 2}
            textAnchor="middle"
            fontSize={8.5}
            fontWeight={700}
            fill="var(--text-muted)"
            transform={`rotate(-90 14 ${topY0 + topH / 2})`}
          >
            CWND (KB)
          </text>

          {/* Top Right Y-Axis Labels (Goodput in Mbps) */}
          <text x={padL + plotW + 6} y={yForBw(100) + 3} textAnchor="start" fontSize={8.2} fontFamily="var(--font-mono)" fill="var(--teal)">
            100M
          </text>
          <text x={padL + plotW + 6} y={yForBw(50) + 3} textAnchor="start" fontSize={8.2} fontFamily="var(--font-mono)" fill="var(--teal)">
            50M
          </text>
          <text x={padL + plotW + 6} y={topY0 + topH} textAnchor="start" fontSize={8.2} fontFamily="var(--font-mono)" fill="var(--teal)">
            0M
          </text>
          <text
            x={W - 12}
            y={topY0 + topH / 2}
            textAnchor="middle"
            fontSize={8.2}
            fontWeight={700}
            fill="var(--teal)"
            transform={`rotate(90 ${W - 12} ${topY0 + topH / 2})`}
          >
            BW (Mbps)
          </text>

          {/* Goodput dashed trace */}
          {samples.length > 1 && (
            <polyline
              fill="none"
              stroke="var(--teal)"
              strokeWidth={1.6}
              strokeDasharray="4 2.5"
              points={bwPolyline}
              opacity={0.85}
            />
          )}

          {/* cwnd solid trace */}
          {samples.length > 1 && (
            <polyline
              fill="none"
              stroke={algoMeta.color}
              strokeWidth={2.2}
              strokeLinejoin="round"
              points={cwndPolyline}
            />
          )}

          {/* Drop markers */}
          {samples.map((s, i) => {
            if (s.dropEvent === 'none') return null;
            const cx = xForIdx(i);
            const cy = yForCwnd(s.cwndKB);
            return (
              <g key={`drop-${s.tick}`}>
                <line x1={cx - 3.5} y1={cy - 3.5} x2={cx + 3.5} y2={cy + 3.5} stroke="var(--danger)" strokeWidth={1.8} />
                <line x1={cx + 3.5} y1={cy - 3.5} x2={cx - 3.5} y2={cy + 3.5} stroke="var(--danger)" strokeWidth={1.8} />
              </g>
            );
          })}

          {/* Active Head Dot on Top Chart */}
          <circle ref={pulseDotRef} cx={lastX} cy={lastYCwnd} r={4} fill={algoMeta.color} />

          {/* Bottom Panel Background */}
          <rect
            x={padL}
            y={botY0}
            width={plotW}
            height={botH}
            rx={4}
            fill="var(--bg-subtle)"
            stroke="var(--border)"
          />

          {/* Bufferbloat Danger Band (> 50 ms) */}
          <rect
            x={padL}
            y={botY0}
            width={plotW}
            height={yForRtt(50) - botY0}
            fill="var(--danger)"
            opacity={0.08}
          />
          <text
            x={padL + plotW - 6}
            y={botY0 + 12}
            textAnchor="end"
            fontSize={8.2}
            fontFamily="var(--font-mono)"
            fontWeight={650}
            fill="var(--danger)"
          >
            Bufferbloat zone (60–120 ms queue lag!)
          </text>

          {/* RTprop = 20 ms Baseline */}
          <line
            x1={padL}
            y1={yForRtt(RT_PROP_MS)}
            x2={padL + plotW}
            y2={yForRtt(RT_PROP_MS)}
            stroke="var(--ok)"
            strokeWidth={1.1}
            strokeDasharray="4 3"
          />
          <text
            x={padL + 6}
            y={yForRtt(RT_PROP_MS) - 3}
            fontSize={8.2}
            fontFamily="var(--font-mono)"
            fontWeight={650}
            fill="var(--ok)"
          >
            RTprop = 20 ms (zero queue)
          </text>

          {/* Bottom Y-Axis Labels */}
          <text x={padL - 6} y={yForRtt(120) + 3} textAnchor="end" fontSize={8.2} fontFamily="var(--font-mono)" fill="var(--danger)">
            120ms
          </text>
          <text x={padL - 6} y={yForRtt(60) + 3} textAnchor="end" fontSize={8.2} fontFamily="var(--font-mono)" fill="var(--text-faint)">
            60ms
          </text>
          <text x={padL - 6} y={yForRtt(20) + 3} textAnchor="end" fontSize={8.2} fontFamily="var(--font-mono)" fill="var(--ok)">
            20ms
          </text>
          <text
            x={14}
            y={botY0 + botH / 2}
            textAnchor="middle"
            fontSize={8.5}
            fontWeight={700}
            fill="var(--text-muted)"
            transform={`rotate(-90 14 ${botY0 + botH / 2})`}
          >
            RTT (ms)
          </text>

          {/* RTT Shaded Fill + Line */}
          {rttAreaPath && (
            <path d={rttAreaPath} fill={queueToneColor} opacity={0.18} />
          )}
          {samples.length > 1 && (
            <polyline
              fill="none"
              stroke={queueToneColor}
              strokeWidth={2.2}
              strokeLinejoin="round"
              points={rttPolyline}
            />
          )}
          <circle cx={lastX} cy={lastYRtt} r={3.6} fill={queueToneColor} />

          {/* Shared X-Axis Caption */}
          <text
            x={padL + plotW / 2}
            y={251}
            textAnchor="middle"
            fontSize={8.5}
            fontFamily="var(--font-mono)"
            fill="var(--text-muted)"
          >
            Simulation Time (Tick #{samples[0]?.tick ?? 0} → #{latest.tick} · 1 tick ≈ {ROUNDS_PER_TICK} RTTs) · 100 Mbps Bottleneck · {queueMode === 'bloated' ? '5× BDP Buffer (1,250 KB)' : '0.5× BDP Buffer (125 KB)'}
          </text>
        </svg>
      </div>

      {/* Diagnostic Banner */}
      <div className={`lab-banner ${banner.tone}`} style={{ padding: '0.48rem 0.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.81rem' }}>
          {banner.icon}
          <span>{banner.text}</span>
        </div>
      </div>
    </CustomLab>
  );
}
