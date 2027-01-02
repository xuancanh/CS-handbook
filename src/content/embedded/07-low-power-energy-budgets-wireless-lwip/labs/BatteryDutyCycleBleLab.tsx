import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { BatteryCharging, Radio, RotateCcw, Zap } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type RadioProfile = 'ble' | 'thread' | 'lorawan';

const PROFILE_META: Record<
  RadioProfile,
  {
    name: string;
    txCurrentMa: number;
    txDurationMs: number;
    rxAckMs: number;
    rxCurrentMa: number;
    payloadBytes: number;
    defaultIntervalS: number;
  }
> = {
  ble: {
    name: 'BLE 5.3 GATT Notify (1M PHY, 0 dBm)',
    txCurrentMa: 6.2,
    txDurationMs: 1.4,
    rxAckMs: 0.9,
    rxCurrentMa: 5.4,
    payloadBytes: 20,
    defaultIntervalS: 1,
  },
  thread: {
    name: 'Thread / Matter SED (802.15.4, 2.4 GHz)',
    txCurrentMa: 14.0,
    txDurationMs: 2.8,
    rxAckMs: 4.0,
    rxCurrentMa: 11.5,
    payloadBytes: 48,
    defaultIntervalS: 10,
  },
  lorawan: {
    name: 'LoRaWAN Class A (SF9, 14 dBm)',
    txCurrentMa: 42.0,
    txDurationMs: 205,
    rxAckMs: 36,
    rxCurrentMa: 12.0,
    payloadBytes: 24,
    defaultIntervalS: 300,
  },
};

export function BatteryDutyCycleBleLab() {
  const { reducedMotion } = useSlidePlayback();
  const [profile, setProfile] = useState<RadioProfile>('ble');
  const [batteryMah, setBatteryMah] = useState(220); // CR2032 coin cell
  const [sleepUa, setSleepUa] = useState(2.2);
  const [intervalS, setIntervalS] = useState(5);
  const [cpuWakeMs, setCpuWakeMs] = useState(2.0);
  const [bodEnabled, setBodEnabled] = useState(true);
  const summaryRef = useRef<HTMLDivElement>(null);

  const p = PROFILE_META[profile];
  const cpuCurrentMa = 4.5;
  const bodUa = bodEnabled ? 0.8 : 0;

  // Coulomb calculations over one wake cycle T = intervalS seconds
  const txChargeUc = p.txCurrentMa * p.txDurationMs; // mA * ms = uC
  const rxChargeUc = p.rxCurrentMa * p.rxAckMs;
  const cpuChargeUc = cpuCurrentMa * cpuWakeMs;
  const activeMs = p.txDurationMs + p.rxAckMs + cpuWakeMs;
  const sleepS = Math.max(0.01, intervalS - activeMs / 1000);
  const sleepChargeUc = (sleepUa + bodUa) * sleepS; // uA * s = uC

  const totalCycleUc = txChargeUc + rxChargeUc + cpuChargeUc + sleepChargeUc;
  const avgCurrentUa = totalCycleUc / intervalS; // uC / s = uA

  // Derate nominal capacity to 85% usable before voltage sag hits BOD threshold
  const usableMah = batteryMah * 0.85;
  const lifeHours = (usableMah * 1000) / Math.max(avgCurrentUa, 0.1);
  const lifeYears = lifeHours / (24 * 365.25);
  const radioSharePct = Math.round(((txChargeUc + rxChargeUc) / totalCycleUc) * 100);
  const cpuSharePct = Math.round((cpuChargeUc / totalCycleUc) * 100);
  const sleepSharePct = Math.max(0, 100 - radioSharePct - cpuSharePct);

  useEffect(() => {
    if (reducedMotion || !summaryRef.current) return;
    gsap.fromTo(
      summaryRef.current,
      { opacity: 0.78, scale: 0.99 },
      { opacity: 1, scale: 1, duration: 0.2, ease: 'power2.out' }
    );
  }, [profile, batteryMah, sleepUa, intervalS, cpuWakeMs, bodEnabled, reducedMotion]);

  const handleProfileChange = (next: RadioProfile) => {
    setProfile(next);
    setIntervalS(PROFILE_META[next].defaultIntervalS);
  };

  return (
    <CustomLab
      title="Battery Coulomb Budget & Wireless Duty-Cycle Calculator"
      badge="Interactive Lab"
      actions={
        <button
          type="button"
          className="step-btn"
          onClick={() => {
            setProfile('ble');
            setBatteryMah(220);
            setSleepUa(2.2);
            setIntervalS(5);
            setCpuWakeMs(2.0);
            setBodEnabled(true);
          }}
        >
          <RotateCcw size={13} /> Reset CR2032
        </button>
      }
    >
      <div className="lab-grid-2" style={{ marginBottom: '0.75rem' }}>
        <div className="panel-box">
          <div className="panel-box-title" style={{ textTransform: 'none', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Radio size={13} /> Radio Link Profile
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.5rem' }}>
            {(Object.keys(PROFILE_META) as RadioProfile[]).map((k) => (
              <button
                key={k}
                type="button"
                className={`step-btn ${profile === k ? 'primary' : ''}`}
                onClick={() => handleProfileChange(k)}
              >
                {k === 'ble' ? 'BLE 5.3' : k === 'thread' ? 'Thread/Matter' : 'LoRaWAN SF9'}
              </button>
            ))}
          </div>
          <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
            {p.name} · TX {p.txCurrentMa} mA for {p.txDurationMs} ms · RX {p.rxCurrentMa} mA for {p.rxAckMs} ms
          </div>
        </div>

        <div className="panel-box">
          <div className="panel-box-title" style={{ textTransform: 'none', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <BatteryCharging size={13} /> Cell Capacity & Brown-Out Detector
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.45rem' }}>
            {[
              { label: 'CR2032 (220 mAh)', val: 220 },
              { label: 'ER14250 (1200 mAh)', val: 1200 },
              { label: '18650 (2600 mAh)', val: 2600 },
            ].map((cell) => (
              <button
                key={cell.val}
                type="button"
                className={`step-btn ${batteryMah === cell.val ? 'primary' : ''}`}
                onClick={() => setBatteryMah(cell.val)}
              >
                {cell.label}
              </button>
            ))}
          </div>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.78rem', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={bodEnabled}
              onChange={(e) => setBodEnabled(e.target.checked)}
            />
            <span>Keep Brown-Out Detector (BOD) active in sleep (+0.8 μA safety margin)</span>
          </label>
        </div>
      </div>

      <div className="lab-grid-3" style={{ marginBottom: '0.75rem' }}>
        <div className="panel-box">
          <div className="panel-box-title" style={{ textTransform: 'none' }}>Wake / TX Interval (T)</div>
          <input
            type="range"
            min={1}
            max={600}
            step={1}
            value={intervalS}
            onChange={(e) => setIntervalS(Number(e.target.value))}
            aria-label="Wake interval in seconds"
            style={{ width: '100%' }}
          />
          <div className="mono" style={{ fontSize: '0.82rem', marginTop: 4 }}>
            {intervalS} s ({(intervalS / 60).toFixed(2)} min)
          </div>
        </div>
        <div className="panel-box">
          <div className="panel-box-title" style={{ textTransform: 'none' }}>Deep-Sleep Current (I_sleep)</div>
          <input
            type="range"
            min={0.5}
            max={25}
            step={0.5}
            value={sleepUa}
            onChange={(e) => setSleepUa(Number(e.target.value))}
            aria-label="Deep sleep current in microamps"
            style={{ width: '100%' }}
          />
          <div className="mono" style={{ fontSize: '0.82rem', marginTop: 4 }}>
            {sleepUa.toFixed(1)} μA + {bodUa.toFixed(1)} μA BOD
          </div>
        </div>
        <div className="panel-box">
          <div className="panel-box-title" style={{ textTransform: 'none' }}>CPU Wake Processing</div>
          <input
            type="range"
            min={0.5}
            max={15}
            step={0.5}
            value={cpuWakeMs}
            onChange={(e) => setCpuWakeMs(Number(e.target.value))}
            aria-label="CPU wake duration in milliseconds"
            style={{ width: '100%' }}
          />
          <div className="mono" style={{ fontSize: '0.82rem', marginTop: 4 }}>
            {cpuWakeMs.toFixed(1)} ms @ 4.5 mA
          </div>
        </div>
      </div>

      {/* Stacked Charge Share Bar */}
      <div className="panel-box" style={{ marginBottom: '0.75rem' }}>
        <div className="panel-box-title" style={{ textTransform: 'none' }}>
          Charge Breakdown per Cycle ({totalCycleUc.toFixed(1)} μC total)
        </div>
        <div style={{ display: 'flex', height: 26, borderRadius: 6, overflow: 'hidden', border: '1px solid var(--border)', marginBottom: '0.5rem' }}>
          <div
            style={{
              width: `${radioSharePct}%`,
              background: 'var(--danger)',
              color: '#fff',
              fontSize: '0.72rem',
              fontFamily: 'var(--font-mono)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: reducedMotion ? 'none' : 'width 240ms ease',
            }}
          >
            {radioSharePct >= 10 ? `Radio ${radioSharePct}%` : ''}
          </div>
          <div
            style={{
              width: `${cpuSharePct}%`,
              background: 'var(--warn)',
              color: '#fff',
              fontSize: '0.72rem',
              fontFamily: 'var(--font-mono)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: reducedMotion ? 'none' : 'width 240ms ease',
            }}
          >
            {cpuSharePct >= 10 ? `CPU ${cpuSharePct}%` : ''}
          </div>
          <div
            style={{
              width: `${sleepSharePct}%`,
              background: 'var(--teal)',
              color: '#fff',
              fontSize: '0.72rem',
              fontFamily: 'var(--font-mono)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: reducedMotion ? 'none' : 'width 240ms ease',
            }}
          >
            {sleepSharePct >= 10 ? `Sleep ${sleepSharePct}%` : ''}
          </div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', fontSize: '0.76rem', color: 'var(--text-muted)' }}>
          <span className="mono">TX+RX: {(txChargeUc + rxChargeUc).toFixed(1)} μC</span>
          <span className="mono">CPU: {cpuChargeUc.toFixed(1)} μC</span>
          <span className="mono">Sleep: {sleepChargeUc.toFixed(1)} μC</span>
          <span className="mono">Duty cycle: {((activeMs / (intervalS * 1000)) * 100).toFixed(3)}%</span>
        </div>
      </div>

      <div
        ref={summaryRef}
        className={`lab-banner ${lifeYears >= 3 ? 'lab-banner--ok' : lifeYears >= 1 ? 'lab-banner--warn' : 'lab-banner--danger'}`}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.88rem' }}>
            <Zap size={16} />
            <span>
              Average current: <strong className="mono">{avgCurrentUa.toFixed(2)} μA</strong> · Usable cell (85% derated): <strong className="mono">{usableMah.toFixed(0)} mAh</strong>
            </span>
          </div>
          <div className="mono" style={{ fontSize: '1.05rem', fontWeight: 700 }}>
            Estimated life: {lifeYears >= 1 ? `${lifeYears.toFixed(2)} yr` : `${Math.round(lifeHours / 24)} days`}
          </div>
        </div>
        {!bodEnabled && (
          <div style={{ fontSize: '0.78rem', marginTop: '0.35rem', color: 'var(--danger)' }}>
            Warning: Disabling BOD risks silent SRAM corruption or flash half-write if radio TX current spikes cause voltage sag below V_min.
          </div>
        )}
      </div>
    </CustomLab>
  );
}
