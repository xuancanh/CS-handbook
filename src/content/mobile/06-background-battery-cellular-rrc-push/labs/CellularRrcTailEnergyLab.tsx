import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { Radio, RotateCcw, Zap } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type RadioType = 'wifi' | 'lte' | '5g_sa';
type PatternId = 'polling15s' | 'batched10m' | 'silentPush' | 'analyticsBurst';

interface RadioProfile {
  label: string;
  rampMw: number;
  rampS: number;
  txMw: number;
  kbps: number;
  tailMw: number;
  defaultTailS: number;
  idleMw: number;
}

const PROFILES: Record<RadioType, RadioProfile> = {
  wifi: {
    label: 'Wi-Fi 6',
    rampMw: 220,
    rampS: 0.08,
    txMw: 420,
    kbps: 8000,
    tailMw: 95,
    defaultTailS: 0.5,
    idleMw: 12,
  },
  lte: {
    label: 'LTE (4G)',
    rampMw: 950,
    rampS: 0.45,
    txMw: 1650,
    kbps: 2400,
    tailMw: 620,
    defaultTailS: 10,
    idleMw: 15,
  },
  '5g_sa': {
    label: '5G SA',
    rampMw: 1350,
    rampS: 0.25,
    txMw: 2400,
    kbps: 6000,
    tailMw: 840,
    defaultTailS: 7,
    idleMw: 18,
  },
};

const PATTERNS: Record<PatternId, { label: string; wakeupsPerMin: number; payloadKb: number; note: string }> = {
  polling15s: {
    label: 'Chatty 15s polling',
    wakeupsPerMin: 4,
    payloadKb: 2,
    note: 'A 2 KB request every 15s keeps the modem trapped in high-power tail almost continuously.',
  },
  batched10m: {
    label: 'Batched WorkManager (10m)',
    wakeupsPerMin: 0.1,
    payloadKb: 80,
    note: 'Coalesces 40 tiny calls into 1 wakeup per 10 minutes — pays ramp + tail tax once.',
  },
  silentPush: {
    label: 'Silent APNs/FCM push',
    wakeupsPerMin: 0.25,
    payloadKb: 4,
    note: 'Server-initiated wakeup roughly every 4 minutes; OS may throttle further in Doze.',
  },
  analyticsBurst: {
    label: 'Unbatched analytics (30s)',
    wakeupsPerMin: 2,
    payloadKb: 1.5,
    note: 'Sending single telemetry events immediately multiplies cellular tail energy waste.',
  },
};

export function CellularRrcTailEnergyLab() {
  const { reducedMotion } = useSlidePlayback();
  const [radio, setRadio] = useState<RadioType>('5g_sa');
  const [pattern, setPattern] = useState<PatternId>('polling15s');
  const [tailS, setTailS] = useState<number>(7);
  const [payloadKb, setPayloadKb] = useState<number>(2);
  const [dozeOn, setDozeOn] = useState<boolean>(false);
  const barRef = useRef<HTMLDivElement>(null);

  const selectRadio = (r: RadioType) => {
    setRadio(r);
    setTailS(PROFILES[r].defaultTailS);
  };

  const selectPattern = (p: PatternId) => {
    setPattern(p);
    setPayloadKb(PATTERNS[p].payloadKb);
  };

  const stats = useMemo(() => {
    const prof = PROFILES[radio];
    const pat = PATTERNS[pattern];
    const effectiveWakeupsPerMin = dozeOn ? Math.min(pat.wakeupsPerMin, 0.08) : pat.wakeupsPerMin;
    const intervalS = 60 / Math.max(effectiveWakeupsPerMin, 0.02);

    const txS = Math.max(0.05, (payloadKb * 8) / prof.kbps);
    const tailActiveS = Math.min(tailS, Math.max(0, intervalS - prof.rampS - txS));
    const idleS = Math.max(0, intervalS - prof.rampS - txS - tailActiveS);

    const rampMj = prof.rampMw * prof.rampS;
    const txMj = prof.txMw * txS;
    const tailMj = prof.tailMw * tailActiveS;
    const idleMj = prof.idleMw * idleS;

    const perWakeMj = rampMj + txMj + tailMj;
    const wakeupsPerHr = effectiveWakeupsPerMin * 60;
    const totalPerHrJ = (wakeupsPerHr * (perWakeMj + idleMj)) / 1000;
    const usefulPerHrJ = (wakeupsPerHr * txMj) / 1000;
    const taxPct = totalPerHrJ > 0 ? Math.max(0, Math.min(100, ((wakeupsPerHr * (rampMj + tailMj)) / (wakeupsPerHr * (perWakeMj + idleMj))) * 100)) : 0;

    // 4000 mAh @ 3.85V ~= 15.4 Wh = 55,440 J
    const batteryPctPerHr = (totalPerHrJ / 55_440) * 100;
    const estDrainHrs = totalPerHrJ > 0 ? 55_440 / totalPerHrJ : 999;

    // Build 60-second SVG timeline segments
    const windowS = 60;
    const events: { start: number; dur: number; phase: 'ramp' | 'tx' | 'tail' }[] = [];
    const step = Math.max(intervalS, 0.5);
    for (let t = 2; t < windowS; t += step) {
      events.push({ start: t, dur: prof.rampS, phase: 'ramp' });
      events.push({ start: t + prof.rampS, dur: txS, phase: 'tx' });
      const actualTail = Math.min(tailS, Math.max(0, step - prof.rampS - txS));
      if (actualTail > 0.01) {
        events.push({ start: t + prof.rampS + txS, dur: actualTail, phase: 'tail' });
      }
    }

    return {
      prof,
      effectiveWakeupsPerMin,
      txS,
      rampMj,
      txMj,
      tailMj,
      totalPerHrJ,
      usefulPerHrJ,
      taxPct,
      batteryPctPerHr,
      estDrainHrs,
      events,
    };
  }, [radio, pattern, tailS, payloadKb, dozeOn]);

  useEffect(() => {
    if (reducedMotion || !barRef.current) return;
    gsap.fromTo(
      barRef.current,
      { opacity: 0.72 },
      { opacity: 1, duration: 0.2, ease: 'power1.out' }
    );
  }, [radio, pattern, tailS, payloadKb, dozeOn, reducedMotion]);

  const svgW = 720;
  const svgH = 160;
  const padL = 48;
  const padR = 16;
  const plotW = svgW - padL - padR;
  const baseY = 128;
  const maxMw = 2600;
  const yFor = (mw: number) => baseY - (mw / maxMw) * 102;
  const xFor = (s: number) => padL + (Math.min(60, Math.max(0, s)) / 60) * plotW;

  const phaseColor = (p: 'ramp' | 'tx' | 'tail') =>
    p === 'tx' ? 'var(--ok)' : p === 'ramp' ? 'var(--warn)' : 'var(--danger)';

  return (
    <CustomLab
      title="Cellular RRC State Machine & Tail-Energy Simulator"
      badge="Interactive Energy Lab"
      actions={
        <>
          <button
            type="button"
            className={`step-btn ${dozeOn ? 'active' : ''}`}
            onClick={() => setDozeOn((v) => !v)}
          >
            Doze Coalescing: {dozeOn ? 'ON' : 'OFF'}
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              selectRadio('5g_sa');
              selectPattern('polling15s');
              setDozeOn(false);
            }}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
        <div className="panel-box" style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <div className="panel-box-title">Radio & Traffic Pattern</div>
          <div className="step-pills" style={{ margin: 0 }}>
            {(['wifi', 'lte', '5g_sa'] as RadioType[]).map((r) => (
              <button
                key={r}
                type="button"
                className={`step-pill ${radio === r ? 'active' : ''}`}
                onClick={() => selectRadio(r)}
              >
                <Radio size={11} style={{ marginRight: 4, verticalAlign: 'middle' }} />
                {PROFILES[r].label}
              </button>
            ))}
          </div>
          <div className="step-pills" style={{ margin: 0 }}>
            {(Object.keys(PATTERNS) as PatternId[]).map((p) => (
              <button
                key={p}
                type="button"
                className={`step-pill ${pattern === p ? 'active' : ''}`}
                onClick={() => selectPattern(p)}
              >
                {PATTERNS[p].label}
              </button>
            ))}
          </div>
        </div>

        <div className="panel-box" style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
          <div className="panel-box-title">Radio & Payload Controls</div>
          <label className="slider-control">
            <span style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem' }}>
              <span>Inactivity Tail Timer</span>
              <span className="mono">{tailS.toFixed(1)} s</span>
            </span>
            <input
              type="range"
              min={0.5}
              max={12}
              step={0.5}
              value={tailS}
              onChange={(e) => setTailS(Number(e.target.value))}
            />
          </label>
          <label className="slider-control">
            <span style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem' }}>
              <span>Payload Size per Wakeup</span>
              <span className="mono">{payloadKb.toFixed(1)} KB</span>
            </span>
            <input
              type="range"
              min={0.5}
              max={200}
              step={0.5}
              value={payloadKb}
              onChange={(e) => setPayloadKb(Number(e.target.value))}
            />
          </label>
        </div>
      </div>

      <div ref={barRef} style={{ background: 'var(--bg-subtle)', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', padding: '0.6rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.76rem', marginBottom: '0.35rem', color: 'var(--text-muted)' }}>
          <span><strong>60-Second Radio Power Trace (mW)</strong> — {stats.prof.label}</span>
          <span style={{ display: 'flex', gap: '0.7rem' }}>
            <span style={{ color: 'var(--warn)' }}>■ Ramp</span>
            <span style={{ color: 'var(--ok)' }}>■ Active TX/RX</span>
            <span style={{ color: 'var(--danger)' }}>■ Tail Tax</span>
          </span>
        </div>
        <svg viewBox={`0 0 ${svgW} ${svgH}`} style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="60-second radio power trace showing ramp, active transmission, and tail energy">
          {[0, 1000, 2000].map((mw) => (
            <g key={mw}>
              <line x1={padL} y1={yFor(mw)} x2={svgW - padR} y2={yFor(mw)} stroke="var(--border)" strokeDasharray="3 3" />
              <text x={padL - 6} y={yFor(mw) + 4} textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-faint)">
                {mw}
              </text>
            </g>
          ))}
          <rect x={padL} y={yFor(stats.prof.idleMw)} width={plotW} height={baseY - yFor(stats.prof.idleMw)} fill="var(--accent-soft)" opacity="0.6" />
          {stats.events.map((ev, idx) => {
            const x = xFor(ev.start);
            const x2 = xFor(ev.start + ev.dur);
            const w = Math.max(1.5, x2 - x);
            const mw = ev.phase === 'ramp' ? stats.prof.rampMw : ev.phase === 'tx' ? stats.prof.txMw : stats.prof.tailMw;
            return (
              <rect
                key={`${ev.phase}-${idx}`}
                x={x}
                y={yFor(mw)}
                width={w}
                height={baseY - yFor(mw)}
                fill={phaseColor(ev.phase)}
                opacity="0.88"
                rx="1"
              />
            );
          })}
          {[0, 15, 30, 45, 60].map((t) => (
            <text key={t} x={xFor(t)} y={146} textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-faint)">
              {t}s
            </text>
          ))}
        </svg>
      </div>

      <div className="lab-grid-4">
        <div className="panel-box">
          <div className="panel-box-title">Energy / Hour</div>
          <div className="mono" style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text)' }}>
            {stats.totalPerHrJ.toFixed(1)} J
          </div>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
            {stats.batteryPctPerHr.toFixed(2)}% of 15.4 Wh battery
          </div>
        </div>
        <div className="panel-box">
          <div className="panel-box-title">Overhead Tax</div>
          <div className="mono" style={{ fontSize: '1.1rem', fontWeight: 700, color: stats.taxPct > 70 ? 'var(--danger)' : stats.taxPct > 40 ? 'var(--warn)' : 'var(--ok)' }}>
            {stats.taxPct.toFixed(1)}%
          </div>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
            Ramp + tail vs. useful payload
          </div>
        </div>
        <div className="panel-box">
          <div className="panel-box-title">Wakeups / Hour</div>
          <div className="mono" style={{ fontSize: '1.1rem', fontWeight: 700 }}>
            {(stats.effectiveWakeupsPerMin * 60).toFixed(1)}
          </div>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
            Per wake: {(stats.rampMj + stats.txMj + stats.tailMj).toFixed(0)} mJ
          </div>
        </div>
        <div className="panel-box">
          <div className="panel-box-title">Radio-Only Drain</div>
          <div className="mono" style={{ fontSize: '1.1rem', fontWeight: 700, color: stats.estDrainHrs < 24 ? 'var(--danger)' : 'var(--ok)' }}>
            {stats.estDrainHrs > 500 ? '500+' : stats.estDrainHrs.toFixed(1)} h
          </div>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
            4,000 mAh pack if idle
          </div>
        </div>
      </div>

      <div className={`lab-banner ${stats.taxPct > 75 ? 'lab-banner--danger' : stats.taxPct > 45 ? 'lab-banner--warn' : 'lab-banner--ok'}`} style={{ fontSize: '0.8rem', display: 'flex', gap: '0.45rem', alignItems: 'center' }}>
        <Zap size={14} />
        <span>
          <strong>Diagnosis:</strong> {PATTERNS[pattern].note} Actual payload TX takes only{' '}
          <span className="mono">{(stats.txS * 1000).toFixed(0)} ms</span>, costing{' '}
          <span className="mono">{stats.txMj.toFixed(0)} mJ</span>, while ramp + tail burn{' '}
          <span className="mono">{(stats.rampMj + stats.tailMj).toFixed(0)} mJ</span> per wakeup.
        </span>
      </div>
    </CustomLab>
  );
}
