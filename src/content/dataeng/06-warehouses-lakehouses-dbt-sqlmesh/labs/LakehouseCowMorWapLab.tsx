import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { AlertTriangle, CheckCircle2, FileCode2, GitBranch, Layers, RefreshCw, RotateCcw, ShieldCheck } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'cow-mor' | 'wap';
type TableWriteMode = 'cow' | 'mor-pos' | 'mor-eq';
type BlastRadius = 'single' | 'scattered';

interface DataFileState {
  id: string;
  sizeMb: number;
  version: number;
  posDeletes: number;
  eqDeletes: number;
}

export function LakehouseCowMorWapLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('cow-mor');

  // Tab 1: CoW vs MoR
  const [mode, setMode] = useState<TableWriteMode>('cow');
  const [radius, setRadius] = useState<BlastRadius>('scattered');
  const [concurrentWriters, setConcurrentWriters] = useState<boolean>(false);
  const [snapshotId, setSnapshotId] = useState<number>(1);
  const [totalWrittenMb, setTotalWrittenMb] = useState<number>(0);
  const [occRetries, setOccRetries] = useState<number>(0);
  const [files, setFiles] = useState<DataFileState[]>([
    { id: 'part-000.parquet', sizeMb: 100, version: 1, posDeletes: 0, eqDeletes: 0 },
    { id: 'part-001.parquet', sizeMb: 100, version: 1, posDeletes: 0, eqDeletes: 0 },
    { id: 'part-002.parquet', sizeMb: 100, version: 1, posDeletes: 0, eqDeletes: 0 },
    { id: 'part-003.parquet', sizeMb: 100, version: 1, posDeletes: 0, eqDeletes: 0 },
  ]);
  const [cowBanner, setCowBanner] = useState<string>(
    'Snapshot s1: 4 clean Parquet files (400 MB total, 0 delete files). Run an UPDATE/DELETE mutation to compare CoW vs. MoR.'
  );
  const [cowTone, setCowTone] = useState<'default' | 'ok' | 'warn' | 'danger'>('default');

  // Tab 2: WAP
  const [corruptBatch, setCorruptBatch] = useState<boolean>(true);
  const [wapStage, setWapStage] = useState<'init' | 'staged' | 'audited' | 'published'>('init');
  const [auditPassed, setAuditPassed] = useState<boolean | null>(null);
  const [mainSnap, setMainSnap] = useState<string>('s1 (clean, yesterday)');
  const [branchSnap, setBranchSnap] = useState<string>('none');

  const [revision, setRevision] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || revision === 0 || !containerRef.current) return;
    gsap.fromTo(
      containerRef.current.querySelectorAll('[data-lh-pulse]'),
      { scale: 0.98, opacity: 0.85 },
      { scale: 1, opacity: 1, duration: 0.25, ease: 'power2.out' }
    );
  }, [revision, reducedMotion]);

  const readStats = useMemo(() => {
    const totalPos = files.reduce((acc, f) => acc + f.posDeletes, 0);
    const totalEq = files.reduce((acc, f) => acc + f.eqDeletes, 0);
    // Read amplification heuristic: CoW = 1.0x; Pos delete = +0.06x per delete file; Eq delete = +0.25x per eq file (must probe all rows!)
    const readAmp = 1 + totalPos * 0.06 + totalEq * 0.25;
    return { totalPos, totalEq, readAmp };
  }, [files]);

  const runMutation = () => {
    const touchedIndices = radius === 'single' ? [0] : [0, 1, 2, 3];
    let stepWriteMb = 0;

    setFiles((prev) =>
      prev.map((f, idx) => {
        if (!touchedIndices.includes(idx)) return f;
        if (mode === 'cow') {
          stepWriteMb += f.sizeMb; // Rewrites entire 100 MB file!
          return { ...f, version: f.version + 1, posDeletes: 0, eqDeletes: 0 };
        }
        if (mode === 'mor-pos') {
          stepWriteMb += 0.2; // Tiny (file_path, pos) delete file
          return { ...f, posDeletes: f.posDeletes + 1 };
        }
        // mor-eq
        stepWriteMb += 0.1; // Tiny equality key delete file
        return { ...f, eqDeletes: f.eqDeletes + 1 };
      })
    );

    const actualWriteMb =
      mode === 'cow' ? touchedIndices.length * 100 : mode === 'mor-pos' ? touchedIndices.length * 0.2 : 0.4;
    const retryBump = concurrentWriters ? 1 : 0;
    const conflictMultiplier = concurrentWriters && mode === 'cow' ? 2 : 1;

    setTotalWrittenMb((w) => w + actualWriteMb * conflictMultiplier);
    setOccRetries((r) => r + retryBump);
    setSnapshotId((s) => s + 1);

    if (mode === 'cow') {
      setCowTone(radius === 'scattered' || concurrentWriters ? 'danger' : 'warn');
      setCowBanner(
        `CoW Commit s${snapshotId + 1}: Rewrote ${touchedIndices.length} × 100 MB Parquet files (${(
          actualWriteMb * conflictMultiplier
        ).toFixed(0)} MB written${
          concurrentWriters ? ' — OCC conflict forced a full 2× rewrite retry!' : ''
        }). Read amplification stays 1.00×.`
      );
    } else if (mode === 'mor-pos') {
      setCowTone('ok');
      setCowBanner(
        `MoR Positional Delete Commit s${snapshotId + 1}: Wrote only ${actualWriteMb.toFixed(
          1
        )} MB of (file, row_pos) delete files!Fast writes, though SELECT now merges ${
          readStats.totalPos + touchedIndices.length
        } delete files until compaction.`
      );
    } else {
      setCowTone('warn');
      setCowBanner(
        `MoR Equality Delete Commit s${snapshotId + 1}: Wrote 0.4 MB equality-key delete file without scanning existing data files. Watch Read Amplification jump — every future reader must hash-probe equality keys!`
      );
    }
    setRevision((r) => r + 1);
  };

  const runCompaction = () => {
    const cleanFiles = files.map((f) => ({
      ...f,
      version: f.version + 1,
      posDeletes: 0,
      eqDeletes: 0,
    }));
    setFiles(cleanFiles);
    setTotalWrittenMb((w) => w + 400);
    setSnapshotId((s) => s + 1);
    setCowTone('ok');
    setCowBanner(
      `Compaction Complete (s${snapshotId + 1}): Background rewrite merged all delete files into 4 fresh Parquet files (400 MB written). Read Amplification restored to 1.00×!`
    );
    setRevision((r) => r + 1);
  };

  const resetAll = () => {
    setSnapshotId(1);
    setTotalWrittenMb(0);
    setOccRetries(0);
    setFiles([
      { id: 'part-000.parquet', sizeMb: 100, version: 1, posDeletes: 0, eqDeletes: 0 },
      { id: 'part-001.parquet', sizeMb: 100, version: 1, posDeletes: 0, eqDeletes: 0 },
      { id: 'part-002.parquet', sizeMb: 100, version: 1, posDeletes: 0, eqDeletes: 0 },
      { id: 'part-003.parquet', sizeMb: 100, version: 1, posDeletes: 0, eqDeletes: 0 },
    ]);
    setCowBanner('Snapshot s1: 4 clean Parquet files (400 MB total, 0 delete files).');
    setCowTone('default');

    setWapStage('init');
    setAuditPassed(null);
    setMainSnap('s1 (clean, yesterday)');
    setBranchSnap('none');
    setRevision(0);
  };

  return (
    <CustomLab
      title="Open Lakehouse Simulator: CoW vs. MoR & Write-Audit-Publish (WAP)"
      badge="Iceberg / Delta / Nessie"
      actions={
        <div style={{ display: 'flex', gap: '0.4rem' }}>
          <button
            type="button"
            className={`step-btn ${tab === 'cow-mor' ? 'primary' : ''}`}
            onClick={() => setTab('cow-mor')}
          >
            <Layers size={13} /> CoW vs. MoR
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'wap' ? 'primary' : ''}`}
            onClick={() => setTab('wap')}
          >
            <GitBranch size={13} /> WAP Branching
          </button>
          <button type="button" className="step-btn" onClick={resetAll}>
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        {tab === 'cow-mor' ? (
          <>
            <div className="lab-grid-2">
              <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                <div className="panel-box-title">Table Mutation Strategy &amp; Blast Radius</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {(
                    [
                      ['cow', 'Copy-on-Write (CoW)'],
                      ['mor-pos', 'MoR (Positional Deletes)'],
                      ['mor-eq', 'MoR (Equality Deletes)'],
                    ] as [TableWriteMode, string][]
                  ).map(([id, lbl]) => (
                    <button
                      key={id}
                      type="button"
                      className={`step-pill ${mode === id ? 'active' : ''}`}
                      onClick={() => setMode(id)}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Deleted Rows Span:</span>
                  <button
                    type="button"
                    className={`step-btn ${radius === 'single' ? 'active' : ''}`}
                    onClick={() => setRadius('single')}
                  >
                    1% in 1 File
                  </button>
                  <button
                    type="button"
                    className={`step-btn ${radius === 'scattered' ? 'active' : ''}`}
                    onClick={() => setRadius('scattered')}
                  >
                    1% Across ALL 4 Files
                  </button>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  <button
                    type="button"
                    className={`step-btn ${concurrentWriters ? 'danger-active' : ''}`}
                    onClick={() => setConcurrentWriters((v) => !v)}
                  >
                    Concurrent Writers (OCC): {concurrentWriters ? '2 Writers Colliding' : '1 Writer'}
                  </button>
                </div>
              </div>

              <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                <div className="panel-box-title">Execute Commit &amp; Maintenance</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                  <button type="button" className="step-btn primary" onClick={runMutation}>
                    <FileCode2 size={13} /> Run GDPR DELETE / UPDATE
                  </button>
                  <button
                    type="button"
                    className="step-btn"
                    disabled={readStats.totalPos === 0 && readStats.totalEq === 0}
                    onClick={runCompaction}
                  >
                    <RefreshCw size={13} /> Compact Delete Files
                  </button>
                </div>

                <div className="kv-list" style={{ marginTop: '0.2rem' }}>
                  <div className="kv-row">
                    <span>Current Snapshot</span>
                    <strong className="mono">s{snapshotId}</strong>
                  </div>
                  <div className="kv-row">
                    <span>Cumulative Write Amp</span>
                    <strong className="mono" style={{ color: totalWrittenMb > 500 ? 'var(--danger)' : 'var(--accent)' }}>
                      {totalWrittenMb.toFixed(1)} MB written
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>SELECT Read Amplification</span>
                    <strong className="mono" style={{ color: readStats.readAmp > 1.5 ? 'var(--danger)' : 'var(--ok)' }}>
                      {readStats.readAmp.toFixed(2)}× ({readStats.totalPos + readStats.totalEq} delete files)
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>OCC CAS Retries</span>
                    <strong className="mono">{occRetries}</strong>
                  </div>
                </div>
              </div>
            </div>

            <div className="lab-grid-4">
              {files.map((f) => (
                <div key={f.id} className="panel-box" data-lh-pulse>
                  <div className="mono" style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--accent)' }}>
                    {f.id} (v{f.version})
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                    Data: {f.sizeMb} MB Parquet
                  </div>
                  <div className="mono" style={{ fontSize: '0.74rem', marginTop: '0.25rem' }}>
                    PosDel: <strong style={{ color: f.posDeletes > 0 ? 'var(--warn)' : 'var(--ok)' }}>{f.posDeletes}</strong> · EqDel:{' '}
                    <strong style={{ color: f.eqDeletes > 0 ? 'var(--danger)' : 'var(--ok)' }}>{f.eqDeletes}</strong>
                  </div>
                </div>
              ))}
            </div>

            <div
              className={`lab-banner ${
                cowTone === 'ok'
                  ? 'lab-banner--ok'
                  : cowTone === 'warn'
                  ? 'lab-banner--warn'
                  : cowTone === 'danger'
                  ? 'lab-banner--danger'
                  : ''
              }`}
            >
              <div style={{ fontSize: '0.83rem' }}>{cowBanner}</div>
            </div>
          </>
        ) : (
          <>
            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box-title">Write-Audit-Publish (WAP) Pipeline Simulation</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Upstream Payload:</span>
                <button
                  type="button"
                  className={`step-pill ${!corruptBatch ? 'active' : ''}`}
                  onClick={() => setCorruptBatch(false)}
                >
                  Clean Batch (0 nulls, unique PK)
                </button>
                <button
                  type="button"
                  className={`step-pill ${corruptBatch ? 'active' : ''}`}
                  onClick={() => setCorruptBatch(true)}
                >
                  Corrupt Batch (Duplicate PKs + NULLs)
                </button>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                <button
                  type="button"
                  className="step-btn primary"
                  onClick={() => {
                    setWapStage('staged');
                    setAuditPassed(null);
                    setBranchSnap(corruptBatch ? 's2_stage (CORRUPT!)' : 's2_stage (clean)');
                    setRevision((r) => r + 1);
                  }}
                >
                  1. Write to Branch `wap_2026_01`
                </button>
                <button
                  type="button"
                  className="step-btn"
                  disabled={wapStage === 'init'}
                  onClick={() => {
                    setWapStage('audited');
                    setAuditPassed(!corruptBatch);
                    setRevision((r) => r + 1);
                  }}
                >
                  2. Run Quality Audit (SQLMesh/dbt)
                </button>
                <button
                  type="button"
                  className="step-btn primary"
                  disabled={wapStage !== 'audited' || !auditPassed}
                  onClick={() => {
                    setWapStage('published');
                    setMainSnap('s2_stage (fast-forwarded!)');
                    setRevision((r) => r + 1);
                  }}
                >
                  3. Atomic Fast-Forward `main` Tag
                </button>
              </div>
            </div>

            <div className="lab-grid-2">
              <div className="panel-box" data-lh-pulse>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                  Production Ref (`main` — Read by BI &amp; ML)
                </div>
                <div className="mono" style={{ fontSize: '0.9rem', fontWeight: 700 }}>{mainSnap}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                  BI dashboards NEVER see un-audited staging snapshots!
                </div>
              </div>

              <div className="panel-box" data-lh-pulse>
                <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                  Isolated Staging Branch (`wap_2026_01`)
                </div>
                <div className="mono" style={{ fontSize: '0.9rem', fontWeight: 700 }}>{branchSnap}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                  Zero-copy metadata pointer until audit gates pass.
                </div>
              </div>
            </div>

            <div
              className={`lab-banner ${
                wapStage === 'published'
                  ? 'lab-banner--ok'
                  : auditPassed === false
                  ? 'lab-banner--danger'
                  : auditPassed === true
                  ? 'lab-banner--ok'
                  : ''
              }`}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
                {auditPassed === false ? (
                  <AlertTriangle size={17} style={{ flexShrink: 0, marginTop: 2 }} />
                ) : auditPassed === true || wapStage === 'published' ? (
                  <CheckCircle2 size={17} style={{ flexShrink: 0, marginTop: 2 }} />
                ) : (
                  <ShieldCheck size={17} style={{ flexShrink: 0, marginTop: 2 }} />
                )}
                <div style={{ fontSize: '0.83rem' }}>
                  {wapStage === 'init' && 'Click Step 1 to stage data onto an isolated Iceberg/Nessie branch.'}
                  {wapStage === 'staged' &&
                    'Data staged on `wap_2026_01`. Notice `main` is completely unaffected! Click Step 2 to run audit checks.'}
                  {wapStage === 'audited' &&
                    auditPassed === false &&
                    'AUDIT FAILED (Duplicate PKs detected on `wap_2026_01`): Publish blocked! Production `main` stays 100% clean on s1 while engineers inspect `wap_2026_01`.'}
                  {wapStage === 'audited' &&
                    auditPassed === true &&
                    'AUDIT PASSED (0 nulls, 0 dupes): Click Step 3 to atomically swap `main` pointer in O(1) metadata time.'}
                  {wapStage === 'published' &&
                    'PUBLISHED: `main` atomically fast-forwarded to `s2_stage` via single REST catalog pointer swap — zero downtime, zero partial reads.'}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </CustomLab>
  );
}
