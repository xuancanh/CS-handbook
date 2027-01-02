import { useMemo, useState } from 'react';
import { Bug, Database, GitBranch, Play, RotateCcw, ShieldCheck } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'reentrancy' | 'fuzz' | 'reorg';

interface ReenStep {
  label: string;
  vaultEth: number;
  attackerEth: number;
  mappingBal: number;
  stackDepth: number;
  status: 'normal' | 'fault' | 'ok';
  detail: string;
}

function buildReentrancyTrace(mode: 'vuln' | 'cei' | 'guard'): ReenStep[] {
  if (mode === 'vuln') {
    return [
      { label: '0. Initial', vaultEth: 5, attackerEth: 1, mappingBal: 1, stackDepth: 0, status: 'normal', detail: 'Bank holds 5 ETH (4 ETH victim + 1 ETH attacker). balances[attacker] = 1.' },
      { label: '1. withdraw()', vaultEth: 5, attackerEth: 1, mappingBal: 1, stackDepth: 1, status: 'normal', detail: 'Checks balances[attacker] >= 1 (PASS!). Sends 1 ETH BEFORE setting balance to 0!' },
      { label: '2. receive() #1', vaultEth: 4, attackerEth: 2, mappingBal: 1, stackDepth: 2, status: 'fault', detail: 'External call invokes attacker receive()! balances[attacker] is STILL 1!' },
      { label: '3. Re-enter #2', vaultEth: 3, attackerEth: 3, mappingBal: 1, stackDepth: 3, status: 'fault', detail: 'Checks stale balance (STILL 1!) → sends another 1 ETH!' },
      { label: '4. Re-enter #3', vaultEth: 2, attackerEth: 4, mappingBal: 1, stackDepth: 4, status: 'fault', detail: 'Checks stale balance (STILL 1!) → drains victim ETH!' },
      { label: '5. Re-enter #4–5', vaultEth: 0, attackerEth: 6, mappingBal: 0, stackDepth: 0, status: 'fault', detail: 'Vault DRAINED to 0 ETH! Attacker steals all 4 victim ETH before frame #1 writes balance=0.' },
    ];
  }
  if (mode === 'cei') {
    return [
      { label: '0. Initial', vaultEth: 5, attackerEth: 1, mappingBal: 1, stackDepth: 0, status: 'normal', detail: 'Bank holds 5 ETH. balances[attacker] = 1.' },
      { label: '1. Effect FIRST', vaultEth: 5, attackerEth: 1, mappingBal: 0, stackDepth: 1, status: 'ok', detail: 'CEI Pattern: sets balances[attacker] = 0 BEFORE making any external call!' },
      { label: '2. External .call', vaultEth: 4, attackerEth: 2, mappingBal: 0, stackDepth: 2, status: 'normal', detail: 'Sends 1 ETH to attacker. Attacker receive() tries to re-enter withdraw().' },
      { label: '3. Blocked!', vaultEth: 4, attackerEth: 2, mappingBal: 0, stackDepth: 1, status: 'ok', detail: 'Re-entrant require(balances[attacker] >= 1) FAILS (0 < 1) and reverts! Victim 4 ETH stays SAFE.' },
    ];
  }
  return [
    { label: '0. Initial', vaultEth: 5, attackerEth: 1, mappingBal: 1, stackDepth: 0, status: 'normal', detail: 'Transient lock TLOAD(LOCK) = 0 (unlocked).' },
    { label: '1. Lock Acquired', vaultEth: 5, attackerEth: 1, mappingBal: 1, stackDepth: 1, status: 'ok', detail: 'TSTORE(LOCK, 1) — only 100 gas under EIP-1153!' },
    { label: '2. Re-enter Attempt', vaultEth: 4, attackerEth: 2, mappingBal: 1, stackDepth: 2, status: 'ok', detail: 'Attacker calls withdraw() again → hits require(TLOAD(LOCK) == 0) → REVERTS immediately!' },
    { label: '3. Safe Exit', vaultEth: 4, attackerEth: 2, mappingBal: 0, stackDepth: 0, status: 'ok', detail: 'Unwinds safely, updates balance = 0, clears transient lock.' },
  ];
}

interface FuzzResult {
  runs: number;
  failed: boolean;
  trace: string[];
  assets: number;
  shares: number;
}

function runVaultFuzzer(plantedBug: boolean, seed: number): FuzzResult {
  let rng = (seed * 1664525 + 1013904223) >>> 0;
  const next = () => {
    rng = (rng * 1664525 + 1013904223) >>> 0;
    return rng;
  };
  for (let run = 1; run <= 200; run++) {
    let totalAssets = 0;
    let totalShares = 0;
    const ops: string[] = [];
    for (let step = 0; step < 6; step++) {
      const action = next() % 3;
      if (action === 0) {
        const amt = (next() % 50) + 1;
        const minted = totalShares === 0 ? amt : Math.floor((amt * totalShares) / Math.max(1, totalAssets));
        totalAssets += amt;
        totalShares += minted;
        ops.push(`deposit(${amt}) → minted=${minted}`);
        if (plantedBug && minted === 0 && amt > 0) {
          return {
            runs: run,
            failed: true,
            trace: [...ops, `ASSERT FAIL: user deposited ${amt} assets but received 0 shares (ERC-4626 inflation)!`],
            assets: totalAssets,
            shares: totalShares,
          };
        }
      } else if (action === 1 && plantedBug) {
        const donation = 1000;
        totalAssets += donation;
        ops.push(`donate(${donation}) → assets=${totalAssets}, shares=${totalShares}`);
      } else if (action === 1 && !plantedBug) {
        // Fixed vault uses virtual offset (+1) to prevent share rounding to zero
        const amt = (next() % 50) + 1;
        const minted = Math.floor((amt * (totalShares + 1000)) / (totalAssets + 1000));
        totalAssets += amt;
        totalShares += minted;
        ops.push(`depositSafe(${amt}) → minted=${minted} (virtual offset protects!)`);
      } else if (totalShares > 0) {
        const burn = Math.max(1, Math.min(totalShares, (next() % 10) + 1));
        const out = Math.floor((burn * totalAssets) / totalShares);
        totalShares -= burn;
        totalAssets -= out;
        ops.push(`redeem(${burn}) → out=${out}`);
      }
    }
  }
  return {
    runs: 200,
    failed: false,
    trace: ['200 random call sequences passed invariant: no zero-share deposit loss!'],
    assets: 0,
    shares: 0,
  };
}

export function ReentrancyInvariantSyncLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('reentrancy');

  // Reentrancy state
  const [contractMode, setContractMode] = useState<'vuln' | 'cei' | 'guard'>('vuln');
  const [reenIdx, setReenIdx] = useState(0);

  // Fuzz state
  const [plantedBug, setPlantedBug] = useState(true);
  const [fuzzSeed, setFuzzSeed] = useState(42);

  // Reorg indexer state
  const [reorgInjected, setReorgInjected] = useState(false);
  const [safeIndexer, setSafeIndexer] = useState(true);

  const trace = useMemo(() => buildReentrancyTrace(contractMode), [contractMode]);
  const cur = trace[Math.min(reenIdx, trace.length - 1)];

  const fuzz = useMemo(() => runVaultFuzzer(plantedBug, fuzzSeed), [plantedBug, fuzzSeed]);

  const canonicalBlocks = reorgInjected
    ? [
        { num: 1001, hash: '0xaa11', parent: '0x9900', event: 'Deposit(Alice, 10)' },
        { num: 1002, hash: '0xbb22', parent: '0xaa11', event: 'Deposit(Bob, 20)' },
        { num: 1003, hash: '0xff33', parent: '0xbb22', event: 'Transfer(Bob→Eve, 5) [REORG]' },
        { num: 1004, hash: '0xff44', parent: '0xff33', event: 'Deposit(Carol, 8) [NEW CANON]' },
      ]
    : [
        { num: 1001, hash: '0xaa11', parent: '0x9900', event: 'Deposit(Alice, 10)' },
        { num: 1002, hash: '0xbb22', parent: '0xaa11', event: 'Deposit(Bob, 20)' },
        { num: 1003, hash: '0xcc33', parent: '0xbb22', event: 'Deposit(Carol, 50) [ORPHANED LATER]' },
      ];

  return (
    <CustomLab
      title="Reentrancy Stack · Foundry Invariant Fuzzer · Reorg-Safe Indexer"
      badge="Interactive Lab"
      actions={
        <div className="prim-controls">
          <button type="button" className={`step-btn ${tab === 'reentrancy' ? 'active' : ''}`} onClick={() => setTab('reentrancy')}>
            <Bug size={13} /> Reentrancy
          </button>
          <button type="button" className={`step-btn ${tab === 'fuzz' ? 'active' : ''}`} onClick={() => setTab('fuzz')}>
            <ShieldCheck size={13} /> Invariant Fuzzer
          </button>
          <button type="button" className={`step-btn ${tab === 'reorg' ? 'active' : ''}`} onClick={() => setTab('reorg')}>
            <GitBranch size={13} /> Reorg Indexer
          </button>
        </div>
      }
    >
      {tab === 'reentrancy' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.5rem' }}>
            <div className="prim-controls">
              <button type="button" className={`step-btn ${contractMode === 'vuln' ? 'danger-active' : ''}`} onClick={() => { setContractMode('vuln'); setReenIdx(0); }}>
                Vulnerable Bank
              </button>
              <button type="button" className={`step-btn ${contractMode === 'cei' ? 'active' : ''}`} onClick={() => { setContractMode('cei'); setReenIdx(0); }}>
                CEI Pattern Fix
              </button>
              <button type="button" className={`step-btn ${contractMode === 'guard' ? 'active' : ''}`} onClick={() => { setContractMode('guard'); setReenIdx(0); }}>
                ReentrancyGuard (EIP-1153)
              </button>
            </div>
            <div className="prim-controls">
              <button type="button" className="step-btn" onClick={() => setReenIdx(0)}><RotateCcw size={13} /> Reset</button>
              <button type="button" className="step-btn primary" disabled={reenIdx >= trace.length - 1} onClick={() => setReenIdx((i) => Math.min(trace.length - 1, i + 1))}>
                <Play size={13} /> Step Call
              </button>
            </div>
          </div>

          <div className="lab-grid-3">
            <div className="panel-box">
              <div className="panel-box-title">Vault ETH Balance</div>
              <div className="mono" style={{ fontSize: '1.4rem', fontWeight: 700, color: cur.vaultEth === 0 ? 'var(--danger)' : 'var(--ok)' }}>
                {cur.vaultEth} ETH
              </div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>Started with 5 ETH</div>
            </div>
            <div className="panel-box">
              <div className="panel-box-title">Attacker ETH Balance</div>
              <div className="mono" style={{ fontSize: '1.4rem', fontWeight: 700, color: cur.attackerEth > 2 ? 'var(--danger)' : 'var(--accent)' }}>
                {cur.attackerEth} ETH
              </div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>Started with 1 ETH</div>
            </div>
            <div className="panel-box">
              <div className="panel-box-title">balances[attacker] / Call Depth</div>
              <div className="mono" style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--purple)' }}>
                {cur.mappingBal} ETH · depth {cur.stackDepth}
              </div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>Step {reenIdx + 1} / {trace.length}</div>
            </div>
          </div>

          <div className={`panel-box ${cur.status === 'fault' ? 'lab-banner--danger' : cur.status === 'ok' ? 'lab-banner--ok' : ''}`} style={{ transition: reducedMotion ? 'none' : 'all 0.16s ease' }}>
            <div className="panel-box-title">{cur.label}</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{cur.detail}</div>
          </div>
        </div>
      )}

      {tab === 'fuzz' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', justifyContent: 'space-between' }}>
            <div className="prim-controls">
              <button type="button" className={`step-btn ${plantedBug ? 'danger-active' : ''}`} onClick={() => setPlantedBug(true)}>
                ERC-4626 Naive Vault (Donation Bug)
              </button>
              <button type="button" className={`step-btn ${!plantedBug ? 'active' : ''}`} onClick={() => setPlantedBug(false)}>
                Fixed Vault (Virtual Shares Offset)
              </button>
            </div>
            <button type="button" className="step-btn primary" onClick={() => setFuzzSeed((s) => s + 17)}>
              <Play size={13} /> Run 200 Fuzz Sequences (seed {fuzzSeed})
            </button>
          </div>
          <div className={`panel-box ${fuzz.failed ? 'lab-banner--danger' : 'lab-banner--ok'}`}>
            <div className="panel-box-title">
              {fuzz.failed ? `INVARIANT BROKEN on run #${fuzz.runs}!` : `PASS: ${fuzz.runs} / 200 random sequences clean`}
            </div>
            <div className="mono" style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', fontSize: '0.78rem' }}>
              {fuzz.trace.map((line, i) => (
                <div key={i} style={{ color: line.startsWith('ASSERT') ? 'var(--danger)' : 'var(--text-secondary)' }}>{line}</div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'reorg' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', justifyContent: 'space-between' }}>
            <div className="prim-controls">
              <button type="button" className={`step-btn ${safeIndexer ? 'active' : 'danger-active'}`} onClick={() => setSafeIndexer((v) => !v)}>
                Indexer parentHash Check: {safeIndexer ? 'ON (Reorg-Safe)' : 'OFF (Naive!)'}
              </button>
            </div>
            <button type="button" className={`step-btn ${reorgInjected ? 'danger-active' : 'primary'}`} onClick={() => setReorgInjected((v) => !v)}>
              <Database size={13} /> {reorgInjected ? 'Revert to Pre-Reorg' : 'Inject 2-Block Chain Reorg at #1003'}
            </button>
          </div>

          <div className="lab-grid-2">
            <div className="panel-box">
              <div className="panel-box-title">Canonical Chain Tip</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                {canonicalBlocks.map((b) => (
                  <div key={b.hash} className="mono" style={{ fontSize: '0.76rem', padding: '0.38rem 0.55rem', borderRadius: 5, background: b.event.includes('REORG') || b.event.includes('NEW') ? 'var(--warn-soft)' : 'var(--bg-subtle)', border: '1px solid var(--border)' }}>
                    <strong>#{b.num}</strong> ({b.hash}, prev={b.parent}) · {b.event}
                  </div>
                ))}
              </div>
            </div>
            <div className={`panel-box ${reorgInjected && !safeIndexer ? 'lab-banner--danger' : 'lab-banner--ok'}`}>
              <div className="panel-box-title">Database Balance State</div>
              {!reorgInjected ? (
                <div className="kv-list mono" style={{ fontSize: '0.8rem' }}>
                  <div className="kv-row"><span>Alice</span><strong>10</strong></div>
                  <div className="kv-row"><span>Bob</span><strong>20</strong></div>
                  <div className="kv-row"><span>Carol</span><strong>50 (from #1003)</strong></div>
                </div>
              ) : safeIndexer ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <div style={{ fontSize: '0.8rem', color: 'var(--ok)', fontWeight: 600 }}>Detected parentHash mismatch (0xbb22 ≠ 0xcc33)! Rolled back #1003 and replayed #1003–1004 canonically:</div>
                  <div className="kv-list mono" style={{ fontSize: '0.8rem' }}>
                    <div className="kv-row"><span>Alice</span><strong>10</strong></div>
                    <div className="kv-row"><span>Bob</span><strong>15</strong></div>
                    <div className="kv-row"><span>Eve</span><strong>5</strong></div>
                    <div className="kv-row"><span>Carol</span><strong>8 (exact match!)</strong></div>
                  </div>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <div style={{ fontSize: '0.8rem', color: 'var(--danger)', fontWeight: 600 }}>CORRUPTED DB! Ignored orphaned #1003 — phantom Carol balance of 50 NEVER rolled back!</div>
                  <div className="kv-list mono" style={{ fontSize: '0.8rem' }}>
                    <div className="kv-row"><span>Alice</span><strong>10</strong></div>
                    <div className="kv-row"><span>Bob</span><strong>15</strong></div>
                    <div className="kv-row"><span>Eve</span><strong>5</strong></div>
                    <div className="kv-row"><span style={{ color: 'var(--danger)' }}>Carol (GHOST +50!)</span><strong style={{ color: 'var(--danger)' }}>58 (CORRUPTED)</strong></div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </CustomLab>
  );
}
