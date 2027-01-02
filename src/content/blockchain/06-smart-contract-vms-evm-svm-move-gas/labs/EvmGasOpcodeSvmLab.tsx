import { useMemo, useState } from 'react';
import { Cpu, Flame, Layers, Lock, Play, RotateCcw, ShieldAlert, Zap } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'evm' | 'sealevel';

interface EvmOpStep {
  id: string;
  pc: string;
  op: string;
  arg: string;
  slotKey?: string;
  isWrite?: boolean;
  memBytesAfter: number;
  baseGas: number;
  note: string;
  subcall?: boolean;
}

const NORMAL_TRACE: EvmOpStep[] = [
  { id: '1', pc: '0x00', op: 'PUSH1', arg: '0x00', memBytesAfter: 0, baseGas: 3, note: 'Push storage slot 0 (balance[alice]).' },
  { id: '2', pc: '0x02', op: 'SLOAD', arg: 'slot[0]', slotKey: 'slot[0]', memBytesAfter: 0, baseGas: 2100, note: 'First read of slot[0] in tx: COLD access (EIP-2929).' },
  { id: '3', pc: '0x04', op: 'PUSH1', arg: '0x64', memBytesAfter: 0, baseGas: 3, note: 'Push debit amount 100.' },
  { id: '4', pc: '0x06', op: 'SUB', arg: 'bal - 100', memBytesAfter: 0, baseGas: 3, note: 'Subtract 100 from alice balance.' },
  { id: '5', pc: '0x07', op: 'SSTORE', arg: 'slot[0]', slotKey: 'slot[0]', isWrite: true, memBytesAfter: 0, baseGas: 2900, note: 'Write non-zero -> non-zero on WARM slot[0] (cold 2100 already paid).' },
  { id: '6', pc: '0x09', op: 'MSTORE', arg: 'mem[0x40]', memBytesAfter: 96, baseGas: 3, note: 'Write 32-byte word at offset 0x40 -> expands memory to 3 words (96 bytes).' },
  { id: '7', pc: '0x0b', op: 'SLOAD', arg: 'slot[0]', slotKey: 'slot[0]', memBytesAfter: 96, baseGas: 100, note: 'Second read of slot[0] in same tx: WARM hit (21x cheaper!).' },
  { id: '8', pc: '0x0d', op: 'TSTORE', arg: 'tslot[0]', memBytesAfter: 96, baseGas: 100, note: 'EIP-1153 transient reentrancy lock: always 100 gas, auto-cleared post-tx.' },
  { id: '9', pc: '0x0f', op: 'SSTORE', arg: 'slot[1] -> 0', slotKey: 'slot[1]', isWrite: true, memBytesAfter: 96, baseGas: 5000, note: 'Clear non-zero slot[1] to zero -> accrues 4,800 EIP-3529 gas refund.' },
];

const GRIEF_TRACE: EvmOpStep[] = [
  { id: 'g1', pc: '0x00', op: 'PUSH1', arg: '0x01', memBytesAfter: 0, baseGas: 3, note: 'Relayer enters meta-tx wrapper with tight gas budget.' },
  { id: 'g2', pc: '0x02', op: 'CALL', arg: 'userTarget', memBytesAfter: 0, baseGas: 2600, subcall: true, note: 'EIP-150 forwards AT MOST 63/64 of remaining gas to callee.' },
  { id: 'g3', pc: '0x05', op: 'MSTORE', arg: 'mem[0x4000]', memBytesAfter: 16416, baseGas: 3, note: 'Malicious callee touches offset 16 KiB -> quadratic memory expansion spike!' },
  { id: 'g4', pc: '0x08', op: 'SLOAD', arg: 'slot[99]', slotKey: 'slot[99]', memBytesAfter: 16416, baseGas: 2100, note: 'Cold read inside callee burns forwarded budget.' },
  { id: 'g5', pc: '0x0a', op: 'INVALID', arg: '0xfe', memBytesAfter: 16416, baseGas: 0, note: 'Callee burns ALL forwarded 63/64 gas and fails; outer frame keeps 1/64 and continues!' },
];

function memCost(bytes: number): number {
  const words = Math.ceil(bytes / 32);
  return Math.floor((words * words) / 512) + 3 * words;
}

interface SvmTx {
  id: string;
  label: string;
  reads: string[];
  writes: string[];
  cus: number;
  tone: 'accent' | 'ok' | 'warn' | 'purple' | 'teal';
}

const BASE_SVM_TXS: SvmTx[] = [
  { id: 'T1', label: 'Swap A→B (Pool 1)', reads: ['ProgramDEX'], writes: ['Alice', 'Pool1'], cus: 45, tone: 'accent' },
  { id: 'T2', label: 'Swap C→D (Pool 2)', reads: ['ProgramDEX'], writes: ['Bob', 'Pool2'], cus: 40, tone: 'ok' },
  { id: 'T3', label: 'Transfer SOL', reads: ['SystemProg'], writes: ['Carol', 'Dave'], cus: 12, tone: 'teal' },
  { id: 'T4', label: 'Mint NFT', reads: ['ProgramNFT', 'MetaCfg'], writes: ['Eve', 'Mint77'], cus: 60, tone: 'purple' },
  { id: 'T5', label: 'Arb Pool 1', reads: ['ProgramDEX'], writes: ['Bot1', 'Pool1'], cus: 50, tone: 'warn' },
  { id: 'T6', label: 'Oracle Read', reads: ['OracleFeed', 'ProgramDEX'], writes: ['VaultX'], cus: 30, tone: 'accent' },
];

function conflicts(a: SvmTx, b: SvmTx): boolean {
  for (const w of a.writes) {
    if (b.writes.includes(w) || b.reads.includes(w)) return true;
  }
  for (const w of b.writes) {
    if (a.reads.includes(w)) return true;
  }
  return false;
}

function packParallelBatches(txs: SvmTx[]): SvmTx[][] {
  const batches: SvmTx[][] = [];
  for (const tx of txs) {
    let placed = false;
    for (const batch of batches) {
      if (batch.every((other) => !conflicts(other, tx))) {
        batch.push(tx);
        placed = true;
        break;
      }
    }
    if (!placed) batches.push([tx]);
  }
  return batches;
}

export function EvmGasOpcodeSvmLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('evm');
  const [scenario, setScenario] = useState<'normal' | 'grief'>('normal');
  const [stepIdx, setStepIdx] = useState(0);
  const [gasLimit, setGasLimit] = useState(40000);
  const [forceWarmSlot0, setForceWarmSlot0] = useState(false);

  const [hotPoolContention, setHotPoolContention] = useState(false);
  const [parallelMode, setParallelMode] = useState(true);

  const trace = scenario === 'normal' ? NORMAL_TRACE : GRIEF_TRACE;

  const evmStats = useMemo(() => {
    const warmSlots = new Set<string>();
    if (forceWarmSlot0) warmSlots.add('slot[0]');
    let gasUsed = 0;
    let refundRaw = 0;
    let prevMemCost = 0;
    let forwardedCap = 0;
    let halted = false;

    const rows = trace.map((s, idx) => {
      const active = idx <= stepIdx;
      const curMemCost = memCost(s.memBytesAfter);
      const memDelta = Math.max(0, curMemCost - prevMemCost);
      let opGas = s.baseGas;
      let accessTag = '';
      if (s.op === 'SLOAD' && s.slotKey) {
        if (warmSlots.has(s.slotKey)) {
          opGas = 100;
          accessTag = 'WARM';
        } else {
          opGas = 2100;
          accessTag = 'COLD';
          warmSlots.add(s.slotKey);
        }
      } else if (s.op === 'SSTORE' && s.slotKey) {
        const wasWarm = warmSlots.has(s.slotKey);
        if (!wasWarm) {
          warmSlots.add(s.slotKey);
          opGas = s.baseGas + 2100;
          accessTag = 'COLD+WRITE';
        } else {
          accessTag = 'WARM+WRITE';
        }
      }
      const stepTotal = opGas + memDelta;
      if (active && !halted) {
        if (s.subcall) {
          const rem = Math.max(0, gasLimit - gasUsed);
          forwardedCap = Math.floor((rem * 63) / 64);
        }
        if (s.op === 'INVALID') {
          gasUsed += Math.min(forwardedCap, Math.max(0, gasLimit - gasUsed));
          halted = true;
        } else if (gasUsed + stepTotal > gasLimit) {
          gasUsed = gasLimit;
          halted = true;
        } else {
          gasUsed += stepTotal;
          if (s.id === '9') refundRaw += 4800;
        }
        prevMemCost = curMemCost;
      }
      return { ...s, opGas, memDelta, stepTotal, accessTag, active };
    });

    const maxRefund = Math.floor(gasUsed / 5);
    const effectiveRefund = Math.min(refundRaw, maxRefund);
    const netGas = gasUsed - effectiveRefund;
    return { rows, gasUsed, refundRaw, maxRefund, effectiveRefund, netGas, forwardedCap, halted };
  }, [trace, stepIdx, gasLimit, forceWarmSlot0]);

  const svmTxs = useMemo(() => {
    if (!hotPoolContention) return BASE_SVM_TXS;
    return BASE_SVM_TXS.map((tx) =>
      tx.id === 'T2' || tx.id === 'T3' || tx.id === 'T4'
        ? { ...tx, writes: [...tx.writes, 'Pool1'] }
        : tx
    );
  }, [hotPoolContention]);

  const batches = useMemo(
    () => (parallelMode ? packParallelBatches(svmTxs) : svmTxs.map((t) => [t])),
    [svmTxs, parallelMode]
  );

  const totalCu = svmTxs.reduce((a, t) => a + t.cus, 0);
  const parallelCuWall = batches.reduce((acc, b) => acc + Math.max(...b.map((t) => t.cus)), 0);
  const speedup = totalCu / Math.max(1, parallelCuWall);

  return (
    <CustomLab
      title="EVM Gas & EIP-2929 Tracer · Solana Sealevel Lock Scheduler"
      badge="Interactive Lab"
      actions={
        <div className="prim-controls">
          <button
            type="button"
            className={`step-btn ${tab === 'evm' ? 'active' : ''}`}
            onClick={() => setTab('evm')}
          >
            <Flame size={13} /> EVM Gas &amp; EIP-2929
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'sealevel' ? 'active' : ''}`}
            onClick={() => setTab('sealevel')}
          >
            <Layers size={13} /> Sealevel Parallel Locks
          </button>
        </div>
      }
    >
      {tab === 'evm' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center', justifyContent: 'space-between' }}>
            <div className="prim-controls">
              <button
                type="button"
                className={`step-btn ${scenario === 'normal' ? 'active' : ''}`}
                onClick={() => { setScenario('normal'); setStepIdx(0); setGasLimit(40000); }}
              >
                <Zap size={13} /> Normal Token Update
              </button>
              <button
                type="button"
                className={`step-btn ${scenario === 'grief' ? 'danger-active' : ''}`}
                onClick={() => { setScenario('grief'); setStepIdx(0); setGasLimit(30000); }}
              >
                <ShieldAlert size={13} /> 63/64 Gas-Griefing Bomb
              </button>
              <button
                type="button"
                className={`step-btn ${forceWarmSlot0 ? 'active' : ''}`}
                onClick={() => setForceWarmSlot0((v) => !v)}
              >
                Access List Warm slot[0]: {forceWarmSlot0 ? 'ON' : 'OFF'}
              </button>
            </div>
            <div className="prim-controls">
              <button
                type="button"
                className="step-btn"
                onClick={() => setStepIdx(0)}
              >
                <RotateCcw size={13} /> Reset
              </button>
              <button
                type="button"
                className="step-btn primary"
                disabled={stepIdx >= trace.length - 1}
                onClick={() => setStepIdx((i) => Math.min(trace.length - 1, i + 1))}
              >
                <Play size={13} /> Step Opcode
              </button>
              <button
                type="button"
                className="step-btn"
                onClick={() => setStepIdx(trace.length - 1)}
              >
                Run All
              </button>
            </div>
          </div>

          <div className="lab-grid-2">
            <div className="panel-box">
              <div className="panel-box-title">Execution Trace (Step {stepIdx + 1} / {trace.length})</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.32rem' }}>
                {evmStats.rows.map((r, i) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setStepIdx(i)}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '44px 72px 92px 1fr auto',
                      gap: '0.45rem',
                      alignItems: 'center',
                      textAlign: 'left',
                      padding: '0.38rem 0.55rem',
                      borderRadius: 'var(--radius-sm)',
                      border: `1px solid ${i === stepIdx ? 'var(--accent)' : r.active ? 'var(--border-strong)' : 'var(--border)'}`,
                      background: i === stepIdx ? 'var(--accent-soft)' : r.active ? 'var(--bg-subtle)' : 'var(--bg-elevated)',
                      color: r.active ? 'var(--text)' : 'var(--text-faint)',
                      fontSize: '0.78rem',
                      transition: reducedMotion ? 'none' : 'all 0.14s ease',
                    }}
                  >
                    <span className="mono">{r.pc}</span>
                    <strong className="mono">{r.op}</strong>
                    <span className="mono" style={{ fontSize: '0.73rem' }}>{r.arg}</span>
                    <span style={{ fontSize: '0.72rem', color: r.accessTag.includes('COLD') ? 'var(--warn)' : r.accessTag.includes('WARM') ? 'var(--ok)' : 'var(--text-muted)' }}>
                      {r.accessTag || (r.memDelta > 0 ? `+${r.memDelta} mem` : '')}
                    </span>
                    <span className="mono" style={{ fontWeight: 650 }}>
                      {r.op === 'INVALID' ? 'BURNS 63/64' : `${r.stepTotal} g`}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Gas Accounting &amp; EIP-3529 Refund Cap</div>
                <label className="slider-control" style={{ marginBottom: '0.6rem' }}>
                  <span>Tx Gas Limit: <strong className="mono">{gasLimit.toLocaleString()}</strong></span>
                  <input
                    type="range"
                    min={10000}
                    max={60000}
                    step={2000}
                    value={gasLimit}
                    onChange={(e) => setGasLimit(Number(e.target.value))}
                  />
                </label>
                <div style={{ height: 14, borderRadius: 999, background: 'var(--bg-muted)', overflow: 'hidden', marginBottom: '0.6rem' }}>
                  <div
                    style={{
                      width: `${Math.min(100, (evmStats.gasUsed / gasLimit) * 100)}%`,
                      height: '100%',
                      background: evmStats.halted ? 'var(--danger)' : 'var(--accent)',
                      transition: reducedMotion ? 'none' : 'width 0.2s ease',
                    }}
                  />
                </div>
                <div className="kv-list">
                  <div className="kv-row"><span>Gas Used (gross)</span><strong className="mono">{evmStats.gasUsed.toLocaleString()}</strong></div>
                  <div className="kv-row"><span>Refund Accrued / EIP-3529 Cap (1/5)</span><strong className="mono">{evmStats.refundRaw} / {evmStats.maxRefund}</strong></div>
                  <div className="kv-row"><span>Net Gas Charged</span><strong className="mono" style={{ color: 'var(--ok)' }}>{evmStats.netGas.toLocaleString()}</strong></div>
                  {scenario === 'grief' && (
                    <div className="kv-row"><span>EIP-150 63/64 Forwarded Cap</span><strong className="mono" style={{ color: 'var(--warn)' }}>{evmStats.forwardedCap.toLocaleString()}</strong></div>
                  )}
                </div>
              </div>

              <div className={`panel-box ${evmStats.halted ? 'lab-banner--danger' : 'lab-banner--ok'}`}>
                <div className="panel-box-title">Current Step Explanation</div>
                <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  <strong>{trace[stepIdx]?.op} {trace[stepIdx]?.arg}:</strong> {trace[stepIdx]?.note}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center', justifyContent: 'space-between' }}>
            <div className="prim-controls">
              <button
                type="button"
                className={`step-btn ${parallelMode ? 'active' : ''}`}
                onClick={() => setParallelMode(true)}
              >
                <Cpu size={13} /> Sealevel Parallel Scheduler
              </button>
              <button
                type="button"
                className={`step-btn ${!parallelMode ? 'active' : ''}`}
                onClick={() => setParallelMode(false)}
              >
                Sequential (Single-Threaded EVM)
              </button>
            </div>
            <button
              type="button"
              className={`step-btn ${hotPoolContention ? 'danger-active' : ''}`}
              onClick={() => setHotPoolContention((v) => !v)}
            >
              <Lock size={13} /> Hot Account Contention (All Write Pool1): {hotPoolContention ? 'ON' : 'OFF'}
            </button>
          </div>

          <div className="lab-grid-3">
            <div className="panel-box">
              <div className="panel-box-title">Execution Waves (Batches)</div>
              <div className="mono" style={{ fontSize: '1.35rem', fontWeight: 700, color: hotPoolContention ? 'var(--danger)' : 'var(--accent)' }}>
                {batches.length} waves
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>for {svmTxs.length} transactions</div>
            </div>
            <div className="panel-box">
              <div className="panel-box-title">Critical-Path Compute Units</div>
              <div className="mono" style={{ fontSize: '1.35rem', fontWeight: 700, color: 'var(--ok)' }}>
                {parallelCuWall} kCU
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>vs {totalCu} kCU sequential</div>
            </div>
            <div className="panel-box">
              <div className="panel-box-title">Effective Speedup</div>
              <div className="mono" style={{ fontSize: '1.35rem', fontWeight: 700, color: speedup > 1.8 ? 'var(--ok)' : 'var(--warn)' }}>
                {speedup.toFixed(2)}×
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                {hotPoolContention ? 'Serialized by Pool1 write lock!' : 'Disjoint writes execute in parallel.'}
              </div>
            </div>
          </div>

          <div className="panel-box">
            <div className="panel-box-title">Scheduled Parallel Execution Lanes</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {batches.map((batch, bIdx) => (
                <div
                  key={bIdx}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '78px minmax(0, 1fr)',
                    gap: '0.6rem',
                    alignItems: 'center',
                  }}
                >
                  <span className="mono" style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                    Wave {bIdx + 1}
                  </span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                    {batch.map((tx) => (
                      <div
                        key={tx.id}
                        style={{
                          padding: '0.45rem 0.65rem',
                          borderRadius: 'var(--radius-sm)',
                          border: `1px solid var(--${tx.tone}-border)`,
                          background: `var(--${tx.tone}-soft)`,
                          fontSize: '0.77rem',
                          minWidth: 165,
                        }}
                      >
                        <div style={{ fontWeight: 700, color: `var(--${tx.tone})` }}>{tx.id}: {tx.label}</div>
                        <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: 2 }}>
                          R: {tx.reads.join(', ')}
                        </div>
                        <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--text)', fontWeight: 600 }}>
                          W: {tx.writes.join(', ')} · {tx.cus}k CU
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </CustomLab>
  );
}
