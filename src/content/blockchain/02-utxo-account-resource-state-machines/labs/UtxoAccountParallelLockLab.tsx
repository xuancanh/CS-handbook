import { useMemo, useState } from 'react';
import { Cpu, Lock, RotateCcw, Zap } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type WorkloadKey = 'disjoint' | 'hot-dex' | 'mixed';

interface SimTx {
  id: string;
  label: string;
  reads: string[];
  writes: string[];
}

const WORKLOADS: Record<WorkloadKey, { title: string; desc: string; txs: SimTx[] }> = {
  disjoint: {
    title: 'Disjoint Payments',
    desc: '8 independent user transfers touching distinct accounts/UTXOs.',
    txs: [
      { id: 'T0', label: 'A→B', reads: ['A', 'B'], writes: ['A', 'B'] },
      { id: 'T1', label: 'C→D', reads: ['C', 'D'], writes: ['C', 'D'] },
      { id: 'T2', label: 'E→F', reads: ['E', 'F'], writes: ['E', 'F'] },
      { id: 'T3', label: 'G→H', reads: ['G', 'H'], writes: ['G', 'H'] },
      { id: 'T4', label: 'I→J', reads: ['I', 'J'], writes: ['I', 'J'] },
      { id: 'T5', label: 'K→L', reads: ['K', 'L'], writes: ['K', 'L'] },
      { id: 'T6', label: 'M→N', reads: ['M', 'N'], writes: ['M', 'N'] },
      { id: 'T7', label: 'O→P', reads: ['O', 'P'], writes: ['O', 'P'] },
    ],
  },
  'hot-dex': {
    title: 'Hot DEX Pool',
    desc: '6 swaps contending on one shared USDC/SOL pool state account.',
    txs: [
      { id: 'T0', label: 'Swap A', reads: ['Pool', 'A'], writes: ['Pool', 'A'] },
      { id: 'T1', label: 'Swap B', reads: ['Pool', 'B'], writes: ['Pool', 'B'] },
      { id: 'T2', label: 'Read Quote', reads: ['Pool'], writes: [] },
      { id: 'T3', label: 'Swap C', reads: ['Pool', 'C'], writes: ['Pool', 'C'] },
      { id: 'T4', label: 'Read TVL', reads: ['Pool'], writes: [] },
      { id: 'T5', label: 'C→D Pay', reads: ['C', 'D'], writes: ['C', 'D'] },
      { id: 'T6', label: 'Swap D', reads: ['Pool', 'E'], writes: ['Pool', 'E'] },
      { id: 'T7', label: 'Swap F', reads: ['Pool', 'F'], writes: ['Pool', 'F'] },
    ],
  },
  mixed: {
    title: 'Mixed Block',
    desc: 'Oracle reads (shared RO lock) + 2 DEX pools + peer transfers.',
    txs: [
      { id: 'T0', label: 'Oracle R1', reads: ['Orac'], writes: ['U1'] },
      { id: 'T1', label: 'Oracle R2', reads: ['Orac'], writes: ['U2'] },
      { id: 'T2', label: 'DEX1 A', reads: ['P1', 'Orac'], writes: ['P1', 'A'] },
      { id: 'T3', label: 'DEX2 B', reads: ['P2', 'Orac'], writes: ['P2', 'B'] },
      { id: 'T4', label: 'DEX1 C', reads: ['P1'], writes: ['P1', 'C'] },
      { id: 'T5', label: 'Pay D→E', reads: ['D', 'E'], writes: ['D', 'E'] },
      { id: 'T6', label: 'DEX2 F', reads: ['P2'], writes: ['P2', 'F'] },
      { id: 'T7', label: 'Orac Upd', reads: ['Orac'], writes: ['Orac'] },
    ],
  },
};

function conflicts(a: SimTx, b: SimTx): boolean {
  const aWrite = new Set(a.writes);
  const bWrite = new Set(b.writes);
  const aAll = new Set([...a.reads, ...a.writes]);
  const bAll = new Set([...b.reads, ...b.writes]);
  for (const k of aWrite) if (bAll.has(k)) return true;
  for (const k of bWrite) if (aAll.has(k)) return true;
  return false;
}

export function UtxoAccountParallelLockLab() {
  const { reducedMotion } = useSlidePlayback();
  const [workload, setWorkload] = useState<WorkloadKey>('hot-dex');
  const [cores, setCores] = useState(4);
  const [extraPoolWrite, setExtraPoolWrite] = useState(false);

  const txs = useMemo(() => {
    const base = WORKLOADS[workload].txs;
    if (!extraPoolWrite) return base;
    return base.map((tx, idx) =>
      idx === 2 || idx === 4
        ? { ...tx, writes: Array.from(new Set([...tx.writes, 'Pool'])) }
        : tx
    );
  }, [workload, extraPoolWrite]);

  // Schedule transactions greedily into parallel execution waves obeying RW lock rules
  const schedule = useMemo(() => {
    const waves: SimTx[][] = [];
    const remaining = [...txs];
    while (remaining.length > 0) {
      const wave: SimTx[] = [];
      for (let i = 0; i < remaining.length; ) {
        if (wave.length >= cores) break;
        const candidate = remaining[i];
        const hasConflict = wave.some((w) => conflicts(w, candidate));
        if (!hasConflict) {
          wave.push(candidate);
          remaining.splice(i, 1);
        } else {
          i++;
        }
      }
      waves.push(wave);
    }
    return waves;
  }, [txs, cores]);

  const sequentialWaves = txs.length;
  const parallelWaves = schedule.length;
  const speedup = sequentialWaves / Math.max(1, parallelWaves);

  // Pairwise conflict count
  const conflictCount = useMemo(() => {
    let c = 0;
    for (let i = 0; i < txs.length; i++) {
      for (let j = i + 1; j < txs.length; j++) {
        if (conflicts(txs[i], txs[j])) c++;
      }
    }
    return c;
  }, [txs]);

  // Estimate UTXO vs Account vs Sealevel summary stats
  const utxoOutputsCreated = txs.reduce((acc, t) => acc + Math.max(1, t.writes.length), 0);

  return (
    <CustomLab
      title="UTXO, Account & Parallel RW Lock Scheduler Lab"
      badge="Interactive Lab"
      actions={
        <button
          type="button"
          className="step-btn"
          onClick={() => {
            setWorkload('hot-dex');
            setCores(4);
            setExtraPoolWrite(false);
          }}
        >
          <RotateCcw size={13} /> Reset
        </button>
      }
    >
      <div className={`lab-banner ${speedup >= 3 ? 'lab-banner--ok' : speedup >= 1.8 ? 'lab-banner--warn' : 'lab-banner--danger'}`}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.84rem' }}>
          <Zap size={16} color={speedup >= 3 ? 'var(--ok)' : speedup >= 1.8 ? 'var(--warn)' : 'var(--danger)'} />
          <span>
            <strong>{parallelWaves} wave{parallelWaves === 1 ? '' : 's'}</strong> on <strong>{cores} cores</strong> (vs. {sequentialWaves} sequential) →{' '}
            <strong>{speedup.toFixed(2)}× speedup</strong> · {conflictCount} pairwise RW conflicts.
          </span>
        </div>
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          {(['disjoint', 'hot-dex', 'mixed'] as WorkloadKey[]).map((k) => (
            <button
              key={k}
              type="button"
              className={`step-btn ${workload === k ? 'active' : ''}`}
              onClick={() => setWorkload(k)}
            >
              {WORKLOADS[k].title}
            </button>
          ))}
        </div>
      </div>

      <div className="lab-grid-2">
        <div className="panel-box" style={{ minWidth: 0 }}>
          <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Cpu size={13} /> Parallel Execution Lanes (Sealevel RW Locks)
          </div>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 0 }}>
            {WORKLOADS[workload].desc} Shared read-only (RO) locks run concurrently; any write-read or write-write overlap forces serialization into a later wave.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
            {schedule.map((wave, wi) => (
              <div
                key={wi}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '64px minmax(0, 1fr)',
                  alignItems: 'center',
                  gap: '0.5rem',
                }}
              >
                <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 700 }}>
                  Wave {wi + 1}
                </span>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: `repeat(${cores}, minmax(0, 1fr))`,
                    gap: '0.35rem',
                  }}
                >
                  {Array.from({ length: cores }).map((_, lane) => {
                    const tx = wave[lane];
                    if (!tx) {
                      return (
                        <div
                          key={lane}
                          style={{
                            border: '1px dashed var(--border-strong)',
                            borderRadius: 'var(--radius-xs)',
                            padding: '0.4rem 0.3rem',
                            textAlign: 'center',
                            fontSize: '0.7rem',
                            color: 'var(--text-faint)',
                          }}
                        >
                          idle
                        </div>
                      );
                    }
                    const isReadOnly = tx.writes.length === 0;
                    return (
                      <div
                        key={tx.id}
                        style={{
                          border: `1px solid ${isReadOnly ? 'var(--teal-border)' : 'var(--accent-border)'}`,
                          background: isReadOnly ? 'var(--teal-soft)' : 'var(--accent-soft)',
                          borderRadius: 'var(--radius-xs)',
                          padding: '0.35rem 0.45rem',
                          fontSize: '0.72rem',
                          transition: reducedMotion ? 'none' : 'all 180ms ease',
                        }}
                      >
                        <div style={{ fontWeight: 700, color: isReadOnly ? 'var(--teal)' : 'var(--accent)' }}>
                          {tx.id}: {tx.label}
                        </div>
                        <div className="mono" style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          W:[{tx.writes.join(',') || '∅'}] R:[{tx.reads.join(',')}]
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="panel-box" style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
          <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', marginBottom: 0 }}>
            <Lock size={13} /> Lock Granularity &amp; Model Comparison
          </div>

          <label className="slider-control">
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
              <span>Worker threads (cores)</span>
              <strong className="mono">{cores} lanes</strong>
            </div>
            <input
              type="range"
              min={1}
              max={8}
              step={1}
              value={cores}
              onChange={(e) => setCores(Number(e.target.value))}
            />
          </label>

          <label style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.8rem', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={extraPoolWrite}
              onChange={(e) => setExtraPoolWrite(e.target.checked)}
            />
            <span>Force T2 &amp; T4 to declare unnecessary <code className="mono">W:[Pool]</code> lock (over-locking bug)</span>
          </label>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              gap: '0.5rem',
            }}
          >
            <div style={{ border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', padding: '0.55rem', background: 'var(--bg-subtle)' }}>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>EVM Sequential</div>
              <div className="mono" style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--warn)' }}>{sequentialWaves} waves</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>1 shared global nonce/state</div>
            </div>
            <div style={{ border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', padding: '0.55rem', background: 'var(--bg-subtle)' }}>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Sealevel / RW Locks</div>
              <div className="mono" style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--ok)' }}>{parallelWaves} waves</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>Amdahl bound from Pool</div>
            </div>
            <div style={{ border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', padding: '0.55rem', background: 'var(--bg-subtle)' }}>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>UTXO Set Churn</div>
              <div className="mono" style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--accent)' }}>{utxoOutputsCreated} out</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>No global account nonce</div>
            </div>
            <div style={{ border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', padding: '0.55rem', background: 'var(--bg-subtle)' }}>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Sui Owned Objects</div>
              <div className="mono" style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--purple)' }}>
                {workload === 'disjoint' ? 'Fast Path' : 'Consensus'}
              </div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                {workload === 'disjoint' ? 'Byzantine Broadcast only' : 'Shared Pool needs DAG-BFT'}
              </div>
            </div>
          </div>

          <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', borderTop: '1px solid var(--border)', paddingTop: '0.5rem' }}>
            <strong>Key insight:</strong> Adding more CPU cores helps <em>Disjoint Payments</em> scale linearly, but hits an immediate wall on <em>Hot DEX Pool</em> because all swaps serialize on <code className="mono">W:[Pool]</code>. Over-declaring read-only accounts as writable destroys concurrency.
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
