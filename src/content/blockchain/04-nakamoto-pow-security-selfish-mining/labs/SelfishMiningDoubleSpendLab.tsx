import { useMemo, useState } from 'react';
import { AlertTriangle, RotateCcw, Shield, TrendingUp } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

// Exact Satoshi/Nakamoto double-spend catch-up probability for attacker share q and z confirmations
function nakamotoDoubleSpendProb(q: number, z: number): number {
  const p = 1 - q;
  if (q >= p) return 1;
  const lambda = z * (q / p);
  let sum = 1;
  for (let k = 0; k <= z; k++) {
    let poisson = Math.exp(-lambda);
    for (let i = 1; i <= k; i++) poisson *= lambda / i;
    sum -= poisson * (1 - Math.pow(q / p, z - k));
  }
  return Math.max(0, Math.min(1, sum));
}

// Eyal-Sirer exact relative revenue formula for selfish mining (Eq. 8)
function selfishRevenue(alpha: number, gamma: number): number {
  if (alpha >= 0.5) return 1;
  const oneMinusA = 1 - alpha;
  const num =
    alpha * Math.pow(oneMinusA, 2) * (4 * alpha + gamma * (1 - 2 * alpha)) -
    Math.pow(alpha, 3);
  const den = 1 - alpha * (1 + (2 - alpha) * alpha);
  return Math.max(0, Math.min(1, num / den));
}

export function SelfishMiningDoubleSpendLab() {
  const { reducedMotion } = useSlidePlayback();
  const [alpha, setAlpha] = useState(0.28); // attacker hash share
  const [gamma, setGamma] = useState(0.5); // network connectivity fraction
  const [z, setZ] = useState(6); // confirmations

  const stats = useMemo(() => {
    const dsProb = nakamotoDoubleSpendProb(alpha, z);
    const rSelfish = selfishRevenue(alpha, gamma);
    const threshold = (1 - gamma) / (3 - 2 * gamma);
    const profitable = alpha > threshold;
    const edgePct = (rSelfish - alpha) * 100;

    // Sample curve for selfish revenue vs honest alpha
    const curve = Array.from({ length: 24 }, (_, i) => {
      const a = 0.02 + i * 0.02;
      return { a, honest: a, selfish: selfishRevenue(a, gamma) };
    });

    // Double-spend decay curve for z = 1..12
    const dsCurve = Array.from({ length: 12 }, (_, i) => ({
      z: i + 1,
      prob: nakamotoDoubleSpendProb(alpha, i + 1),
    }));

    return { dsProb, rSelfish, threshold, profitable, edgePct, curve, dsCurve };
  }, [alpha, gamma, z]);

  return (
    <CustomLab
      title="Selfish Mining & Double-Spend Markov Lab"
      badge="Interactive Lab"
      actions={
        <button
          type="button"
          className="step-btn"
          onClick={() => {
            setAlpha(0.28);
            setGamma(0.5);
            setZ(6);
          }}
        >
          <RotateCcw size={13} /> Reset
        </button>
      }
    >
      <div className={`lab-banner ${stats.profitable ? 'lab-banner--danger' : stats.dsProb > 0.05 ? 'lab-banner--warn' : 'lab-banner--ok'}`}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.84rem' }}>
          {stats.profitable ? <AlertTriangle size={16} color="var(--danger)" /> : <Shield size={16} color="var(--ok)" />}
          <span>
            Attacker share <strong className="mono">α = {(alpha * 100).toFixed(0)}%</strong>, connectivity <strong className="mono">γ = {gamma.toFixed(2)}</strong>:{' '}
            Selfish revenue = <strong className="mono">{(stats.rSelfish * 100).toFixed(1)}%</strong> ({stats.edgePct >= 0 ? '+' : ''}
            {stats.edgePct.toFixed(1)}% vs honest) · Threshold <strong className="mono">{(stats.threshold * 100).toFixed(1)}%</strong>
          </span>
        </div>
      </div>

      <div className="lab-grid-2">
        <div className="panel-box" style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', marginBottom: 0 }}>
            <TrendingUp size={13} /> Eyal–Sirer Revenue vs. Honest Mining
          </div>
          <svg viewBox="0 0 420 175" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Selfish mining relative revenue curve compared to honest mining">
            <line x1="40" y1="145" x2="395" y2="145" stroke="var(--border-strong)" strokeWidth="1" />
            <line x1="40" y1="18" x2="40" y2="145" stroke="var(--border-strong)" strokeWidth="1" />
            <text x="36" y="24" textAnchor="end" fontSize="9" fill="var(--text-faint)" fontFamily="var(--font-mono)">100%</text>
            <text x="36" y="85" textAnchor="end" fontSize="9" fill="var(--text-faint)" fontFamily="var(--font-mono)">50%</text>
            <text x="36" y="148" textAnchor="end" fontSize="9" fill="var(--text-faint)" fontFamily="var(--font-mono)">0%</text>
            <text x="40" y="160" textAnchor="middle" fontSize="9" fill="var(--text-faint)" fontFamily="var(--font-mono)">0%</text>
            <text x="217" y="160" textAnchor="middle" fontSize="9" fill="var(--text-faint)" fontFamily="var(--font-mono)">25%</text>
            <text x="395" y="160" textAnchor="middle" fontSize="9" fill="var(--text-faint)" fontFamily="var(--font-mono)">50% α</text>

            {/* Honest diagonal */}
            <line x1="40" y1="145" x2="395" y2="81.5" stroke="var(--text-faint)" strokeWidth="1.5" strokeDasharray="4 4" />

            {/* Threshold vertical marker */}
            <line
              x1={40 + (stats.threshold / 0.5) * 355}
              y1="18"
              x2={40 + (stats.threshold / 0.5) * 355}
              y2="145"
              stroke="var(--warn)"
              strokeWidth="1.3"
              strokeDasharray="3 3"
            />

            {/* Selfish curve */}
            <polyline
              fill="none"
              stroke="var(--danger)"
              strokeWidth="2.3"
              points={stats.curve
                .map((pt) => `${40 + (pt.a / 0.5) * 355},${145 - pt.selfish * 127}`)
                .join(' ')}
            />

            {/* Current operating point */}
            <circle
              cx={40 + (Math.min(0.49, alpha) / 0.5) * 355}
              cy={145 - stats.rSelfish * 127}
              r={5}
              fill={stats.profitable ? 'var(--danger)' : 'var(--ok)'}
              stroke="var(--bg-elevated)"
              strokeWidth="1.5"
              style={{ transition: reducedMotion ? 'none' : 'all 180ms ease' }}
            />
            <text x="50" y="30" fontSize="9" fill="var(--danger)" fontWeight="700">— Selfish mining revenue (R_pool)</text>
            <text x="50" y="42" fontSize="9" fill="var(--text-muted)">-- Honest baseline (α) · vertical = threshold</text>
          </svg>

          <label className="slider-control">
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem' }}>
              <span>Attacker hash share (α / q)</span>
              <strong className="mono">{(alpha * 100).toFixed(0)}%</strong>
            </div>
            <input type="range" min={0.05} max={0.48} step={0.01} value={alpha} onChange={(e) => setAlpha(Number(e.target.value))} />
          </label>
          <label className="slider-control">
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem' }}>
              <span>Honest tie-breaking ratio toward attacker (γ)</span>
              <strong className="mono">{gamma.toFixed(2)}</strong>
            </div>
            <input type="range" min={0} max={1} step={0.05} value={gamma} onChange={(e) => setGamma(Number(e.target.value))} />
          </label>
        </div>

        <div className="panel-box" style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          <div className="panel-box-title" style={{ marginBottom: 0 }}>
            Double-Spend Catch-Up Probability (z Confirmations)
          </div>

          <label className="slider-control">
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem' }}>
              <span>Wait confirmations (z)</span>
              <strong className="mono">{z} blocks</strong>
            </div>
            <input type="range" min={1} max={12} step={1} value={z} onChange={(e) => setZ(Number(e.target.value))} />
          </label>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.28rem' }}>
            {stats.dsCurve.slice(0, 8).map((row) => {
              const isCur = row.z === z;
              const pct = row.prob * 100;
              return (
                <div key={row.z} style={{ display: 'grid', gridTemplateColumns: '44px minmax(0, 1fr) 54px', alignItems: 'center', gap: '0.4rem', fontSize: '0.75rem' }}>
                  <span className="mono" style={{ fontWeight: isCur ? 700 : 500, color: isCur ? 'var(--accent)' : 'var(--text-muted)' }}>
                    z = {row.z}
                  </span>
                  <div style={{ height: 9, borderRadius: 99, background: 'var(--bg-muted)', overflow: 'hidden' }}>
                    <div
                      style={{
                        height: '100%',
                        width: `${Math.max(1, pct)}%`,
                        background: pct > 10 ? 'var(--danger)' : pct > 1 ? 'var(--warn)' : 'var(--ok)',
                        transition: reducedMotion ? 'none' : 'width 180ms ease',
                      }}
                    />
                  </div>
                  <span className="mono" style={{ textAlign: 'right', fontWeight: isCur ? 700 : 500 }}>
                    {pct < 0.01 ? '<0.01%' : `${pct.toFixed(2)}%`}
                  </span>
                </div>
              );
            })}
          </div>

          <div style={{ borderTop: '1px solid var(--border)', paddingTop: '0.5rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
            At <strong className="mono">q = {(alpha * 100).toFixed(0)}%</strong> and <strong className="mono">z = {z}</strong>, exact catch-up probability is{' '}
            <strong className="mono" style={{ color: stats.dsProb > 0.05 ? 'var(--danger)' : 'var(--ok)' }}>
              {(stats.dsProb * 100).toFixed(3)}%
            </strong>. Setting <strong className="mono">γ = 0.5</strong> (random tie-breaking) lowers the selfish-mining profitability threshold from 33.3% down to <strong>25.0%</strong>.
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
