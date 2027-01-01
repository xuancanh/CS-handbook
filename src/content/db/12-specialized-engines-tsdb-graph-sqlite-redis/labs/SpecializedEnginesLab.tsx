import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  Activity,
  AlertTriangle,
  Cpu,
  Database,
  HardDrive,
  Lock,
  RotateCcw,
  Zap,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type LabTab = 'tsdb' | 'sqlite' | 'redis';

interface TsdbSample {
  idx: number;
  ts: number;
  val: number;
  delta: number;
  dod: number;
  tsBits: number;
  tsRule: string;
  xorNote: string;
  valBits: number;
}

const TSDB_REGULAR_SAMPLES: TsdbSample[] = [
  {
    idx: 0,
    ts: 1700000000,
    val: 42.5,
    delta: 0,
    dod: 0,
    tsBits: 64,
    tsRule: 'header base t₀ (64b)',
    xorNote: 'raw IEEE-754 float64 (64b)',
    valBits: 64,
  },
  {
    idx: 1,
    ts: 1700000060,
    val: 42.5,
    delta: 60,
    dod: 0,
    tsBits: 14,
    tsRule: 'first delta=60s (14b)',
    xorNote: 'XOR = 0x0 → control bit "0" (1b)',
    valBits: 1,
  },
  {
    idx: 2,
    ts: 1700000120,
    val: 42.5,
    delta: 60,
    dod: 0,
    tsBits: 1,
    tsRule: 'DoD = 0 → bit "0" (1b)',
    xorNote: 'XOR = 0x0 → control bit "0" (1b)',
    valBits: 1,
  },
  {
    idx: 3,
    ts: 1700000180,
    val: 42.75,
    delta: 60,
    dod: 0,
    tsBits: 1,
    tsRule: 'DoD = 0 → bit "0" (1b)',
    xorNote: 'new window "11" + 5b lead + 6b len + 1b sig (14b)',
    valBits: 14,
  },
  {
    idx: 4,
    ts: 1700000240,
    val: 42.75,
    delta: 60,
    dod: 0,
    tsBits: 1,
    tsRule: 'DoD = 0 → bit "0" (1b)',
    xorNote: 'XOR = 0x0 → control bit "0" (1b)',
    valBits: 1,
  },
];

const TSDB_JITTER_SAMPLES: TsdbSample[] = [
  TSDB_REGULAR_SAMPLES[0],
  TSDB_REGULAR_SAMPLES[1],
  {
    idx: 2,
    ts: 1700000122,
    val: 42.81,
    delta: 62,
    dod: 2,
    tsBits: 9,
    tsRule: 'DoD=+2 ∈ [-63,64] → "10" + 7b (9b)',
    xorNote: 'new window "11" + 5b + 6b + 43b mantissa (56b)',
    valBits: 56,
  },
  {
    idx: 3,
    ts: 1700000179,
    val: 42.75,
    delta: 57,
    dod: -5,
    tsBits: 9,
    tsRule: 'DoD=-5 ∈ [-63,64] → "10" + 7b (9b)',
    xorNote: 'reuses prev zero window → "10" + 43b (45b)',
    valBits: 45,
  },
  {
    idx: 4,
    ts: 1700000241,
    val: 42.75,
    delta: 62,
    dod: 5,
    tsBits: 9,
    tsRule: 'DoD=+5 ∈ [-63,64] → "10" + 7b (9b)',
    xorNote: 'XOR = 0x0 → control bit "0" (1b)',
    valBits: 1,
  },
];

export function SpecializedEnginesLab() {
  const { reducedMotion } = useSlidePlayback();
  const stageRef = useRef<HTMLDivElement>(null);

  const [tab, setTab] = useState<LabTab>('tsdb');

  // Tab 1: TSDB Gorilla + Cardinality
  const [jitterMode, setJitterMode] = useState<'regular' | 'jitter'>('regular');
  const [unboundedLabel, setUnboundedLabel] = useState(false);

  // Tab 2: SQLite WAL vs Rollback
  const [journalMode, setJournalMode] = useState<'WAL' | 'DELETE'>('WAL');
  const [beginMode, setBeginMode] = useState<'DEFERRED' | 'IMMEDIATE'>('DEFERRED');
  const [longReaderPinned, setLongReaderPinned] = useState(false);
  const [walFrames, setWalFrames] = useState(120);
  const [pinnedReadMark, setPinnedReadMark] = useState(120);
  const [checkpointedFrame, setCheckpointedFrame] = useState(120);
  const [sqliteLog, setSqliteLog] = useState(
    'Ready in WAL mode: readers read stable snapshots from db + -wal without blocking the single writer.'
  );
  const [sqliteBusyFault, setSqliteBusyFault] = useState(false);

  // Tab 3: Redis BGSAVE COW
  const [bgsaveActive, setBgsaveActive] = useState(true);
  const [writeChurnPct, setWriteChurnPct] = useState(35);
  const [thpEnabled, setThpEnabled] = useState(false);

  const samples = jitterMode === 'regular' ? TSDB_REGULAR_SAMPLES : TSDB_JITTER_SAMPLES;

  const tsdbStats = useMemo(() => {
    const rawBits = samples.length * 128; // 8B ts + 8B float64
    const totalBits = samples.reduce((acc, s) => acc + s.tsBits + s.valBits, 0);
    const bytesPerSample = totalBits / (samples.length * 8);
    const ratio = rawBits / totalBits;
    const activeSeries = unboundedLabel ? 240_000 : 2_400;
    const headRamMb = Math.round((activeSeries * 6.5) / 1024); // ~6.5 KB/active series in Head + postings
    return {
      rawBits,
      totalBits,
      bytesPerSample,
      ratio,
      activeSeries,
      headRamMb,
    };
  }, [samples, unboundedLabel]);

  const redisStats = useMemo(() => {
    const baseRssGb = 16;
    const hostRamGb = 24;
    // With 2 MiB THP, even sparse writes touch almost every 2 MiB hugepage much faster
    const effectiveDirtyRatio = !bgsaveActive
      ? 0
      : thpEnabled
        ? Math.min(1, 1 - Math.pow(1 - writeChurnPct / 100, 12))
        : writeChurnPct / 100;
    const cowGb = Number((baseRssGb * effectiveDirtyRatio).toFixed(1));
    const totalGb = Number((baseRssGb + cowGb).toFixed(1));
    const oomRisk = totalGb >= hostRamGb;
    return {
      baseRssGb,
      hostRamGb,
      cowGb,
      totalGb,
      effectivePct: Math.round(effectiveDirtyRatio * 100),
      oomRisk,
    };
  }, [bgsaveActive, writeChurnPct, thpEnabled]);

  useGSAP(
    () => {
      if (reducedMotion || !stageRef.current) return;
      gsap.fromTo(
        stageRef.current,
        { opacity: 0.72, y: 4 },
        { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out' }
      );
    },
    { dependencies: [tab, jitterMode, unboundedLabel, journalMode, walFrames, bgsaveActive, writeChurnPct, thpEnabled] }
  );

  const handleToggleReader = () => {
    if (journalMode === 'DELETE') {
      setLongReaderPinned((p) => {
        const next = !p;
        setSqliteBusyFault(next);
        setSqliteLog(
          next
            ? 'DELETE Rollback Mode: Long Reader holds a SHARED lock on the main .db file — any writer upgrading to RESERVED/EXCLUSIVE fails or stalls!'
            : 'Released SHARED lock on main .db file.'
        );
        return next;
      });
      return;
    }
    setLongReaderPinned((p) => {
      const next = !p;
      if (next) {
        setPinnedReadMark(walFrames);
        setSqliteLog(
          `Opened Long Reader Tx-R1 pinned at wal-index mark = frame ${walFrames}. Concurrent writers still succeed, but checkpoint cannot reclaim frames > ${walFrames}!`
        );
      } else {
        setSqliteLog('Closed Long Reader Tx-R1 — checkpoint can now advance freely to the latest committed frame.');
      }
      setSqliteBusyFault(false);
      return next;
    });
  };

  const handleWriteBatch = () => {
    if (journalMode === 'DELETE' && longReaderPinned) {
      setSqliteBusyFault(true);
      setSqliteLog(
        'SQLITE_BUSY! Rollback DELETE journal cannot acquire EXCLUSIVE lock while Tx-R1 holds a SHARED read lock.'
      );
      return;
    }
    if (beginMode === 'DEFERRED' && journalMode === 'WAL') {
      // Simulate read-then-write upgrade conflict vs concurrent writer
      setSqliteBusyFault(true);
      setSqliteLog(
        'SQLITE_BUSY (even with busy_timeout)! Two BEGIN DEFERRED transactions read snapshot N, then both tried to upgrade to a write lock — SQLite aborts immediately to avoid a deadlock!'
      );
      return;
    }
    setSqliteBusyFault(false);
    setWalFrames((f) => {
      const next = f + 400;
      setSqliteLog(
        journalMode === 'WAL'
          ? `BEGIN IMMEDIATE serialized cleanly: appended +400 frames sequentially to -wal (now ${next} frames). Readers remain unblocked!`
          : `Acquired EXCLUSIVE lock, wrote rollback journal, dirtied .db pages, synced & deleted journal.`
      );
      return next;
    });
  };

  const handleCheckpoint = (kind: 'PASSIVE' | 'TRUNCATE') => {
    if (journalMode === 'DELETE') {
      setSqliteLog('No -wal file in DELETE rollback mode — changes were written directly into main .db.');
      return;
    }
    if (longReaderPinned && kind === 'TRUNCATE') {
      setSqliteBusyFault(true);
      setSqliteLog(
        `PRAGMA wal_checkpoint(TRUNCATE) returned busy=1! Tx-R1 pins read mark at frame ${pinnedReadMark}, blocking reset of -wal (${walFrames} frames stranded on disk!).`
      );
      return;
    }
    const target = longReaderPinned ? pinnedReadMark : walFrames;
    setCheckpointedFrame(target);
    if (!longReaderPinned && kind === 'TRUNCATE') {
      setWalFrames(0);
      setCheckpointedFrame(0);
      setPinnedReadMark(0);
      setSqliteBusyFault(false);
      setSqliteLog('PRAGMA wal_checkpoint(TRUNCATE) succeeded: flushed all frames to .db and truncated -wal back to 0 bytes!');
    } else {
      setSqliteBusyFault(false);
      setSqliteLog(
        longReaderPinned
          ? `PASSIVE checkpoint copied frames up to read mark ${target} into .db, but frames ${target + 1}..${walFrames} remain pinned in -wal by Tx-R1!`
          : `PASSIVE checkpoint copied all ${target} frames into .db without blocking readers.`
      );
    }
  };

  const handleReset = () => {
    setJitterMode('regular');
    setUnboundedLabel(false);
    setJournalMode('WAL');
    setBeginMode('DEFERRED');
    setLongReaderPinned(false);
    setWalFrames(120);
    setPinnedReadMark(120);
    setCheckpointedFrame(120);
    setSqliteBusyFault(false);
    setSqliteLog('Reset to WAL baseline.');
    setBgsaveActive(true);
    setWriteChurnPct(35);
    setThpEnabled(false);
  };

  return (
    <CustomLab
      title="Specialized Engines Internals Lab"
      badge="TSDB · SQLite WAL · Redis COW"
      actions={
        <>
          <button
            type="button"
            className={`step-btn ${tab === 'tsdb' ? 'active' : ''}`}
            onClick={() => setTab('tsdb')}
          >
            <Activity size={13} /> TSDB Gorilla &amp; Cardinality
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'sqlite' ? 'active' : ''}`}
            onClick={() => setTab('sqlite')}
          >
            <Database size={13} /> SQLite WAL &amp; Busy
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'redis' ? 'active' : ''}`}
            onClick={() => setTab('redis')}
          >
            <Cpu size={13} /> Redis BGSAVE COW
          </button>
          <button type="button" className="step-btn" onClick={handleReset}>
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      <div ref={stageRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
        {tab === 'tsdb' && (
          <>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.32rem' }}>
                <button
                  type="button"
                  className={`step-btn ${jitterMode === 'regular' ? 'active' : ''}`}
                  onClick={() => setJitterMode('regular')}
                >
                  Regular 60s Scrape (DoD = 0)
                </button>
                <button
                  type="button"
                  className={`step-btn ${jitterMode === 'jitter' ? 'active' : ''}`}
                  onClick={() => setJitterMode('jitter')}
                >
                  Jittery ±2s Scrape + Varying Floats
                </button>
              </div>
              <button
                type="button"
                className={`step-btn ${unboundedLabel ? 'active' : ''}`}
                style={unboundedLabel ? { borderColor: 'var(--danger)', color: 'var(--danger)' } : undefined}
                onClick={() => setUnboundedLabel((v) => !v)}
              >
                <AlertTriangle size={13} />{' '}
                {unboundedLabel ? 'pod_uid Label ON (240k Series!)' : 'Add Unbounded pod_uid Label'}
              </button>
            </div>

            <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
              <div className="panel-box" style={{ minWidth: 0, padding: '0.55rem 0.7rem' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                  Gorilla Bit-Stream Trace (5 Samples · Raw = 640 bits / 80 B)
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.26rem' }}>
                  {samples.map((s) => (
                    <div
                      key={s.idx}
                      className="mono"
                      style={{
                        fontSize: '0.7rem',
                        padding: '0.24rem 0.4rem',
                        borderRadius: 4,
                        background: 'var(--bg-subtle)',
                        border: '1px solid var(--border)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: '0.4rem',
                      }}
                    >
                      <span>
                        t{s.idx}: Δ={s.delta}s, v={s.val}
                      </span>
                      <span style={{ color: s.tsBits + s.valBits <= 10 ? 'var(--ok)' : 'var(--warn)', fontWeight: 700 }}>
                        {s.tsBits}b ts + {s.valBits}b val = {s.tsBits + s.valBits}b
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="panel-box" style={{ minWidth: 0, padding: '0.55rem 0.7rem' }}>
                <div className="panel-box-title" style={{ color: unboundedLabel ? 'var(--danger)' : 'var(--ok)' }}>
                  TSDB Compression &amp; Inverted Index Footprint
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.35rem', marginBottom: '0.4rem' }}>
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.32rem 0.45rem', background: 'var(--bg-subtle)' }}>
                    <div style={{ fontSize: '0.67rem', color: 'var(--text-muted)' }}>Compressed Stream</div>
                    <div className="mono" style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--accent)' }}>
                      {tsdbStats.totalBits} bits ({tsdbStats.ratio.toFixed(1)}×)
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.32rem 0.45rem', background: 'var(--bg-subtle)' }}>
                    <div style={{ fontSize: '0.67rem', color: 'var(--text-muted)' }}>Avg Bytes / Sample</div>
                    <div className="mono" style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--ok)' }}>
                      {tsdbStats.bytesPerSample.toFixed(2)} B (vs 16 B)
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.32rem 0.45rem', background: 'var(--bg-subtle)' }}>
                    <div style={{ fontSize: '0.67rem', color: 'var(--text-muted)' }}>Active Series |S|</div>
                    <div className="mono" style={{ fontSize: '0.88rem', fontWeight: 700, color: unboundedLabel ? 'var(--danger)' : 'var(--text)' }}>
                      {tsdbStats.activeSeries.toLocaleString()}
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.32rem 0.45rem', background: 'var(--bg-subtle)' }}>
                    <div style={{ fontSize: '0.67rem', color: 'var(--text-muted)' }}>Head + Postings RAM</div>
                    <div className="mono" style={{ fontSize: '0.88rem', fontWeight: 700, color: unboundedLabel ? 'var(--danger)' : 'var(--ok)' }}>
                      {tsdbStats.headRamMb >= 1024 ? `${(tsdbStats.headRamMb / 1024).toFixed(2)} GB` : `${tsdbStats.headRamMb} MB`}
                    </div>
                  </div>
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                  {unboundedLabel
                    ? 'Cardinality Explosion! Each ephemeral pod_uid mints a brand-new series ID, XOR chunk buffer, and inverted-index posting entry — starving RAM before compaction even runs.'
                    : 'Healthy TSDB regime: bounded label sets keep chunk buffers warm in Head RAM and DoD=0 compresses timestamps to 1 bit/sample.'}
                </div>
              </div>
            </div>
          </>
        )}

        {tab === 'sqlite' && (
          <>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.32rem' }}>
                <button
                  type="button"
                  className={`step-btn ${journalMode === 'WAL' ? 'active' : ''}`}
                  onClick={() => {
                    setJournalMode('WAL');
                    setSqliteBusyFault(false);
                    setSqliteLog('Switched to PRAGMA journal_mode=WAL: readers & writer run concurrently via -wal + -shm.');
                  }}
                >
                  journal_mode = WAL
                </button>
                <button
                  type="button"
                  className={`step-btn ${journalMode === 'DELETE' ? 'active' : ''}`}
                  onClick={() => {
                    setJournalMode('DELETE');
                    setSqliteBusyFault(false);
                    setSqliteLog('Switched to legacy DELETE rollback journal: writer needs EXCLUSIVE lock on main .db!');
                  }}
                >
                  journal_mode = DELETE
                </button>
                <button
                  type="button"
                  className={`step-btn ${beginMode === 'IMMEDIATE' ? 'active' : ''}`}
                  onClick={() => setBeginMode((m) => (m === 'DEFERRED' ? 'IMMEDIATE' : 'DEFERRED'))}
                >
                  <Lock size={13} /> Txn: BEGIN {beginMode}
                </button>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.32rem' }}>
                <button
                  type="button"
                  className={`step-btn ${longReaderPinned ? 'active' : ''}`}
                  onClick={handleToggleReader}
                >
                  {longReaderPinned ? 'Close Long Reader (Tx-R1)' : 'Pin Long Reader (Tx-R1)'}
                </button>
                <button type="button" className="step-btn primary" onClick={handleWriteBatch}>
                  <Zap size={13} /> Write +400 Frames
                </button>
                <button type="button" className="step-btn" onClick={() => handleCheckpoint('PASSIVE')}>
                  Checkpoint (PASSIVE)
                </button>
                <button type="button" className="step-btn" onClick={() => handleCheckpoint('TRUNCATE')}>
                  Checkpoint (TRUNCATE)
                </button>
              </div>
            </div>

            <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
              <div className="panel-box" style={{ minWidth: 0, padding: '0.55rem 0.7rem' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                  SQLite File &amp; <code style={{ textTransform: 'none' }}>-shm</code> Wal-Index State
                </div>
                <div className="mono" style={{ fontSize: '0.73rem', display: 'flex', flexDirection: 'column', gap: '0.28rem' }}>
                  <div>main .db checkpointed mxFrame: <strong>{checkpointedFrame}</strong></div>
                  <div>-wal appended frames: <strong style={{ color: walFrames > 1000 ? 'var(--danger)' : 'var(--accent)' }}>{journalMode === 'WAL' ? walFrames : 0}</strong> ({journalMode === 'WAL' ? `${((walFrames * 4) / 1024).toFixed(2)} MB` : 'unused'})</div>
                  <div>-shm reader mark (Tx-R1): <strong style={{ color: longReaderPinned ? 'var(--warn)' : 'var(--ok)' }}>{longReaderPinned ? `PINNED @ frame ${pinnedReadMark}` : 'none (unpinned)'}</strong></div>
                  <div>Write txn mode: <strong style={{ color: beginMode === 'DEFERRED' ? 'var(--danger)' : 'var(--ok)' }}>BEGIN {beginMode}</strong></div>
                </div>
              </div>

              <div
                className={`lab-banner ${sqliteBusyFault ? 'lab-banner--danger' : 'lab-banner--ok'}`}
                style={{ minWidth: 0, margin: 0, display: 'flex', alignItems: 'center' }}
              >
                <span style={{ fontSize: '0.78rem' }}>{sqliteLog}</span>
              </div>
            </div>
          </>
        )}

        {tab === 'redis' && (
          <>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.32rem' }}>
                <button
                  type="button"
                  className={`step-btn ${bgsaveActive ? 'active' : ''}`}
                  onClick={() => setBgsaveActive((v) => !v)}
                >
                  <HardDrive size={13} /> {bgsaveActive ? 'BGSAVE fork() Running' : 'Trigger BGSAVE fork()'}
                </button>
                {[0, 25, 60, 95].map((pct) => (
                  <button
                    key={pct}
                    type="button"
                    className={`step-btn ${writeChurnPct === pct ? 'active' : ''}`}
                    onClick={() => setWriteChurnPct(pct)}
                  >
                    Write Churn {pct}%
                  </button>
                ))}
              </div>
              <button
                type="button"
                className={`step-btn ${thpEnabled ? 'active' : ''}`}
                style={thpEnabled ? { borderColor: 'var(--danger)', color: 'var(--danger)' } : undefined}
                onClick={() => setThpEnabled((v) => !v)}
              >
                {thpEnabled ? 'THP = always (2 MiB Pages!)' : 'THP = never (4 KiB Pages)'}
              </button>
            </div>

            <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
              <div className="panel-box" style={{ minWidth: 0, padding: '0.55rem 0.7rem' }}>
                <div className="panel-box-title" style={{ color: redisStats.oomRisk ? 'var(--danger)' : 'var(--accent)' }}>
                  Host RAM Budget ({redisStats.hostRamGb} GB VM · {redisStats.baseRssGb} GB Redis Dataset)
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.38rem' }}>
                  <div style={{ height: 22, borderRadius: 6, background: 'var(--bg-subtle)', border: '1px solid var(--border)', overflow: 'hidden', display: 'flex' }}>
                    <div
                      style={{
                        width: `${Math.min(100, (redisStats.baseRssGb / redisStats.hostRamGb) * 100)}%`,
                        background: 'var(--accent)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '0.68rem',
                        color: '#fff',
                        fontWeight: 700,
                      }}
                    >
                      Parent RSS: {redisStats.baseRssGb} GB
                    </div>
                    {redisStats.cowGb > 0 && (
                      <div
                        style={{
                          width: `${Math.min(100 - (redisStats.baseRssGb / redisStats.hostRamGb) * 100, (redisStats.cowGb / redisStats.hostRamGb) * 100)}%`,
                          background: redisStats.oomRisk ? 'var(--danger)' : 'var(--warn)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '0.68rem',
                          color: '#fff',
                          fontWeight: 700,
                        }}
                      >
                        COW +{redisStats.cowGb} GB
                      </div>
                    )}
                  </div>
                  <div className="mono" style={{ fontSize: '0.73rem', display: 'flex', justifyContent: 'space-between' }}>
                    <span>Effective dirty pages: {redisStats.effectivePct}%</span>
                    <span style={{ color: redisStats.oomRisk ? 'var(--danger)' : 'var(--ok)', fontWeight: 700 }}>
                      Total = {redisStats.totalGb} GB / {redisStats.hostRamGb} GB
                    </span>
                  </div>
                </div>
              </div>

              <div
                className={`lab-banner ${redisStats.oomRisk ? 'lab-banner--danger' : 'lab-banner--ok'}`}
                style={{ minWidth: 0, margin: 0, display: 'flex', alignItems: 'center' }}
              >
                <span style={{ fontSize: '0.78rem' }}>
                  {!bgsaveActive
                    ? 'No background fork() running: child COW overhead is 0 GB.'
                    : redisStats.oomRisk
                      ? `OOM KILLER TRIGGERED! Parent + Child COW (${redisStats.totalGb} GB) exceeds ${redisStats.hostRamGb} GB RAM. ${thpEnabled ? '2 MiB Transparent Huge Pages amplified sparse writes into ~100% page duplication!' : 'Heavy write churn copied nearly the full 16 GB dataset during BGSAVE.'}`
                      : `Safe within ${redisStats.hostRamGb} GB RAM: OS Copy-on-Write only duplicates modified ${thpEnabled ? '2 MiB hugepages' : '4 KiB pages'} (+${redisStats.cowGb} GB).`}
                </span>
              </div>
            </div>
          </>
        )}
      </div>
    </CustomLab>
  );
}
