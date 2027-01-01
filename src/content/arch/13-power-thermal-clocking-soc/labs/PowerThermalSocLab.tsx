import { useMemo, useState } from 'react';
import { Activity, Flame, Gauge, RotateCcw, Server, Zap } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'dvfs' | 'rapl' | 'soc';

type CoolingId = 'air-std' | 'air-hpc' | 'dlc';
type WorkloadId = 'scalar' | 'avx2' | 'avx512' | 'noisy';
type SocId = 'apple-uma' | 'epyc-iod' | 'grace-blackwell';

const COOLING_OPTIONS: Record<CoolingId, { label: string; rTheta: number; maxSafeW: number }> = {
  'air-std': { label: 'Standard Air (0.35 °C/W)', rTheta: 0.35, maxSafeW: 220 },
  'air-hpc': { label: '2U High-Airflow (0.22 °C/W)', rTheta: 0.22, maxSafeW: 360 },
  dlc: { label: 'Direct Liquid Cooling (0.08 °C/W)', rTheta: 0.08, maxSafeW: 950 },
};

function computeDvfsPoint(v: number, alpha: number, tAmb: number, rTheta: number) {
  const vth = 0.35;
  const effV = Math.max(v - vth, 0.05);
  // Alpha-power velocity-saturated FinFET/GAA frequency model (normalized to ~4.5 GHz at 1.15V)
  const freqGhz = 5.4 * (Math.pow(effV, 1.3) / v);
  // Dynamic power P_dyn = alpha * C * V^2 * f (calibrated so alpha=0.7, V=1.05V -> ~180W)
  const cEff = 55;
  const pDyn = alpha * cEff * v * v * freqGhz;

  // Solve self-consistent thermal fixed point iteratively: T_j = T_amb + (P_dyn + P_stat(V, T_j)) * R_theta
  let tj = tAmb + pDyn * rTheta;
  let pStat = 0;
  let runaway = false;
  for (let i = 0; i < 20; i++) {
    // Leakage scales exponentially with T_j (doubles roughly every +18C above 25C)
    pStat = 16 * v * Math.exp((tj - 25) / 26);
    const nextTj = tAmb + (pDyn + pStat) * rTheta;
    if (nextTj > 135 || nextTj - tj > 40) {
      tj = Math.min(nextTj, 150);
      runaway = true;
      break;
    }
    tj = nextTj;
  }
  const pTotal = pDyn + pStat;
  const energyRel = pTotal / freqGhz; // J per billion cycles (rel)
  const delayRel = 1 / freqGhz; // ns/op (rel)
  const edp = energyRel * delayRel; // Energy-Delay Product
  return { freqGhz, pDyn, pStat, pTotal, tj, energyRel, edp, runaway };
}

interface SocProfile {
  id: SocId;
  name: string;
  fabric: string;
  memoryEnergyPjBit: string;
  tdpRange: string;
  cooling: string;
  copyOverhead: string;
  turbostatSample: string;
  notes: string;
}

const SOC_PROFILES: SocProfile[] = [
  {
    id: 'apple-uma',
    name: 'Apple Silicon (M3/M4 Max/Ultra UMA + SLC)',
    fabric: 'On-Package LPDDR5X (512–1024b) + Shared SLC',
    memoryEnergyPjBit: '~3–5 pJ/bit (on-package LPDDR5X)',
    tdpRange: '60–140 W (P-core + E-core DVFS islands)',
    cooling: 'Vapor chamber + low-RPM acoustic fan',
    copyOverhead: 'Zero PCIe copy! CPU/GPU/ANE share physical pages via SLC',
    turbostatSample: 'P-Cluster 4.05 GHz · E-Cluster 2.42 GHz · SLC Hit 68% · Pkg 58 W',
    notes: 'Eliminates discrete GPU PCIe transfers; E-cores handle OS background at <1 W.',
  },
  {
    id: 'epyc-iod',
    name: 'AMD EPYC Chiplet + Central 6nm I/O Die (IOD)',
    fabric: 'Infinity Fabric GMI3 + 12-Ch DDR5 + PCIe 5.0',
    memoryEnergyPjBit: '~12–18 pJ/bit (DDR5 DIMMs + GMI3 links)',
    tdpRange: '300–500 W (Up to 192 Zen 5 cores across 16 CCDs)',
    cooling: '2U High-Airflow up to ~400 W; DLC recommended at 500 W',
    copyOverhead: 'IOD uncore draws ~25–35 W baseline even when CCDs are in C6!',
    turbostatSample: 'Busy% 88.4% · Bzy_MHz 3650 · PkgWatt 382 W · PkgTmp 78°C · C6% 8.1%',
    notes: 'Splits leading-node compute CCDs (3nm/4nm) from analog-heavy DDR5/SerDes 6nm IOD.',
  },
  {
    id: 'grace-blackwell',
    name: 'NVIDIA Grace–Blackwell (GB200 NVLink-C2C)',
    fabric: '900 GB/s Coherent NVLink-C2C + HBM3e',
    memoryEnergyPjBit: '~1.3 pJ/bit (NVLink-C2C) / ~3.5 pJ/bit (HBM3e)',
    tdpRange: '1,000–1,200 W+ Superchip (Dynamic Power Steering)',
    cooling: 'Mandatory Direct Liquid Cooling (DLC) cold plate (~45 L/min rack CDU)',
    copyOverhead: 'Hardware-coherent Unified Memory across Grace LPDDR5X & Blackwell HBM3e',
    turbostatSample: 'Grace 72c 3.1 GHz · Power Shift: CPU 120 W / Dual-B200 1080 W · DLC ΔT 9°C',
    notes: 'Dynamic Power Steering shifts watts between Grace CPU and B200 GPUs in real time.',
  },
];

export function PowerThermalSocLab({ initialTab = 'dvfs' }: { initialTab?: LabTab } = {}) {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>(initialTab);

  // Tab 1: DVFS & Thermal Runaway
  const [vdd, setVdd] = useState<number>(0.95);
  const [alpha, setAlpha] = useState<number>(0.7);
  const [tAmb, setTAmb] = useState<number>(25);
  const [coolingId, setCoolingId] = useState<CoolingId>('air-hpc');

  // Tab 2: RAPL & IccMax AVX-512
  const [workloadId, setWorkloadId] = useState<WorkloadId>('avx512');
  const [pl1Watts, setPl1Watts] = useState<number>(300);
  const [pl2Watts, setPl2Watts] = useState<number>(400);

  // Tab 3: SOTA SoC
  const [socId, setSocId] = useState<SocId>('grace-blackwell');
  const [hftPinning, setHftPinning] = useState<boolean>(false);

  const cooling = COOLING_OPTIONS[coolingId];
  const curPoint = useMemo(
    () => computeDvfsPoint(vdd, alpha, tAmb, cooling.rTheta),
    [vdd, alpha, tAmb, cooling.rTheta]
  );

  const edpSweep = useMemo(() => {
    const vs = [0.55, 0.65, 0.75, 0.85, 0.95, 1.05, 1.15, 1.25];
    const pts = vs.map((v) => ({ v, ...computeDvfsPoint(v, alpha, tAmb, cooling.rTheta) }));
    const minEdp = Math.min(...pts.map((p) => p.edp));
    const optV = pts.find((p) => p.edp === minEdp)?.v ?? 0.75;
    return { pts, minEdp, optV };
  }, [alpha, tAmb, cooling.rTheta]);

  const raplSim = useMemo(() => {
    if (workloadId === 'scalar') {
      return {
        reqPower: 220,
        license: 'L0 (Scalar Base/Turbo)',
        maxFreq: 4.2,
        actualFreq: 4.2,
        throttledBy: 'None (Below PL1 & IccMax)',
        tone: 'ok' as const,
      };
    }
    if (workloadId === 'avx2') {
      const freq = pl1Watts < 290 ? 3.5 : 3.9;
      return {
        reqPower: 290,
        license: 'L1 (AVX2 Vector License)',
        maxFreq: 3.9,
        actualFreq: freq,
        throttledBy: pl1Watts < 290 ? 'RAPL PL1 Sustained Cap' : 'L1 IccMax Guardband (−300 MHz)',
        tone: 'accent' as const,
      };
    }
    if (workloadId === 'avx512') {
      const freq = pl1Watts < 350 ? 2.8 : 3.2;
      return {
        reqPower: 385,
        license: 'L2 (Heavy AVX-512 FMA License)',
        maxFreq: 3.2,
        actualFreq: freq,
        throttledBy: 'IccMax L·di/dt Droop License (−1.0 GHz!) + RAPL PL1',
        tone: 'warn' as const,
      };
    }
    return {
      reqPower: 430,
      license: 'Shared Socket Contention (Noisy Neighbor AVX-512)',
      maxFreq: 4.2,
      actualFreq: 2.5,
      throttledBy: 'Neighbor steals PL1/PL2 & triggers socket PROCHOT# / uncore droop!',
      tone: 'danger' as const,
    };
  }, [workloadId, pl1Watts]);

  const soc = SOC_PROFILES.find((s) => s.id === socId) ?? SOC_PROFILES[0];

  const resetAll = () => {
    setVdd(0.95);
    setAlpha(0.7);
    setTAmb(25);
    setCoolingId('air-hpc');
    setWorkloadId('avx512');
    setPl1Watts(300);
    setPl2Watts(400);
    setSocId('grace-blackwell');
    setHftPinning(false);
  };

  return (
    <CustomLab
      title="Power, Thermal Runaway, RAPL & Heterogeneous SoC Lab"
      badge="Interactive Silicon Lab"
      actions={
        <button type="button" className="step-btn" onClick={resetAll}>
          <RotateCcw size={13} /> Reset
        </button>
      }
    >
      <div className="step-pills">
        <button
          type="button"
          className={`step-pill ${tab === 'dvfs' ? 'active' : ''}`}
          onClick={() => setTab('dvfs')}
        >
          1. DVFS, EDP Knee &amp; Thermal Runaway
        </button>
        <button
          type="button"
          className={`step-pill ${tab === 'rapl' ? 'active' : ''}`}
          onClick={() => setTab('rapl')}
        >
          2. RAPL (PL1/PL2) &amp; IccMax AVX-512 Throttling
        </button>
        <button
          type="button"
          className={`step-pill ${tab === 'soc' ? 'active' : ''}`}
          onClick={() => setTab('soc')}
        >
          3. Heterogeneous SoCs, DLC &amp; HFT Pinning
        </button>
      </div>

      {tab === 'dvfs' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          <div className="lab-grid-2">
            <div className="panel-box" style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div className="panel-box-title" style={{ marginBottom: 0 }}>
                Voltage, Activity &amp; Thermal Controls
              </div>
              <label className="slider-control">
                <div className="kv-row">
                  <span>Supply Voltage (V_dd)</span>
                  <span className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>
                    {vdd.toFixed(2)} V (EDP optimal ≈ {edpSweep.optV.toFixed(2)} V)
                  </span>
                </div>
                <input
                  type="range"
                  min={0.55}
                  max={1.25}
                  step={0.05}
                  value={vdd}
                  onChange={(e) => setVdd(parseFloat(e.target.value))}
                />
              </label>

              <label className="slider-control">
                <div className="kv-row">
                  <span>Switching Activity (α)</span>
                  <span className="mono" style={{ fontWeight: 700 }}>{alpha.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min={0.2}
                  max={1.0}
                  step={0.05}
                  value={alpha}
                  onChange={(e) => setAlpha(parseFloat(e.target.value))}
                />
              </label>

              <label className="slider-control">
                <div className="kv-row">
                  <span>Ambient / Coolant Temp (T_amb)</span>
                  <span className="mono" style={{ fontWeight: 700 }}>{tAmb} °C</span>
                </div>
                <input
                  type="range"
                  min={20}
                  max={45}
                  step={5}
                  value={tAmb}
                  onChange={(e) => setTAmb(parseInt(e.target.value, 10))}
                />
              </label>

              <div className="step-pills">
                {(Object.keys(COOLING_OPTIONS) as CoolingId[]).map((cid) => (
                  <button
                    key={cid}
                    type="button"
                    className={`step-pill ${coolingId === cid ? 'active' : ''}`}
                    onClick={() => setCoolingId(cid)}
                    style={{ fontSize: '0.72rem' }}
                  >
                    {COOLING_OPTIONS[cid].label}
                  </button>
                ))}
              </div>
            </div>

            <div className="panel-box" style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
              <div className="panel-box-title" style={{ marginBottom: 0 }}>
                Live Power, Junction Temp &amp; EDP Telemetry
              </div>
              <div className="kv-list">
                <div className="kv-row">
                  <span>Clock Frequency f(V)</span>
                  <span className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>
                    {curPoint.freqGhz.toFixed(2)} GHz
                  </span>
                </div>
                <div className="kv-row">
                  <span>Dynamic Power (α·C·V²·f)</span>
                  <span className="mono">{curPoint.pDyn.toFixed(1)} W</span>
                </div>
                <div className="kv-row">
                  <span>Static Leakage (V·I_leak(T_j))</span>
                  <span className="mono" style={{ color: curPoint.pStat > 60 ? 'var(--danger)' : 'var(--warn)' }}>
                    {curPoint.pStat.toFixed(1)} W ({((curPoint.pStat / curPoint.pTotal) * 100).toFixed(0)}%)
                  </span>
                </div>
                <div className="kv-row">
                  <span>Total Package Power</span>
                  <span className="mono" style={{ fontWeight: 800 }}>{curPoint.pTotal.toFixed(1)} W</span>
                </div>
                <div className="kv-row">
                  <span>Silicon Junction Temp (T_j)</span>
                  <span
                    className="mono"
                    style={{
                      fontWeight: 800,
                      color: curPoint.runaway || curPoint.tj > 98 ? 'var(--danger)' : 'var(--ok)',
                    }}
                  >
                    {curPoint.tj.toFixed(1)} °C {curPoint.runaway ? '(RUNAWAY!)' : ''}
                  </span>
                </div>
                <div className="kv-row">
                  <span>Energy-Delay Product (EDP)</span>
                  <span className="mono" style={{ fontWeight: 700, color: 'var(--purple)' }}>
                    {curPoint.edp.toFixed(1)} rel
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div
            className={`lab-banner ${
              curPoint.runaway || curPoint.tj > 100
                ? 'lab-banner--danger'
                : Math.abs(vdd - edpSweep.optV) <= 0.1
                ? 'lab-banner--ok'
                : ''
            }`}
            style={{ transition: reducedMotion ? 'none' : 'all 0.15s ease' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              {curPoint.runaway || curPoint.tj > 100 ? (
                <Flame size={16} style={{ color: 'var(--danger)' }} />
              ) : (
                <Gauge size={16} style={{ color: 'var(--ok)' }} />
              )}
              <span style={{ fontSize: '0.82rem' }}>
                {curPoint.runaway || curPoint.tj > 100 ? (
                  <>
                    <strong>Thermal Runaway / PROCHOT# Trip!</strong> Leakage feedback pushed{' '}
                    <code>T_j = {curPoint.tj.toFixed(0)} °C</code> under <code>R_θ = {cooling.rTheta} °C/W</code>. Lower{' '}
                    <code>V_dd</code> or upgrade to Direct Liquid Cooling!
                  </>
                ) : (
                  <>
                    <strong>EDP Optimal Point ≈ {edpSweep.optV.toFixed(2)} V:</strong> Raising voltage past 1.05 V buys
                    diminishing GHz while <code>P ∝ V²·f</code> and leakage explode.
                  </>
                )}
              </span>
            </div>
          </div>
        </div>
      )}

      {tab === 'rapl' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          <div className="step-pills">
            {[
              { id: 'scalar', label: 'Scalar Integer (L0)' },
              { id: 'avx2', label: 'AVX2 Vector (L1)' },
              { id: 'avx512', label: 'AVX-512 Heavy FMA (L2)' },
              { id: 'noisy', label: 'Co-Tenant Noisy Neighbor' },
            ].map((w) => (
              <button
                key={w.id}
                type="button"
                className={`step-pill ${workloadId === w.id ? 'active' : ''}`}
                onClick={() => setWorkloadId(w.id as WorkloadId)}
              >
                {w.label}
              </button>
            ))}
          </div>

          <div className="lab-grid-2">
            <div className="panel-box" style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div className="panel-box-title" style={{ marginBottom: 0 }}>
                Socket <span style={{ textTransform: 'none' }}>RAPL</span> Power Envelope (TDP)
              </div>
              <label className="slider-control">
                <div className="kv-row">
                  <span>PL1 (Sustained Thermal Design Power Cap)</span>
                  <span className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>{pl1Watts} W</span>
                </div>
                <input
                  type="range"
                  min={200}
                  max={400}
                  step={20}
                  value={pl1Watts}
                  onChange={(e) => setPl1Watts(parseInt(e.target.value, 10))}
                />
              </label>

              <label className="slider-control">
                <div className="kv-row">
                  <span>PL2 (Short Turbo Burst Ceiling, τ = 28 s)</span>
                  <span className="mono" style={{ fontWeight: 700, color: 'var(--purple)' }}>{pl2Watts} W</span>
                </div>
                <input
                  type="range"
                  min={300}
                  max={500}
                  step={20}
                  value={pl2Watts}
                  onChange={(e) => setPl2Watts(parseInt(e.target.value, 10))}
                />
              </label>
            </div>

            <div className="panel-box" style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
              <div className="panel-box-title" style={{ marginBottom: 0 }}>
                Frequency License &amp; Power-Rail Outcome
              </div>
              <div className="kv-list">
                <div className="kv-row">
                  <span>Active License</span>
                  <span className="mono" style={{ fontWeight: 700 }}>{raplSim.license}</span>
                </div>
                <div className="kv-row">
                  <span>Uncapped Power Demand</span>
                  <span className="mono">{raplSim.reqPower} W (PL2={pl2Watts} W)</span>
                </div>
                <div className="kv-row">
                  <span>Sustained Clock</span>
                  <span
                    className="mono"
                    style={{
                      fontWeight: 800,
                      color: raplSim.actualFreq < 3.4 ? 'var(--danger)' : 'var(--ok)',
                    }}
                  >
                    {raplSim.actualFreq.toFixed(1)} GHz (down from 4.2 GHz)
                  </span>
                </div>
              </div>
              <div
                className={`lab-banner ${
                  raplSim.tone === 'danger'
                    ? 'lab-banner--danger'
                    : raplSim.tone === 'warn'
                    ? 'lab-banner--warn'
                    : 'lab-banner--ok'
                }`}
                style={{ padding: '0.45rem 0.65rem', transition: reducedMotion ? 'none' : 'all 0.15s ease' }}
              >
                <span style={{ fontSize: '0.78rem' }}>
                  <Zap size={13} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 4 }} />
                  <strong>Limiter:</strong> {raplSim.throttledBy}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'soc' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          <div className="step-pills">
            {SOC_PROFILES.map((p) => (
              <button
                key={p.id}
                type="button"
                className={`step-pill ${socId === p.id ? 'active' : ''}`}
                onClick={() => setSocId(p.id)}
              >
                {p.name.split(' (')[0]}
              </button>
            ))}
          </div>

          <div className="lab-grid-2">
            <div className="panel-box" style={{ minWidth: 0 }}>
              <div className="panel-box-title">
                <span style={{ textTransform: 'none' }}>{soc.name}</span>
              </div>
              <div className="kv-list">
                <div className="kv-row">
                  <span>Memory / Fabric</span>
                  <span className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>{soc.fabric}</span>
                </div>
                <div className="kv-row">
                  <span>Transport Energy</span>
                  <span className="mono" style={{ color: 'var(--ok)', fontWeight: 700 }}>{soc.memoryEnergyPjBit}</span>
                </div>
                <div className="kv-row">
                  <span>Power Envelope</span>
                  <span className="mono">{soc.tdpRange}</span>
                </div>
                <div className="kv-row">
                  <span>Cooling Tier</span>
                  <span className="mono" style={{ color: 'var(--purple)' }}>{soc.cooling}</span>
                </div>
              </div>
              <p style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', margin: '0.45rem 0 0' }}>
                {soc.copyOverhead} {soc.notes}
              </p>
            </div>

            <div className="panel-box" style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem' }}>
                <div className="panel-box-title" style={{ marginBottom: 0 }}>
                  Live Telemetry &amp; HFT (Low-Latency) P-State Pinning
                </div>
                <button
                  type="button"
                  className={`step-btn ${hftPinning ? 'primary' : ''}`}
                  onClick={() => setHftPinning((v) => !v)}
                >
                  <Activity size={13} /> {hftPinning ? 'HFT Pinned (C0 / Perf)' : 'Default OS schedutil'}
                </button>
              </div>
              <div className="lab-banner" style={{ padding: '0.5rem 0.7rem', transition: reducedMotion ? 'none' : 'all 0.15s ease' }}>
                <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--accent)' }}>
                  <Server size={13} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 5 }} />
                  {soc.turbostatSample}
                </span>
              </div>
              <div className={`lab-banner ${hftPinning ? 'lab-banner--ok' : 'lab-banner--warn'}`} style={{ padding: '0.5rem 0.7rem', transition: reducedMotion ? 'none' : 'all 0.15s ease' }}>
                <span style={{ fontSize: '0.78rem' }}>
                  {hftPinning ? (
                    <>
                      <strong>HFT P-State &amp; C-State Pinning Active:</strong> <code>max_cstate=0</code> +{' '}
                      <code>/dev/cpu_dma_latency=0</code> + <code>EPP=performance</code> (Energy Performance Preference) → <strong>&lt;1 µs</strong>{' '}
                      wake jitter (burns idle watts for deterministic tail latency!).
                    </>
                  ) : (
                    <>
                      <strong>Default OS Power Policy:</strong> Idle cores enter <code>C6</code> power gating; sudden
                      network packet incurs <strong>50–150 µs</strong> PLL/VRM wake-up + P-state ramp penalty!
                    </>
                  )}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </CustomLab>
  );
}
