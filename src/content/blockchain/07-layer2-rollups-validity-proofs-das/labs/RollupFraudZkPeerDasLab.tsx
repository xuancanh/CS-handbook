import { useMemo, useState } from 'react';
import { Binary, Coins, Grid3X3, RotateCcw, Search } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'bisect' | 'das' | 'cost';

const TRACE_LEN = 1024;
const BUG_STEP = 683;

function hashLike(idx: number, honest: boolean): string {
  const base = ((idx * 2654435761) >>> 0).toString(16).padStart(8, '0');
  if (!honest && idx >= BUG_STEP) {
    return (((idx * 2654435761) ^ 0xdeadbeef) >>> 0).toString(16).padStart(8, '0');
  }
  return base;
}

export function RollupFraudZkPeerDasLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('bisect');

  // Bisection state
  const [lo, setLo] = useState(0);
  const [hi, setHi] = useState(TRACE_LEN);
  const [rounds, setRounds] = useState(0);
  const [history, setHistory] = useState<string[]>([
    `Start: interval [0, ${TRACE_LEN}] · roots agree at 0, diverge at ${TRACE_LEN}`,
  ]);

  // DAS state
  const [withheldPct, setWithheldPct] = useState(50);
  const [samples, setSamples] = useState(16);
  const [seed, setSeed] = useState(1);

  // Cost model state
  const [batchSize, setBatchSize] = useState(500);
  const [blobGwei, setBlobGwei] = useState(1);
  const [calldataGwei, setCalldataGwei] = useState(15);
  const [ethPrice, setEthPrice] = useState(3000);
  const [proveUsd, setProveUsd] = useState(25);

  const stepBisect = () => {
    if (hi - lo <= 1) return;
    const mid = Math.floor((lo + hi) / 2);
    const honestMid = hashLike(mid, true);
    const badMid = hashLike(mid, false);
    if (honestMid === badMid) {
      setLo(mid);
      setHistory((h) => [
        ...h,
        `Round ${rounds + 1}: mid=${mid} AGREES (${honestMid.slice(0, 6)}…) → narrow to [${mid}, ${hi}]`,
      ]);
    } else {
      setHi(mid);
      setHistory((h) => [
        ...h,
        `Round ${rounds + 1}: mid=${mid} DIFFERS (${honestMid.slice(0, 6)} ≠ ${badMid.slice(0, 6)}) → narrow to [${lo}, ${mid}]`,
      ]);
    }
    setRounds((r) => r + 1);
  };

  const resetBisect = () => {
    setLo(0);
    setHi(TRACE_LEN);
    setRounds(0);
    setHistory([`Start: interval [0, ${TRACE_LEN}] · roots agree at 0, diverge at ${TRACE_LEN}`]);
  };

  const dasGrid = useMemo(() => {
    const totalCells = 64; // 8x8 visual slice of 2D RS extended matrix
    const withheldCount = Math.round((totalCells * withheldPct) / 100);
    const withheld = new Set<number>();
    let x = seed * 1103515245 + 12345;
    while (withheld.size < withheldCount) {
      x = (x * 1664525 + 1013904223) >>> 0;
      withheld.add(x % totalCells);
    }
    const sampled = new Set<number>();
    let y = (seed + 7) * 2246822519 + 3266489917;
    while (sampled.size < Math.min(samples, totalCells)) {
      y = (y * 1664525 + 1013904223) >>> 0;
      sampled.add(y % totalCells);
    }
    let caught = 0;
    for (const s of sampled) {
      if (withheld.has(s)) caught++;
    }
    const missProb = Math.pow(1 - withheldPct / 100, samples);
    return { totalCells, withheld, sampled, caught, missProb };
  }, [withheldPct, samples, seed]);

  const costStats = useMemo(() => {
    const bytesPerTx = 120;
    const totalBytes = batchSize * bytesPerTx;
    // Calldata: ~14 gas/byte average
    const calldataEth = (totalBytes * 14 * calldataGwei) / 1e9;
    const calldataUsdPerTx = (calldataEth * ethPrice) / batchSize;
    // Blob: 1 gas/byte (131072 gas per 128 KiB blob)
    const blobEth = (totalBytes * 1 * blobGwei) / 1e9;
    const blobUsdPerTx = (blobEth * ethPrice) / batchSize;
    const zkUsdPerTx = blobUsdPerTx + proveUsd / batchSize;
    return { totalBytes, calldataUsdPerTx, blobUsdPerTx, zkUsdPerTx };
  }, [batchSize, blobGwei, calldataGwei, ethPrice, proveUsd]);

  return (
    <CustomLab
      title="Bisection Fraud Proofs · PeerDAS Sampling · Rollup Cost Lab"
      badge="Interactive Lab"
      actions={
        <div className="prim-controls">
          <button type="button" className={`step-btn ${tab === 'bisect' ? 'active' : ''}`} onClick={() => setTab('bisect')}>
            <Search size={13} /> Bisection Game
          </button>
          <button type="button" className={`step-btn ${tab === 'das' ? 'active' : ''}`} onClick={() => setTab('das')}>
            <Grid3X3 size={13} /> PeerDAS Sampling
          </button>
          <button type="button" className={`step-btn ${tab === 'cost' ? 'active' : ''}`} onClick={() => setTab('cost')}>
            <Coins size={13} /> L1 Cost Model
          </button>
        </div>
      }
    >
      {tab === 'bisect' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
              Planted invalid opcode at step <strong className="mono" style={{ color: 'var(--danger)' }}>#{BUG_STEP}</strong> of {TRACE_LEN} (worst-case <strong>log₂({TRACE_LEN}) = 10</strong> rounds).
            </div>
            <div className="prim-controls">
              <button type="button" className="step-btn" onClick={resetBisect}>
                <RotateCcw size={13} /> Reset
              </button>
              <button type="button" className="step-btn primary" disabled={hi - lo <= 1} onClick={stepBisect}>
                <Binary size={13} /> Bisect Next Round
              </button>
            </div>
          </div>

          <div className="panel-box">
            <div className="panel-box-title">Contested Execution Trace Interval [{lo}, {hi}] — Width: {hi - lo} steps</div>
            <div style={{ position: 'relative', height: 28, borderRadius: 6, background: 'var(--bg-muted)', overflow: 'hidden', border: '1px solid var(--border-strong)' }}>
              <div
                style={{
                  position: 'absolute',
                  left: `${(lo / TRACE_LEN) * 100}%`,
                  width: `${Math.max(1, ((hi - lo) / TRACE_LEN) * 100)}%`,
                  top: 0,
                  bottom: 0,
                  background: hi - lo <= 1 ? 'var(--ok-soft)' : 'var(--warn-soft)',
                  borderLeft: `2px solid ${hi - lo <= 1 ? 'var(--ok)' : 'var(--warn)'}`,
                  borderRight: `2px solid ${hi - lo <= 1 ? 'var(--ok)' : 'var(--warn)'}`,
                  transition: reducedMotion ? 'none' : 'all 0.22s ease',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  left: `${(BUG_STEP / TRACE_LEN) * 100}%`,
                  top: 0,
                  bottom: 0,
                  width: 3,
                  background: 'var(--danger)',
                }}
                title={`Planted bug at step ${BUG_STEP}`}
              />
            </div>
            <div className="mono" style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.73rem', color: 'var(--text-muted)', marginTop: 4 }}>
              <span>0</span><span>256</span><span>512</span><span>768</span><span>{TRACE_LEN}</span>
            </div>
            {hi - lo <= 1 && (
              <div className="lab-banner--ok" style={{ marginTop: '0.75rem', padding: '0.55rem 0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--ok-border)', fontSize: '0.83rem' }}>
                <strong>One-Step Proof Ready!</strong> Disagreement isolated to transition <code>{lo} → {hi}</code> in just <strong>{rounds} rounds</strong>. L1 executes <em>1 single instruction</em> instead of all {TRACE_LEN} steps!
              </div>
            )}
          </div>

          <div className="panel-box">
            <div className="panel-box-title">Round Log ({rounds} / 10)</div>
            <div className="mono" style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', fontSize: '0.77rem', maxHeight: 160, overflowY: 'auto' }}>
              {history.map((line, i) => (
                <div key={i} style={{ color: i === history.length - 1 ? 'var(--accent)' : 'var(--text-secondary)' }}>{line}</div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'das' && (
        <div className="lab-grid-2">
          <div className="panel-box">
            <div className="panel-box-title">8×8 Extended 2D Reed-Solomon Matrix Slice</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, minmax(0, 1fr))', gap: 4 }}>
              {Array.from({ length: dasGrid.totalCells }, (_, idx) => {
                const isWithheld = dasGrid.withheld.has(idx);
                const isSampled = dasGrid.sampled.has(idx);
                let bg = 'var(--bg-subtle)';
                let bd = 'var(--border)';
                let txt = '';
                if (isWithheld && isSampled) {
                  bg = 'var(--danger)';
                  bd = 'var(--danger)';
                  txt = '!';
                } else if (isWithheld) {
                  bg = 'var(--danger-soft)';
                  bd = 'var(--danger-border)';
                } else if (isSampled) {
                  bg = 'var(--ok-soft)';
                  bd = 'var(--ok)';
                  txt = '✓';
                }
                return (
                  <div
                    key={idx}
                    style={{
                      aspectRatio: '1',
                      borderRadius: 4,
                      background: bg,
                      border: `1.5px solid ${bd}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      color: isWithheld && isSampled ? '#fff' : isSampled ? 'var(--ok)' : 'var(--text-faint)',
                      transition: reducedMotion ? 'none' : 'all 0.16s ease',
                    }}
                  >
                    {txt}
                  </div>
                );
              })}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.7rem', marginTop: '0.6rem', fontSize: '0.74rem', color: 'var(--text-muted)' }}>
              <span>■ Red outline = withheld</span>
              <span>■ Green ✓ = sampled &amp; available</span>
              <span>■ Solid Red ! = CAUGHT withholding!</span>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div className="panel-box">
              <div className="panel-box-title">Sampling Parameters</div>
              <label className="slider-control" style={{ marginBottom: '0.6rem' }}>
                <span>Attacker Withheld Fraction f: <strong className="mono">{withheldPct}%</strong></span>
                <input type="range" min={10} max={75} step={5} value={withheldPct} onChange={(e) => setWithheldPct(Number(e.target.value))} />
              </label>
              <label className="slider-control" style={{ marginBottom: '0.6rem' }}>
                <span>Random Samples k: <strong className="mono">{samples}</strong></span>
                <input type="range" min={1} max={32} step={1} value={samples} onChange={(e) => setSamples(Number(e.target.value))} />
              </label>
              <button type="button" className="step-btn primary" onClick={() => setSeed((s) => s + 1)}>
                Re-Sample Random Cells
              </button>
            </div>
            <div className={`panel-box ${dasGrid.caught > 0 ? 'lab-banner--ok' : 'lab-banner--danger'}`}>
              <div className="panel-box-title">Detection Verdict</div>
              <div className="kv-list">
                <div className="kv-row"><span>Withheld cells hit</span><strong className="mono">{dasGrid.caught} / {samples}</strong></div>
                <div className="kv-row"><span>Theoretical miss prob (1 − f)^k</span><strong className="mono">{(dasGrid.missProb * 100).toFixed(5)}%</strong></div>
                <div className="kv-row"><span>Light-node verdict</span><strong style={{ color: dasGrid.caught > 0 ? 'var(--ok)' : 'var(--danger)' }}>{dasGrid.caught > 0 ? 'REJECTED (withholding caught!)' : 'Fooled this draw (increase k)'}</strong></div>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'cost' && (
        <div className="lab-grid-2">
          <div className="panel-box">
            <div className="panel-box-title">Batch &amp; Fee Assumptions</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <label className="slider-control">
                <span>L2 Txs per Batch: <strong className="mono">{batchSize}</strong></span>
                <input type="range" min={50} max={2000} step={50} value={batchSize} onChange={(e) => setBatchSize(Number(e.target.value))} />
              </label>
              <label className="slider-control">
                <span>EIP-4844 Blob Base Fee: <strong className="mono">{blobGwei} gwei</strong></span>
                <input type="range" min={0.1} max={20} step={0.1} value={blobGwei} onChange={(e) => setBlobGwei(Number(e.target.value))} />
              </label>
              <label className="slider-control">
                <span>L1 Calldata Gas Price: <strong className="mono">{calldataGwei} gwei</strong></span>
                <input type="range" min={5} max={80} step={1} value={calldataGwei} onChange={(e) => setCalldataGwei(Number(e.target.value))} />
              </label>
              <label className="slider-control">
                <span>ZK Batch Proving Cost: <strong className="mono">${proveUsd}</strong></span>
                <input type="range" min={2} max={100} step={1} value={proveUsd} onChange={(e) => setProveUsd(Number(e.target.value))} />
              </label>
              <label className="slider-control">
                <span>ETH Price: <strong className="mono">${ethPrice}</strong></span>
                <input type="range" min={1500} max={6000} step={250} value={ethPrice} onChange={(e) => setEthPrice(Number(e.target.value))} />
              </label>
            </div>
          </div>

          <div className="panel-box">
            <div className="panel-box-title">Estimated Per-Transaction L1 Fee Breakdown</div>
            <div className="kv-list" style={{ gap: '0.65rem' }}>
              <div className="kv-row">
                <span>Compressed Batch Size</span>
                <strong className="mono">{(costStats.totalBytes / 1024).toFixed(1)} KiB</strong>
              </div>
              <div className="kv-row">
                <span>Pre-4844 Calldata Rollup</span>
                <strong className="mono" style={{ color: 'var(--danger)' }}>${costStats.calldataUsdPerTx.toFixed(4)} / tx</strong>
              </div>
              <div className="kv-row">
                <span>Optimistic Rollup + EIP-4844 Blob</span>
                <strong className="mono" style={{ color: 'var(--ok)' }}>${costStats.blobUsdPerTx.toFixed(4)} / tx</strong>
              </div>
              <div className="kv-row">
                <span>ZK-Rollup (Blob + Amortized Proof)</span>
                <strong className="mono" style={{ color: 'var(--purple)' }}>${costStats.zkUsdPerTx.toFixed(4)} / tx</strong>
              </div>
            </div>
            <div style={{ marginTop: '0.8rem', fontSize: '0.79rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
              Notice how larger batch sizes amortize fixed ZK proving overhead, while EIP-4844 blobs cut
              the marginal data availability fee by roughly an order of magnitude compared to calldata.
            </div>
          </div>
        </div>
      )}
    </CustomLab>
  );
}
