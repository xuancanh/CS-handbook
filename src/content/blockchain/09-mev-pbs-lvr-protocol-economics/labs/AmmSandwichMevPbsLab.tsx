import { useMemo, useState } from 'react';
import { Activity, Gavel, Percent, RotateCcw } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'sandwich' | 'lvr' | 'pbs';

function swapXtoY(x: number, y: number, dx: number, fee = 0.003) {
  const dxAfterFee = dx * (1 - fee);
  const dy = (y * dxAfterFee) / (x + dxAfterFee);
  return { dy, nx: x + dx, ny: y - dy };
}

function swapYtoX(x: number, y: number, dy: number, fee = 0.003) {
  const dyAfterFee = dy * (1 - fee);
  const dx = (x * dyAfterFee) / (y + dyAfterFee);
  return { dx, nx: x - dx, ny: y + dy };
}

export function AmmSandwichMevPbsLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('sandwich');

  // Sandwich state
  const [victimUsdc, setVictimUsdc] = useState(50000);
  const [slippagePct, setSlippagePct] = useState(3.0);
  const [frontRunUsdc, setFrontRunUsdc] = useState(30000);
  const [gasUsd, setGasUsd] = useState(20);

  // LVR state
  const [annualVolPct, setAnnualVolPct] = useState(80);
  const [tvlUsd, setTvlUsd] = useState(10_000_000);
  const [feeTierBps, setFeeTierBps] = useState(30);
  const [dailyTurnoverPct, setDailyTurnoverPct] = useState(25);

  // PBS auction state
  const [slotSec, setSlotSec] = useState(11);
  const [censorTx, setCensorTx] = useState(false);

  const sandwich = useMemo(() => {
    const x0 = 1000; // ETH
    const y0 = 3_000_000; // USDC (spot = $3000/ETH)
    const fair = swapYtoX(x0, y0, victimUsdc);
    const minOutEth = fair.dx * (1 - slippagePct / 100);

    // 1. Attacker front-runs buying ETH with frontRunUsdc
    const s1 = swapYtoX(x0, y0, frontRunUsdc);
    // 2. Victim executes at inflated price
    const s2 = swapYtoX(s1.nx, s1.ny, victimUsdc);
    const reverted = s2.dx < minOutEth;
    // 3. Attacker back-runs selling ETH back to USDC
    const s3 = reverted ? { dy: frontRunUsdc, nx: s1.nx, ny: s1.ny } : swapXtoY(s2.nx, s2.ny, s1.dx);
    const grossProfit = reverted ? 0 : s3.dy - frontRunUsdc;
    const netProfit = reverted ? -gasUsd : grossProfit - gasUsd;
    const victimLossEth = reverted ? 0 : fair.dx - s2.dx;
    const victimLossUsd = victimLossEth * 3000;
    const priceAfterFront = s1.ny / s1.nx;
    return {
      x0, y0, fairEth: fair.dx, minOutEth,
      s1Eth: s1.dx, priceAfterFront,
      victimEth: s2.dx, reverted,
      attackerOutUsdc: s3.dy, grossProfit, netProfit,
      victimLossUsd,
    };
  }, [victimUsdc, slippagePct, frontRunUsdc, gasUsd]);

  const lvr = useMemo(() => {
    const sigmaDaily = (annualVolPct / 100) / Math.sqrt(365);
    const lvrDailyRate = (sigmaDaily * sigmaDaily) / 8;
    const lvrDailyUsd = lvrDailyRate * tvlUsd;
    const feeDailyUsd = tvlUsd * (dailyTurnoverPct / 100) * (feeTierBps / 10000);
    const netDailyUsd = feeDailyUsd - lvrDailyUsd;
    return { sigmaDaily, lvrDailyRate, lvrDailyUsd, feeDailyUsd, netDailyUsd };
  }, [annualVolPct, tvlUsd, feeTierBps, dailyTurnoverPct]);

  const builders = useMemo(() => {
    const list = [
      { id: 'B1', name: 'Builder Alpha (HFT + Arb)', bid: 0.08 + Math.max(0, slotSec - 7) * 0.035, ofa: true, censoring: false },
      { id: 'B2', name: 'Builder Beta (Exclusive OFA)', bid: 0.06 + Math.max(0, slotSec - 6) * 0.042, ofa: true, censoring: censorTx },
      { id: 'B3', name: 'Builder Gamma (Neutral)', bid: 0.05 + Math.max(0, slotSec - 8) * 0.025, ofa: false, censoring: false },
    ];
    const maxBid = Math.max(...list.map((b) => b.bid));
    return list.map((b) => ({ ...b, winner: b.bid === maxBid }));
  }, [slotSec, censorTx]);

  return (
    <CustomLab
      title="CPMM Sandwich Simulator · LVR Calculator · MEV-Boost PBS Auction"
      badge="Interactive Lab"
      actions={
        <div className="prim-controls">
          <button type="button" className={`step-btn ${tab === 'sandwich' ? 'active' : ''}`} onClick={() => setTab('sandwich')}>
            <Activity size={13} /> AMM Sandwich
          </button>
          <button type="button" className={`step-btn ${tab === 'lvr' ? 'active' : ''}`} onClick={() => setTab('lvr')}>
            <Percent size={13} /> LVR vs Fees
          </button>
          <button type="button" className={`step-btn ${tab === 'pbs' ? 'active' : ''}`} onClick={() => setTab('pbs')}>
            <Gavel size={13} /> MEV-Boost Auction
          </button>
        </div>
      }
    >
      {tab === 'sandwich' && (
        <div className="lab-grid-2">
          <div className="panel-box">
            <div className="panel-box-title">Pool: 1,000 ETH / 3,000,000 USDC (0.3% Fee)</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <label className="slider-control">
                <span>Victim Swap Size: <strong className="mono">${victimUsdc.toLocaleString()}</strong></span>
                <input type="range" min={10000} max={200000} step={5000} value={victimUsdc} onChange={(e) => setVictimUsdc(Number(e.target.value))} />
              </label>
              <label className="slider-control">
                <span>Victim Slippage Tolerance: <strong className="mono">{slippagePct.toFixed(1)}%</strong></span>
                <input type="range" min={0.5} max={10} step={0.5} value={slippagePct} onChange={(e) => setSlippagePct(Number(e.target.value))} />
              </label>
              <label className="slider-control">
                <span>Attacker Front-Run Size: <strong className="mono">${frontRunUsdc.toLocaleString()}</strong></span>
                <input type="range" min={5000} max={150000} step={5000} value={frontRunUsdc} onChange={(e) => setFrontRunUsdc(Number(e.target.value))} />
              </label>
              <label className="slider-control">
                <span>Bundle Gas / Tip Cost: <strong className="mono">${gasUsd}</strong></span>
                <input type="range" min={5} max={200} step={5} value={gasUsd} onChange={(e) => setGasUsd(Number(e.target.value))} />
              </label>
              <button type="button" className="step-btn" onClick={() => { setVictimUsdc(50000); setSlippagePct(3.0); setFrontRunUsdc(30000); setGasUsd(20); }}>
                <RotateCcw size={13} /> Reset Defaults
              </button>
            </div>
          </div>

          <div className={`panel-box ${sandwich.reverted ? 'lab-banner--ok' : sandwich.netProfit > 0 ? 'lab-banner--danger' : 'lab-banner--warn'}`}>
            <div className="panel-box-title">
              {sandwich.reverted ? 'PROTECTION TRIGGERED: Victim Tx Reverted!' : '3-Transaction Sandwich Outcome'}
            </div>
            <div className="kv-list">
              <div className="kv-row"><span>Fair ETH (no attack)</span><strong className="mono">{sandwich.fairEth.toFixed(3)} ETH</strong></div>
              <div className="kv-row"><span>Victim minOut (slippage guard)</span><strong className="mono">{sandwich.minOutEth.toFixed(3)} ETH</strong></div>
              <div className="kv-row"><span>ETH Price after Front-Run</span><strong className="mono">${sandwich.priceAfterFront.toFixed(2)}</strong></div>
              <div className="kv-row"><span>Victim Actual Output</span><strong className="mono">{sandwich.reverted ? 'REVERTED (Saved!)' : `${sandwich.victimEth.toFixed(3)} ETH`}</strong></div>
              <div className="kv-row"><span>Victim Loss vs Fair Swap</span><strong className="mono" style={{ color: sandwich.reverted ? 'var(--ok)' : 'var(--danger)' }}>${sandwich.victimLossUsd.toFixed(0)}</strong></div>
              <div className="kv-row"><span>Attacker Net Profit</span><strong className="mono" style={{ color: sandwich.netProfit > 0 ? 'var(--danger)' : 'var(--ok)' }}>${sandwich.netProfit.toFixed(0)}</strong></div>
            </div>
            <div style={{ marginTop: '0.65rem', fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
              Tighter slippage (e.g. 0.5%–1.0%) forces the victim trade to revert rather than letting the
              searcher drain excess price impact!
            </div>
          </div>
        </div>
      )}

      {tab === 'lvr' && (
        <div className="lab-grid-2">
          <div className="panel-box">
            <div className="panel-box-title">LP Pool Parameters</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <label className="slider-control">
                <span>Annualized Asset Volatility σ: <strong className="mono">{annualVolPct}%</strong></span>
                <input type="range" min={10} max={200} step={5} value={annualVolPct} onChange={(e) => setAnnualVolPct(Number(e.target.value))} />
              </label>
              <label className="slider-control">
                <span>Pool TVL: <strong className="mono">${(tvlUsd / 1e6).toFixed(1)}M</strong></span>
                <input type="range" min={1_000_000} max={50_000_000} step={1_000_000} value={tvlUsd} onChange={(e) => setTvlUsd(Number(e.target.value))} />
              </label>
              <label className="slider-control">
                <span>Swap Fee Tier γ: <strong className="mono">{feeTierBps} bps</strong></span>
                <input type="range" min={5} max={100} step={5} value={feeTierBps} onChange={(e) => setFeeTierBps(Number(e.target.value))} />
              </label>
              <label className="slider-control">
                <span>Daily Volume / TVL Turnover: <strong className="mono">{dailyTurnoverPct}%</strong></span>
                <input type="range" min={5} max={150} step={5} value={dailyTurnoverPct} onChange={(e) => setDailyTurnoverPct(Number(e.target.value))} />
              </label>
            </div>
          </div>

          <div className={`panel-box ${lvr.netDailyUsd >= 0 ? 'lab-banner--ok' : 'lab-banner--danger'}`}>
            <div className="panel-box-title">Daily LP Profit vs. LVR Arbitrage Leakage</div>
            <div className="kv-list" style={{ gap: '0.55rem' }}>
              <div className="kv-row"><span>Daily Volatility σ_d = σ / √365</span><strong className="mono">{(lvr.sigmaDaily * 100).toFixed(2)}%</strong></div>
              <div className="kv-row"><span>LVR Rate = σ_d² / 8</span><strong className="mono">{(lvr.lvrDailyRate * 10000).toFixed(2)} bps/day</strong></div>
              <div className="kv-row"><span>Daily LVR Loss to Arbitrageurs</span><strong className="mono" style={{ color: 'var(--danger)' }}>−${lvr.lvrDailyUsd.toFixed(0)} / day</strong></div>
              <div className="kv-row"><span>Estimated Daily Swap Fees</span><strong className="mono" style={{ color: 'var(--ok)' }}>+${lvr.feeDailyUsd.toFixed(0)} / day</strong></div>
              <div className="kv-row"><span>Net LP P&amp;L</span><strong className="mono" style={{ color: lvr.netDailyUsd >= 0 ? 'var(--ok)' : 'var(--danger)' }}>{lvr.netDailyUsd >= 0 ? '+' : '−'}${Math.abs(lvr.netDailyUsd).toFixed(0)} / day</strong></div>
            </div>
          </div>
        </div>
      )}

      {tab === 'pbs' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center', justifyContent: 'space-between' }}>
            <label className="slider-control" style={{ flex: '1 1 260px' }}>
              <span>Slot Auction Clock (s): <strong className="mono">{slotSec}s / 12s</strong></span>
              <input type="range" min={6} max={12} step={1} value={slotSec} onChange={(e) => setSlotSec(Number(e.target.value))} />
            </label>
            <button type="button" className={`step-btn ${censorTx ? 'danger-active' : ''}`} onClick={() => setCensorTx((v) => !v)}>
              Builder Beta Censors OFAC-Tagged Tx: {censorTx ? 'ON' : 'OFF'}
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
            {builders.map((b) => (
              <div
                key={b.id}
                className={`panel-box ${b.winner ? 'lab-banner--ok' : ''}`}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '0.5rem',
                  transition: reducedMotion ? 'none' : 'all 0.16s ease',
                }}
              >
                <div>
                  <strong style={{ fontSize: '0.86rem' }}>{b.name}</strong>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                    {b.ofa ? 'Has exclusive order flow' : 'Public mempool only'}
                    {b.censoring ? ' · CENSORING TX' : ''}
                  </div>
                </div>
                <div className="mono" style={{ textAlign: 'right' }}>
                  <div style={{ fontWeight: 700, color: b.winner ? 'var(--ok)' : 'var(--text)' }}>{b.bid.toFixed(3)} ETH bid</div>
                  {b.winner && <span className="status-pill status-pill--pilot">Selected by Proposer</span>}
                </div>
              </div>
            ))}
          </div>
          {censorTx && builders.find((b) => b.winner)?.id === 'B2' && (
            <div style={{ fontSize: '0.8rem', color: 'var(--warn)' }}>
              <strong>Censorship alert:</strong> The highest-bidding builder wins even if it censors a valid tx —
              which is why Ethereum researches <strong>FOCIL</strong> (inclusion lists) to force censored txs in!
            </div>
          )}
        </div>
      )}
    </CustomLab>
  );
}
