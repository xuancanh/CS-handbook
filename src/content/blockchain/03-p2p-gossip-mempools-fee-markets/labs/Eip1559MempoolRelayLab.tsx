import { useMemo, useState } from 'react';
import { Activity, Flame, Radio, RotateCcw } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

export function Eip1559MempoolRelayLab() {
  const { reducedMotion } = useSlidePlayback();
  const [demandRatio, setDemandRatio] = useState(1.6); // gas demand relative to target (15M)
  const [startBaseFee, setStartBaseFee] = useState(20); // Gwei
  const [burstBlocks, setBurstBlocks] = useState(8);
  const [propDelaySec, setPropDelaySec] = useState(1.8); // d seconds
  const [blockIntervalSec, setBlockIntervalSec] = useState(12); // T seconds

  // Simulate 16 blocks of EIP-1559 base fee updates (g* = 15M, max = 30M, delta_max = 12.5%)
  const sim = useMemo(() => {
    const blocks: Array<{ n: number; gasM: number; baseFee: number; burnedEth: number }> = [];
    let bf = startBaseFee;
    let totalBurned = 0;
    for (let i = 1; i <= 16; i++) {
      const target = 15;
      const ratio = i <= burstBlocks ? demandRatio : 0.8;
      const gasM = Math.min(30, Math.max(0, target * ratio));
      const burnedEth = (gasM * 1e6 * bf) / 1e9;
      totalBurned += burnedEth;
      blocks.push({ n: i, gasM, baseFee: bf, burnedEth });
      const delta = (gasM - target) / target;
      bf = Math.max(1, bf * (1 + delta / 8));
    }
    const maxBf = Math.max(...blocks.map((b) => b.baseFee), startBaseFee * 1.2);
    return { blocks, maxBf, totalBurned, peakBf: Math.max(...blocks.map((b) => b.baseFee)) };
  }, [demandRatio, startBaseFee, burstBlocks]);

  // Orphan rate physics: p_orphan = 1 - e^{-d / T}
  const orphanStats = useMemo(() => {
    const pOrphan = 1 - Math.exp(-propDelaySec / Math.max(0.5, blockIntervalSec));
    const honestMinEff = 1 - pOrphan;
    const compactSavedPct = 97.2; // BIP-152 ~97% bandwidth savings on mempool hits
    const rawMs = propDelaySec * 1000;
    const compactMs = rawMs * 0.14;
    const pCompact = 1 - Math.exp(-(compactMs / 1000) / Math.max(0.5, blockIntervalSec));
    return { pOrphan, pCompact, honestMinEff, compactSavedPct };
  }, [propDelaySec, blockIntervalSec]);

  return (
    <CustomLab
      title="EIP-1559 Base Fee & Orphan-Rate Delay Lab"
      badge="Interactive Lab"
      actions={
        <button
          type="button"
          className="step-btn"
          onClick={() => {
            setDemandRatio(1.6);
            setStartBaseFee(20);
            setBurstBlocks(8);
            setPropDelaySec(1.8);
            setBlockIntervalSec(12);
          }}
        >
          <RotateCcw size={13} /> Reset
        </button>
      }
    >
      <div className={`lab-banner ${orphanStats.pOrphan > 0.2 ? 'lab-banner--danger' : sim.peakBf > 60 ? 'lab-banner--warn' : 'lab-banner--ok'}`}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.84rem' }}>
          <Flame size={16} color="var(--warn)" />
          <span>
            Peak Base Fee: <strong className="mono">{sim.peakBf.toFixed(1)} Gwei</strong> · Total burned:{' '}
            <strong className="mono">{sim.totalBurned.toFixed(2)} ETH</strong> · Raw Orphan Rate:{' '}
            <strong className="mono" style={{ color: orphanStats.pOrphan > 0.15 ? 'var(--danger)' : 'var(--ok)' }}>
              {(orphanStats.pOrphan * 100).toFixed(1)}%
            </strong>{' '}
            (Compact Blocks: <strong className="mono">{(orphanStats.pCompact * 100).toFixed(2)}%</strong>)
          </span>
        </div>
      </div>

      <div className="lab-grid-2">
        <div className="panel-box" style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', marginBottom: 0 }}>
            <Activity size={13} /> EIP-1559 Base Fee Controller (16-Block Burst)
          </div>

          <svg viewBox="0 0 420 155" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="EIP-1559 base fee curve over 16 blocks">
            <line x1="36" y1="125" x2="405" y2="125" stroke="var(--border-strong)" strokeWidth="1" />
            <line x1="36" y1="16" x2="36" y2="125" stroke="var(--border-strong)" strokeWidth="1" />
            <text x="32" y="20" textAnchor="end" fontSize="9" fill="var(--text-faint)" fontFamily="var(--font-mono)">
              {Math.ceil(sim.maxBf)}
            </text>
            <text x="32" y="128" textAnchor="end" fontSize="9" fill="var(--text-faint)" fontFamily="var(--font-mono)">
              0
            </text>

            {sim.blocks.map((b, i) => {
              const x = 44 + i * 22.5;
              const barH = (b.gasM / 30) * 90;
              const isFull = b.gasM > 15;
              return (
                <rect
                  key={`g-${b.n}`}
                  x={x - 6}
                  y={125 - barH}
                  width={12}
                  height={barH}
                  rx={2}
                  fill={isFull ? 'var(--warn-soft)' : 'var(--teal-soft)'}
                  stroke={isFull ? 'var(--warn-border)' : 'var(--teal-border)'}
                  style={{ transition: reducedMotion ? 'none' : 'height 180ms ease, y 180ms ease' }}
                />
              );
            })}

            <polyline
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2.2"
              points={sim.blocks
                .map((b, i) => {
                  const x = 44 + i * 22.5;
                  const y = 125 - (b.baseFee / sim.maxBf) * 102;
                  return `${x},${y}`;
                })
                .join(' ')}
            />
            {sim.blocks.map((b, i) => {
              const x = 44 + i * 22.5;
              const y = 125 - (b.baseFee / sim.maxBf) * 102;
              return <circle key={`c-${b.n}`} cx={x} cy={y} r={3} fill="var(--accent)" />;
            })}

            <text x="44" y="141" fontSize="9" fill="var(--text-muted)">
              Blue line: Base Fee (Gwei) · Bars: Gas used (amber &gt; 15M target, teal ≤ 15M)
            </text>
          </svg>

          <label className="slider-control">
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem' }}>
              <span>Burst demand (× 15M gas target)</span>
              <strong className="mono">{demandRatio.toFixed(1)}× ({Math.min(30, demandRatio * 15).toFixed(0)}M gas)</strong>
            </div>
            <input type="range" min={0.4} max={2.0} step={0.1} value={demandRatio} onChange={(e) => setDemandRatio(Number(e.target.value))} />
          </label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.6rem' }}>
            <label className="slider-control">
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.76rem' }}>
                <span>Initial base fee</span>
                <strong className="mono">{startBaseFee} Gwei</strong>
              </div>
              <input type="range" min={5} max={80} step={5} value={startBaseFee} onChange={(e) => setStartBaseFee(Number(e.target.value))} />
            </label>
            <label className="slider-control">
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.76rem' }}>
                <span>Burst length</span>
                <strong className="mono">{burstBlocks} blocks</strong>
              </div>
              <input type="range" min={2} max={14} step={1} value={burstBlocks} onChange={(e) => setBurstBlocks(Number(e.target.value))} />
            </label>
          </div>
        </div>

        <div className="panel-box" style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', marginBottom: 0 }}>
            <Radio size={13} /> Compact Blocks (BIP-152) &amp; Orphan-Rate Physics
          </div>

          <label className="slider-control">
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem' }}>
              <span>Block propagation delay d (full block)</span>
              <strong className="mono">{propDelaySec.toFixed(1)} s</strong>
            </div>
            <input type="range" min={0.2} max={8.0} step={0.2} value={propDelaySec} onChange={(e) => setPropDelaySec(Number(e.target.value))} />
          </label>
          <label className="slider-control">
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem' }}>
              <span>Mean block interval T</span>
              <strong className="mono">{blockIntervalSec} s</strong>
            </div>
            <input type="range" min={2} max={60} step={1} value={blockIntervalSec} onChange={(e) => setBlockIntervalSec(Number(e.target.value))} />
          </label>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.5rem', marginTop: '0.25rem' }}>
            <div style={{ border: '1px solid var(--danger-border)', background: 'var(--danger-soft)', borderRadius: 'var(--radius-sm)', padding: '0.55rem' }}>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Full-Block Orphan Rate</div>
              <div className="mono" style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--danger)' }}>
                {(orphanStats.pOrphan * 100).toFixed(1)}%
              </div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>1 − exp(−d / T)</div>
            </div>
            <div style={{ border: '1px solid var(--ok-border)', background: 'var(--ok-soft)', borderRadius: 'var(--radius-sm)', padding: '0.55rem' }}>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>BIP-152 Compact Relay</div>
              <div className="mono" style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--ok)' }}>
                {(orphanStats.pCompact * 100).toFixed(2)}%
              </div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>~{orphanStats.compactSavedPct}% less wire data</div>
            </div>
          </div>

          <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', padding: '0.55rem 0.7rem', background: 'var(--bg-subtle)' }}>
            <strong>Why mempool sync matters:</strong> When a peer already holds the transactions referenced by 6-byte SipHash short IDs, relay latency drops ~7×. If your node runs strict/divergent mempool eviction rules, <code className="mono">getblocktxn</code> round-trips fire and erase the speedup.
          </div>

          <div className="kv-list" style={{ fontSize: '0.76rem' }}>
            <div className="kv-row">
              <span style={{ color: 'var(--text-muted)' }}>Honest mining efficiency (1 − P_orphan)</span>
              <span className="mono">{(orphanStats.honestMinEff * 100).toFixed(1)}%</span>
            </div>
            <div className="kv-row">
              <span style={{ color: 'var(--text-muted)' }}>Multiplier per full 30M block</span>
              <span className="mono">×1.125 (+12.5%)</span>
            </div>
            <div className="kv-row">
              <span style={{ color: 'var(--text-muted)' }}>6 full blocks growth</span>
              <span className="mono">×{(Math.pow(1.125, 6)).toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
