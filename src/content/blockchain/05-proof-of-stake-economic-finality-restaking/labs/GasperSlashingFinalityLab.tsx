import { useMemo, useState } from 'react';
import { Flame, RotateCcw, ShieldAlert, ShieldCheck } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

export function GasperSlashingFinalityLab() {
  const { reducedMotion } = useSlidePlayback();
  const [onlinePct, setOnlinePct] = useState(55); // initial online stake % during partition
  const [epochsOffline, setEpochsOffline] = useState(120); // epochs elapsed during leak
  const [slashedPct, setSlashedPct] = useState(15); // fraction of validators equivocating

  // Ethereum inactivity leak model (simplified quadratic drain matching spec order of magnitude)
  // Inactivity penalty grows linearly per epoch, so cumulative drain scales ~k * d^2 where k ≈ 1 / (2^26)
  // Here we normalize so that ~400-800 epochs drain a huge fraction, illustrating the exact recovery curve.
  const sim = useMemo(() => {
    const k = 0.000018; // scaled leak constant for interactive visibility (~0-200 epochs)
    const points: Array<{ epoch: number; offlineShare: number; onlineEffectivePct: number; finalized: boolean }> = [];
    let onlineStake = onlinePct;
    let offlineStake = 100 - onlinePct;
    let finalizedAt: number | null = onlinePct >= 66.67 ? 0 : null;

    for (let e = 0; e <= 220; e += 10) {
      const total = onlineStake + offlineStake;
      const effOnline = (onlineStake / Math.max(0.01, total)) * 100;
      if (finalizedAt === null && effOnline >= 66.67) finalizedAt = e;
      points.push({
        epoch: e,
        offlineShare: offlineStake,
        onlineEffectivePct: effOnline,
        finalized: effOnline >= 66.67,
      });
      // Advance 10 epochs of quadratic leak on offline validators
      const drainFactor = Math.exp(-k * Math.pow(e + 5, 1.5) * 2.2);
      offlineStake = Math.max(1, (100 - onlinePct) * drainFactor);
    }

    const cur = points.find((p) => p.epoch >= epochsOffline) ?? points[points.length - 1];
    // Correlation penalty: min(100%, 3 * slashedPct%)
    const corrPenaltyPct = Math.min(100, slashedPct * 3);
    const slashedEthPer32 = (32 * corrPenaltyPct) / 100;
    const isFinalityBroken = slashedPct >= 33.4;

    return { points, cur, finalizedAt, corrPenaltyPct, slashedEthPer32, isFinalityBroken };
  }, [onlinePct, epochsOffline, slashedPct]);

  return (
    <CustomLab
      title="Gasper Finality, Inactivity Leak & Slashing Lab"
      badge="Interactive Lab"
      actions={
        <button
          type="button"
          className="step-btn"
          onClick={() => {
            setOnlinePct(55);
            setEpochsOffline(120);
            setSlashedPct(15);
          }}
        >
          <RotateCcw size={13} /> Reset
        </button>
      }
    >
      <div className={`lab-banner ${sim.isFinalityBroken ? 'lab-banner--danger' : sim.cur.finalized ? 'lab-banner--ok' : 'lab-banner--warn'}`}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.84rem' }}>
          {sim.cur.finalized ? <ShieldCheck size={16} color="var(--ok)" /> : <ShieldAlert size={16} color="var(--warn)" />}
          <span>
            At epoch <strong>{epochsOffline}</strong>: online effective stake ={' '}
            <strong className="mono">{sim.cur.onlineEffectivePct.toFixed(1)}%</strong> ({sim.cur.finalized ? 'Finality RESTORED (≥ 66.7%)' : 'No Finality (< 66.7%)'}) ·
            Correlation slash penalty: <strong className="mono">{sim.corrPenaltyPct.toFixed(0)}%</strong> ({sim.slashedEthPer32.toFixed(1)} / 32 ETH)
          </span>
        </div>
      </div>

      <div className="lab-grid-2">
        <div className="panel-box" style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', marginBottom: 0 }}>
            <Flame size={13} /> Inactivity Leak Recovery Curve
          </div>
          <svg viewBox="0 0 420 165" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Online effective stake growing past 66.7 percent during inactivity leak">
            <line x1="40" y1="138" x2="395" y2="138" stroke="var(--border-strong)" strokeWidth="1" />
            <line x1="40" y1="16" x2="40" y2="138" stroke="var(--border-strong)" strokeWidth="1" />

            {/* 2/3 supermajority line */}
            <line x1="40" y1={138 - (66.67 / 100) * 120} x2="395" y2={138 - (66.67 / 100) * 120} stroke="var(--ok)" strokeWidth="1.5" strokeDasharray="5 4" />
            <text x="392" y={134 - (66.67 / 100) * 120} textAnchor="end" fontSize="9" fill="var(--ok)" fontWeight="700">
              66.7% Finality Threshold
            </text>

            <polyline
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2.3"
              points={sim.points
                .map((pt) => `${40 + (pt.epoch / 220) * 355},${138 - (pt.onlineEffectivePct / 100) * 120}`)
                .join(' ')}
            />

            <circle
              cx={40 + (Math.min(220, epochsOffline) / 220) * 355}
              cy={138 - (sim.cur.onlineEffectivePct / 100) * 120}
              r={5}
              fill={sim.cur.finalized ? 'var(--ok)' : 'var(--warn)'}
              stroke="var(--bg-elevated)"
              strokeWidth="1.5"
              style={{ transition: reducedMotion ? 'none' : 'all 180ms ease' }}
            />
            <text x="36" y="22" textAnchor="end" fontSize="9" fill="var(--text-faint)" fontFamily="var(--font-mono)">100%</text>
            <text x="36" y="140" textAnchor="end" fontSize="9" fill="var(--text-faint)" fontFamily="var(--font-mono)">0%</text>
            <text x="40" y="153" textAnchor="middle" fontSize="9" fill="var(--text-faint)" fontFamily="var(--font-mono)">0</text>
            <text x="217" y="153" textAnchor="middle" fontSize="9" fill="var(--text-faint)" fontFamily="var(--font-mono)">110 ep</text>
            <text x="395" y="153" textAnchor="middle" fontSize="9" fill="var(--text-faint)" fontFamily="var(--font-mono)">220 ep</text>
          </svg>

          <label className="slider-control">
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem' }}>
              <span>Initial online partition stake</span>
              <strong className="mono">{onlinePct}%</strong>
            </div>
            <input type="range" min={25} max={75} step={1} value={onlinePct} onChange={(e) => setOnlinePct(Number(e.target.value))} />
          </label>
          <label className="slider-control">
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem' }}>
              <span>Inspect epoch after partition</span>
              <strong className="mono">Epoch {epochsOffline}</strong>
            </div>
            <input type="range" min={0} max={220} step={10} value={epochsOffline} onChange={(e) => setEpochsOffline(Number(e.target.value))} />
          </label>
        </div>

        <div className="panel-box" style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          <div className="panel-box-title" style={{ marginBottom: 0 }}>
            Correlated Slashing &amp; Finality Comparison
          </div>

          <label className="slider-control">
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem' }}>
              <span>Validators slashed in 36-day window</span>
              <strong className="mono">{slashedPct}% of total stake</strong>
            </div>
            <input type="range" min={1} max={40} step={1} value={slashedPct} onChange={(e) => setSlashedPct(Number(e.target.value))} />
          </label>

          <div style={{ border: `1px solid ${sim.isFinalityBroken ? 'var(--danger-border)' : 'var(--border)'}`, background: sim.isFinalityBroken ? 'var(--danger-soft)' : 'var(--bg-subtle)', borderRadius: 'var(--radius-sm)', padding: '0.6rem 0.75rem', fontSize: '0.8rem' }}>
            <div className="kv-row">
              <span>Correlation factor (<code className="mono">min(1, 3 × S/T)</code>)</span>
              <strong className="mono">{sim.corrPenaltyPct.toFixed(0)}%</strong>
            </div>
            <div className="kv-row">
              <span>Loss per 32 ETH validator</span>
              <strong className="mono" style={{ color: sim.corrPenaltyPct >= 50 ? 'var(--danger)' : 'var(--warn)' }}>
                {sim.slashedEthPer32.toFixed(1)} ETH
              </strong>
            </div>
            <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
              {sim.isFinalityBroken
                ? 'At ≥ 33.4% equivocation, Accountable Safety guarantees attackers lose 100% of their stake if they force two conflicting finalized checkpoints.'
                : 'A lone accidental double-sign loses ~1%–3% (initial + light correlation). Coordinated cartels lose up to 100%.'}
            </div>
          </div>

          <div className="kv-list" style={{ fontSize: '0.77rem' }}>
            <div className="kv-row">
              <span style={{ color: 'var(--text-muted)' }}>Gasper (2-epoch finality)</span>
              <span className="mono">~12.8 min (64 slots)</span>
            </div>
            <div className="kv-row">
              <span style={{ color: 'var(--text-muted)' }}>Single-Slot Finality (3SF)</span>
              <span className="mono">~12 s (1 slot target)</span>
            </div>
            <div className="kv-row">
              <span style={{ color: 'var(--text-muted)' }}>CometBFT (2-round BFT)</span>
              <span className="mono">~1–6 s</span>
            </div>
            <div className="kv-row">
              <span style={{ color: 'var(--text-muted)' }}>Mysticeti (DAG-BFT, Sui)</span>
              <span className="mono">~0.4–0.5 s (3 msg rounds)</span>
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
