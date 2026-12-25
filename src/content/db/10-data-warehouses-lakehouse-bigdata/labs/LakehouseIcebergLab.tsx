import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  Clock,
  Database,
  FileCode2,
  Filter,
  HardDrive,
  Layers,
  Plus,
  RotateCcw,
  Scissors,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type WriteMode = 'cow' | 'mor';

type LabActionEvent =
  | { kind: 'INSERT' }
  | { kind: 'DELETE'; mode: WriteMode }
  | { kind: 'COMPACT' };

interface DataFileSpec {
  id: string;
  label: string;
  manifestId: string;
  partition: string;
  minAmount: number;
  maxAmount: number;
  sizeMb: number;
  rows: number;
  kind: 'data' | 'delete';
  targetFileId?: string;
  note?: string;
}

interface ManifestSpec {
  id: string;
  label: string;
  partitionRange: string;
  minPartition: string;
  maxPartition: string;
  kind: 'data' | 'delete';
  fileIds: string[];
}

interface SnapshotSpec {
  id: string;
  version: number;
  op: string;
  summary: string;
  manifestIds: string[];
  writeBytesKb: number;
  writeModeUsed?: WriteMode;
}

interface LabEngineState {
  writeMode: WriteMode;
  events: LabActionEvent[];
  selectedSnapshotId: string | 'LATEST';
  filterActive: boolean;
  lastActionLabel: string;
  lastWriteKb: number;
  lastWriteKind: 'init' | 'insert' | 'delete-cow' | 'delete-mor' | 'compact';
  pulseVersion: number;
}

const INITIAL_STATE: LabEngineState = {
  writeMode: 'cow',
  events: [],
  selectedSnapshotId: 'LATEST',
  filterActive: false,
  lastActionLabel: 'Initialized S1 (4 immutable 128 MB Parquet files across 2 manifests)',
  lastWriteKb: 0,
  lastWriteKind: 'init',
  pulseVersion: 0,
};

function formatBytesFromKb(kb: number): string {
  if (kb === 0) return '0 KB';
  if (kb < 1024) return `${kb} KB`;
  const mb = kb / 1024;
  return mb % 1 === 0 ? `${mb} MB` : `${mb.toFixed(1)} MB`;
}

export function LakehouseIcebergLab() {
  const { reducedMotion } = useSlidePlayback();
  const [state, setState] = useState<LabEngineState>(INITIAL_STATE);
  const stageRef = useRef<HTMLDivElement>(null);

  // Deterministically replay append-only catalog commits so out-of-order actions never mutate history
  const model = useMemo(() => {
    const files: Record<string, DataFileSpec> = {
      F1: {
        id: 'F1',
        label: 'F1.parquet',
        manifestId: 'M1',
        partition: '2025-01',
        minAmount: 10,
        maxAmount: 420,
        sizeMb: 128,
        rows: 1_200_000,
        kind: 'data',
      },
      F2: {
        id: 'F2',
        label: 'F2.parquet',
        manifestId: 'M1',
        partition: '2025-02',
        minAmount: 15,
        maxAmount: 680,
        sizeMb: 128,
        rows: 1_250_000,
        kind: 'data',
      },
      F3: {
        id: 'F3',
        label: 'F3.parquet',
        manifestId: 'M2',
        partition: '2025-03',
        minAmount: 20,
        maxAmount: 500,
        sizeMb: 128,
        rows: 1_180_000,
        kind: 'data',
      },
      F4: {
        id: 'F4',
        label: 'F4.parquet',
        manifestId: 'M2',
        partition: '2025-03',
        minAmount: 501,
        maxAmount: 1250,
        sizeMb: 128,
        rows: 1_220_000,
        kind: 'data',
        note: 'Contains id=8842 ($980)',
      },
    };

    const manifests: Record<string, ManifestSpec> = {
      M1: {
        id: 'M1',
        label: 'M1.avro',
        partitionRange: '2025-01 .. 2025-02',
        minPartition: '2025-01',
        maxPartition: '2025-02',
        kind: 'data',
        fileIds: ['F1', 'F2'],
      },
      M2: {
        id: 'M2',
        label: 'M2.avro',
        partitionRange: '2025-03',
        minPartition: '2025-03',
        maxPartition: '2025-03',
        kind: 'data',
        fileIds: ['F3', 'F4'],
      },
    };

    const snapshots: SnapshotSpec[] = [
      {
        id: 'S1',
        version: 1,
        op: 'APPEND',
        summary: 'Initial bulk load (4 Parquet files, 512 MB)',
        manifestIds: ['M1', 'M2'],
        writeBytesKb: 512 * 1024,
      },
    ];

    let activeManifestIds = ['M1', 'M2'];
    let hasInsert = false;
    let deleteCount = 0;
    let compactCount = 0;
    let uncompactedMorDeletes = 0;
    let marTotalRows = 2_400_000;
    let marLoRows = 1_180_000;
    let marMaxAmount = 1250;
    let currentTargetFileId = 'F4';

    for (const ev of state.events) {
      const nextVersion = snapshots.length + 1;
      const snapId = `S${nextVersion}`;

      if (ev.kind === 'INSERT') {
        hasInsert = true;
        files.F5 = {
          id: 'F5',
          label: 'F5.parquet',
          manifestId: 'M3',
          partition: '2025-03',
          minAmount: 920,
          maxAmount: 1850,
          sizeMb: 128,
          rows: 1_100_000,
          kind: 'data',
          note: 'New streaming batch',
        };
        manifests.M3 = {
          id: 'M3',
          label: 'M3.avro',
          partitionRange: '2025-03',
          minPartition: '2025-03',
          maxPartition: '2025-03',
          kind: 'data',
          fileIds: ['F5'],
        };
        activeManifestIds = [...activeManifestIds, 'M3'];
        marTotalRows += 1_100_000;
        marMaxAmount = 1850;
        snapshots.push({
          id: snapId,
          version: nextVersion,
          op: 'APPEND',
          summary: 'Insert Batch (F5.parquet appended; existing manifests reused zero-copy)',
          manifestIds: [...activeManifestIds],
          writeBytesKb: 128 * 1024,
        });
      } else if (ev.kind === 'DELETE') {
        deleteCount += 1;
        const targetFile = files[currentTargetFileId];
        const deletedRowDesc = deleteCount === 1 ? 'id=8842 ($980)' : 'id=9104 ($1,120)';

        if (ev.mode === 'cow') {
          const newFileId = `F4_v${nextVersion}`;
          const newManifestId = `M_cow_${nextVersion}`;
          const parentManifest = manifests[targetFile.manifestId];
          const updatedFileIds = parentManifest.fileIds.map((fid) =>
            fid === currentTargetFileId ? newFileId : fid
          );

          files[newFileId] = {
            id: newFileId,
            label: `F4_v${nextVersion}.parquet`,
            manifestId: newManifestId,
            partition: '2025-03',
            minAmount: targetFile.minAmount,
            maxAmount: targetFile.maxAmount,
            sizeMb: targetFile.sizeMb,
            rows: targetFile.rows - 1,
            kind: 'data',
            note: `Rewrote ${targetFile.sizeMb} MB to drop ${deletedRowDesc}`,
          };
          manifests[newManifestId] = {
            id: newManifestId,
            label: `M2_v${nextVersion}.avro`,
            partitionRange: '2025-03',
            minPartition: '2025-03',
            maxPartition: '2025-03',
            kind: 'data',
            fileIds: updatedFileIds,
          };
          activeManifestIds = activeManifestIds.map((mid) =>
            mid === parentManifest.id ? newManifestId : mid
          );
          currentTargetFileId = newFileId;
          marTotalRows -= 1;

          snapshots.push({
            id: snapId,
            version: nextVersion,
            op: 'OVERWRITE (CoW)',
            summary: `CoW Delete ${deletedRowDesc}: rewrote ${targetFile.sizeMb} MB ${files[newFileId].label}`,
            manifestIds: [...activeManifestIds],
            writeBytesKb: targetFile.sizeMb * 1024,
            writeModeUsed: 'cow',
          });
        } else {
          const delFileId = `D${deleteCount}`;
          const delManifestId = `M_del_${deleteCount}`;
          files[delFileId] = {
            id: delFileId,
            label: `D${deleteCount}_pos.parquet`,
            manifestId: delManifestId,
            partition: '2025-03',
            minAmount: deleteCount === 1 ? 980 : 1120,
            maxAmount: deleteCount === 1 ? 980 : 1120,
            sizeMb: 0.004,
            rows: 1,
            kind: 'delete',
            targetFileId: currentTargetFileId,
            note: `(${targetFile.label}, pos=${419021 + (deleteCount - 1) * 18400})`,
          };
          manifests[delManifestId] = {
            id: delManifestId,
            label: `M_del${deleteCount}.avro`,
            partitionRange: '2025-03 (Deletes)',
            minPartition: '2025-03',
            maxPartition: '2025-03',
            kind: 'delete',
            fileIds: [delFileId],
          };
          activeManifestIds = [...activeManifestIds, delManifestId];
          uncompactedMorDeletes += 1;
          marTotalRows -= 1;

          snapshots.push({
            id: snapId,
            version: nextVersion,
            op: 'ROW_DELTA (MoR)',
            summary: `MoR Delete ${deletedRowDesc}: wrote 4 KB Positional Delete file`,
            manifestIds: [...activeManifestIds],
            writeBytesKb: 4,
            writeModeUsed: 'mor',
          });
        }
      } else if (ev.kind === 'COMPACT') {
        compactCount += 1;
        const foldedDeletes = uncompactedMorDeletes > 0;
        const hiRows = marTotalRows - marLoRows;
        const hiSizeMb = hasInsert ? 256 : 128;
        const c1Id = `F_c1_${compactCount}`;
        const c2Id = `F_c2_${compactCount}`;
        const mCompId = `M_comp_${compactCount}`;

        files[c1Id] = {
          id: c1Id,
          label: 'F_mar_lo.parquet',
          manifestId: mCompId,
          partition: '2025-03',
          minAmount: 20,
          maxAmount: 500,
          sizeMb: 128,
          rows: marLoRows,
          kind: 'data',
          note: 'Bin-packed clean (0 deletes)',
        };
        files[c2Id] = {
          id: c2Id,
          label: 'F_mar_hi.parquet',
          manifestId: mCompId,
          partition: '2025-03',
          minAmount: 501,
          maxAmount: marMaxAmount,
          sizeMb: hiSizeMb,
          rows: hiRows,
          kind: 'data',
          note: foldedDeletes
            ? `Deletes folded (${hiRows.toLocaleString()} rows)`
            : `Bin-packed (${hiRows.toLocaleString()} rows)`,
        };
        manifests[mCompId] = {
          id: mCompId,
          label: `M_comp${compactCount > 1 ? compactCount : ''}.avro`,
          partitionRange: '2025-03',
          minPartition: '2025-03',
          maxPartition: '2025-03',
          kind: 'data',
          fileIds: [c1Id, c2Id],
        };
        activeManifestIds = ['M1', mCompId];
        currentTargetFileId = c2Id;
        uncompactedMorDeletes = 0;

        snapshots.push({
          id: snapId,
          version: nextVersion,
          op: 'REPLACE (Compact)',
          summary: foldedDeletes
            ? 'Compaction folded delete files & bin-packed 2025-03 cleanly (0 merge penalty)'
            : 'Compaction bin-packed 2025-03 Parquet files cleanly (0 deletes to fold)',
          manifestIds: [...activeManifestIds],
          writeBytesKb: (128 + hiSizeMb) * 1024,
        });
      }
    }

    const latestSnapshot = snapshots[snapshots.length - 1];
    const activeSnapshot =
      state.selectedSnapshotId === 'LATEST'
        ? latestSnapshot
        : snapshots.find((s) => s.id === state.selectedSnapshotId) ?? latestSnapshot;

    const activeManifests = activeSnapshot.manifestIds.map((id) => manifests[id]);
    const activeFiles = activeManifests.flatMap((m) => m.fileIds.map((fid) => files[fid]));

    const manifestStatus: Record<string, 'pruned' | 'scanned' | 'idle'> = {};
    const fileStatus: Record<
      string,
      'pruned-manifest' | 'pruned-zonemap' | 'scanned' | 'merge-delete' | 'idle'
    > = {};

    let totalDataFiles = 0;
    let scannedDataFiles = 0;
    let scannedDeleteFiles = 0;
    let totalBytesMb = 0;
    let scannedBytesMb = 0;

    for (const m of activeManifests) {
      const matchesPartition = m.minPartition <= '2025-03' && m.maxPartition >= '2025-03';
      manifestStatus[m.id] = !state.filterActive
        ? 'idle'
        : matchesPartition
        ? 'scanned'
        : 'pruned';

      for (const fid of m.fileIds) {
        const f = files[fid];
        if (f.kind === 'data') {
          totalDataFiles += 1;
          totalBytesMb += f.sizeMb;
        }
        if (!state.filterActive) {
          fileStatus[fid] = 'idle';
          if (f.kind === 'data') {
            scannedDataFiles += 1;
            scannedBytesMb += f.sizeMb;
          } else {
            scannedDeleteFiles += 1;
          }
        } else if (!matchesPartition) {
          fileStatus[fid] = 'pruned-manifest';
        } else if (f.kind === 'delete') {
          fileStatus[fid] = 'merge-delete';
          scannedDeleteFiles += 1;
        } else if (f.maxAmount <= 900) {
          fileStatus[fid] = 'pruned-zonemap';
        } else {
          fileStatus[fid] = 'scanned';
          scannedDataFiles += 1;
          scannedBytesMb += f.sizeMb;
        }
      }
    }

    const prunedFiles = totalDataFiles - scannedDataFiles;
    const prunedPct = totalDataFiles > 0 ? Math.round((prunedFiles / totalDataFiles) * 100) : 0;
    const hasUncompactedDeletes = activeFiles.some((f) => f.kind === 'delete');
    const lastEv = state.events[state.events.length - 1];
    const canCompact =
      state.events.length > 0 &&
      lastEv?.kind !== 'COMPACT' &&
      (hasInsert || uncompactedMorDeletes > 0 || deleteCount > 0);

    return {
      snapshots,
      latestSnapshot,
      activeSnapshot,
      activeManifests,
      activeFiles,
      manifestStatus,
      fileStatus,
      totalDataFiles,
      scannedDataFiles,
      scannedDeleteFiles,
      totalBytesMb,
      scannedBytesMb,
      prunedPct,
      hasUncompactedDeletes,
      hasInsert,
      deleteCount,
      uncompactedMorDeletes,
      canCompact,
      marTotalRows,
    };
  }, [state]);

  useGSAP(
    () => {
      if (reducedMotion || !stageRef.current || state.pulseVersion === 0) return;
      const cards = stageRef.current.querySelectorAll('.iceberg-anim-node');
      gsap.fromTo(
        cards,
        { scale: 0.985, opacity: 0.85 },
        { scale: 1, opacity: 1, duration: 0.25, stagger: 0.025, ease: 'power2.out' }
      );
    },
    { dependencies: [state.pulseVersion, reducedMotion] }
  );

  const handleInsertBatch = () => {
    setState((prev) => {
      if (prev.events.some((e) => e.kind === 'INSERT')) return prev;
      const nextSnap = `S${prev.events.length + 2}`;
      return {
        ...prev,
        events: [...prev.events, { kind: 'INSERT' }],
        selectedSnapshotId: 'LATEST',
        lastActionLabel: `Committed ${nextSnap} via Catalog CAS swap: appended F5.parquet (128 MB) & M3.avro; existing manifests reused zero-copy.`,
        lastWriteKb: 128 * 1024,
        lastWriteKind: 'insert',
        pulseVersion: prev.pulseVersion + 1,
      };
    });
  };

  const handleDeleteRow = () => {
    setState((prev) => {
      const priorDeletes = prev.events.filter((e) => e.kind === 'DELETE').length;
      if (priorDeletes >= 2) return prev;
      const nextSnap = `S${prev.events.length + 2}`;
      const isCow = prev.writeMode === 'cow';
      const targetRow = priorDeletes === 0 ? 'id=8842' : 'id=9104';
      const writeMb =
        prev.events.some((e) => e.kind === 'COMPACT') &&
        prev.events.some((e) => e.kind === 'INSERT')
          ? 256
          : 128;
      return {
        ...prev,
        events: [...prev.events, { kind: 'DELETE', mode: prev.writeMode }],
        selectedSnapshotId: 'LATEST',
        lastActionLabel: isCow
          ? `Committed ${nextSnap} (Copy-on-Write): deleted ${targetRow} by rewriting entire ${writeMb} MB Parquet file (${(writeMb * 1024) / 4}× write amp!).`
          : `Committed ${nextSnap} (Merge-on-Read): deleted ${targetRow} by writing tiny 4 KB Positional Delete file (instant write; readers must merge!).`,
        lastWriteKb: isCow ? writeMb * 1024 : 4,
        lastWriteKind: isCow ? 'delete-cow' : 'delete-mor',
        pulseVersion: prev.pulseVersion + 1,
      };
    });
  };

  const handleCompact = () => {
    setState((prev) => {
      const lastEv = prev.events[prev.events.length - 1];
      if (prev.events.length === 0 || lastEv?.kind === 'COMPACT') return prev;
      const nextSnap = `S${prev.events.length + 2}`;
      const hadMorSinceCompact = (() => {
        let mor = 0;
        for (const e of prev.events) {
          if (e.kind === 'DELETE' && e.mode === 'mor') mor += 1;
          if (e.kind === 'COMPACT') mor = 0;
        }
        return mor > 0;
      })();
      const hasIns = prev.events.some((e) => e.kind === 'INSERT');
      const totalWriteKb = (hasIns ? 384 : 256) * 1024;
      return {
        ...prev,
        events: [...prev.events, { kind: 'COMPACT' }],
        selectedSnapshotId: 'LATEST',
        lastActionLabel: hadMorSinceCompact
          ? `Committed ${nextSnap} (Compaction): folded positional delete file(s) & bin-packed 2025-03 Parquet files — read merge penalty eliminated!`
          : `Committed ${nextSnap} (Compaction): bin-packed 2025-03 Parquet files cleanly (0 uncompacted deletes to fold; exact row count preserved).`,
        lastWriteKb: totalWriteKb,
        lastWriteKind: 'compact',
        pulseVersion: prev.pulseVersion + 1,
      };
    });
  };

  const handleToggleTimeTravel = () => {
    setState((prev) => {
      const nextSnap = prev.selectedSnapshotId === 'S1' ? 'LATEST' : 'S1';
      return {
        ...prev,
        selectedSnapshotId: nextSnap,
        lastActionLabel:
          nextSnap === 'S1'
            ? 'Time Travel active: pinned query reader to Snapshot S1 (immutable historical manifest list — sees pre-mutation state!).'
            : `Returned to Latest Snapshot (${model.latestSnapshot.id}) via current Catalog pointer.`,
        pulseVersion: prev.pulseVersion + 1,
      };
    });
  };

  const handleToggleFilter = () => {
    setState((prev) => {
      const next = !prev.filterActive;
      return {
        ...prev,
        filterActive: next,
        lastActionLabel: next
          ? "Executed WHERE date='2025-03' AND amount>900 — 2-level metadata pruning skipped M1 (partition) & F3/F_mar_lo (zone map) with 0 S3 LIST calls!"
          : 'Cleared query predicate — showing full active snapshot layout.',
        pulseVersion: prev.pulseVersion + 1,
      };
    });
  };

  const handleReset = () => {
    setState({
      ...INITIAL_STATE,
      writeMode: state.writeMode,
      pulseVersion: state.pulseVersion + 1,
    });
  };

  const isTimeTraveling =
    model.snapshots.length > 1 && model.activeSnapshot.id !== model.latestSnapshot.id;

  return (
    <CustomLab
      title="Apache Iceberg Lakehouse Engine Simulator"
      badge="S3 Object Storage + MVCC"
      actions={
        <>
          <button
            type="button"
            className={`step-btn ${state.writeMode === 'cow' ? 'active' : ''}`}
            onClick={() =>
              setState((p) => ({
                ...p,
                writeMode: 'cow',
                lastActionLabel:
                  'Switched mutation policy to Copy-on-Write (CoW): updates/deletes rewrite entire 128 MB Parquet files.',
              }))
            }
          >
            Copy-on-Write (CoW)
          </button>
          <button
            type="button"
            className={`step-btn ${state.writeMode === 'mor' ? 'active' : ''}`}
            onClick={() =>
              setState((p) => ({
                ...p,
                writeMode: 'mor',
                lastActionLabel:
                  'Switched mutation policy to Merge-on-Read (MoR): deletes emit tiny 4 KB Positional Delete files.',
              }))
            }
          >
            Merge-on-Read (MoR)
          </button>
          <button type="button" className="step-btn" onClick={handleReset}>
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      {/* Action Controls Bar */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '0.35rem',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.32rem' }}>
          <button
            type="button"
            className={`step-btn ${model.hasInsert ? 'active' : 'primary'}`}
            disabled={model.hasInsert}
            onClick={handleInsertBatch}
          >
            <Plus size={13} /> Insert Batch (F5)
          </button>
          <button
            type="button"
            className={`step-btn ${model.deleteCount > 0 ? 'active' : 'primary'}`}
            disabled={model.deleteCount >= 2}
            onClick={handleDeleteRow}
            title="Append a 1-row GDPR delete commit using the currently selected CoW or MoR mode (up to 2 deletes per run)"
          >
            <Trash2 size={13} /> Delete 1 Row ({state.writeMode.toUpperCase()})
          </button>
          <button
            type="button"
            className={`step-btn ${state.events[state.events.length - 1]?.kind === 'COMPACT' ? 'active' : ''}`}
            disabled={!model.canCompact}
            onClick={handleCompact}
          >
            <Scissors size={13} /> Run Compaction
          </button>
          <button
            type="button"
            className={`step-btn ${isTimeTraveling ? 'active' : ''}`}
            disabled={model.snapshots.length <= 1}
            onClick={handleToggleTimeTravel}
          >
            <Clock size={13} /> Time Travel: {isTimeTraveling ? `Viewing ${model.activeSnapshot.id}` : 'S1 vs. Latest'}
          </button>
          <button
            type="button"
            className={`step-btn ${state.filterActive ? 'primary' : ''}`}
            onClick={handleToggleFilter}
          >
            <Filter size={13} /> {state.filterActive ? 'Clear' : 'Run'} WHERE date=&apos;2025-03&apos; AND amount&gt;900
          </button>
        </div>
      </div>

      {/* 4-Layer Iceberg Metadata Tree */}
      <div
        ref={stageRef}
        style={{
          display: 'grid',
          gridTemplateColumns:
            'minmax(145px, 0.85fr) minmax(170px, 1fr) minmax(180px, 1.05fr) minmax(275px, 1.9fr)',
          gap: '0.5rem',
          alignItems: 'stretch',
        }}
      >
        {/* Layer 1: Catalog Pointer */}
        <div
          className="panel-box iceberg-anim-node"
          style={{ padding: '0.5rem 0.65rem', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}
        >
          <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', marginBottom: 0 }}>
            <Database size={12} style={{ color: 'var(--accent)' }} />
            1. Catalog (CAS)
          </div>
          <div
            style={{
              padding: '0.42rem 0.52rem',
              borderRadius: 'var(--radius-sm)',
              border: '1.5px solid var(--accent)',
              background: 'var(--accent-soft)',
            }}
          >
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Table Entry</div>
            <div className="mono" style={{ fontSize: '0.77rem', fontWeight: 700, color: 'var(--text)' }}>
              prod.orders
            </div>
            <div style={{ fontSize: '0.69rem', color: 'var(--text-muted)', marginTop: '0.22rem' }}>
              Atomic Pointer:
            </div>
            <div className="mono" style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent)' }}>
              v{model.latestSnapshot.version}.metadata.json
            </div>
          </div>
          <div style={{ fontSize: '0.69rem', color: 'var(--text-muted)', lineHeight: 1.35 }}>
            Single atomic <strong>Compare-And-Swap</strong> guarantees serializable ACID commits on immutable S3.
          </div>
        </div>

        {/* Layer 2: Metadata JSON & Snapshot History */}
        <div
          className="panel-box iceberg-anim-node"
          style={{ padding: '0.5rem 0.65rem', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}
        >
          <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', marginBottom: 0 }}>
            <FileCode2 size={12} style={{ color: 'var(--purple)' }} />
            2. Metadata JSON
          </div>
          <div className="mono" style={{ fontSize: '0.69rem', color: 'var(--purple)', fontWeight: 650 }}>
            v{model.latestSnapshot.version}.metadata.json (click snap)
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.22rem' }}>
            {model.snapshots.map((snap) => {
              const isSelected = snap.id === model.activeSnapshot.id;
              const isLatest = snap.id === model.latestSnapshot.id;
              return (
                <button
                  key={snap.id}
                  type="button"
                  onClick={() =>
                    setState((p) => ({
                      ...p,
                      selectedSnapshotId: isLatest ? 'LATEST' : snap.id,
                      lastActionLabel: isLatest
                        ? `Inspecting HEAD Snapshot ${snap.id} (v${snap.version}: ${snap.op}).`
                        : `Time Travel: pinned reader to historical Snapshot ${snap.id} (v${snap.version}: ${snap.op}).`,
                    }))
                  }
                  style={{
                    textAlign: 'left',
                    padding: '0.28rem 0.42rem',
                    borderRadius: 'var(--radius-xs)',
                    border: `1.5px solid ${
                      isSelected
                        ? isTimeTraveling
                          ? 'var(--warn)'
                          : 'var(--purple)'
                        : 'var(--border)'
                    }`,
                    background: isSelected
                      ? isTimeTraveling
                        ? 'var(--warn-soft)'
                        : 'var(--purple-soft)'
                      : 'var(--bg-subtle)',
                    fontSize: '0.7rem',
                    cursor: 'pointer',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className="mono" style={{ fontWeight: 700, color: 'var(--text)' }}>
                      {snap.id} · {snap.op}
                    </span>
                    {isLatest && (
                      <span
                        className="mono"
                        style={{
                          fontSize: '0.62rem',
                          padding: '0.03rem 0.25rem',
                          borderRadius: 4,
                          background: 'var(--ok-soft)',
                          color: 'var(--ok)',
                          fontWeight: 700,
                        }}
                      >
                        HEAD
                      </span>
                    )}
                  </div>
                  <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>
                    <code>snap-{snap.id}.avro</code>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Layer 3: Manifest List -> Manifest Files */}
        <div
          className="panel-box iceberg-anim-node"
          style={{ padding: '0.5rem 0.65rem', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}
        >
          <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', marginBottom: 0 }}>
            <Layers size={12} style={{ color: 'var(--teal)' }} />
            3. Manifests ({model.activeSnapshot.id})
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.26rem' }}>
            {model.activeManifests.map((m) => {
              const st = model.manifestStatus[m.id];
              const isPruned = st === 'pruned';
              const isScanned = st === 'scanned';
              const isDel = m.kind === 'delete';
              return (
                <div
                  key={m.id}
                  style={{
                    padding: '0.32rem 0.48rem',
                    borderRadius: 'var(--radius-xs)',
                    border: `1.5px ${isPruned ? 'dashed' : 'solid'} ${
                      isPruned
                        ? 'var(--border-strong)'
                        : isDel
                        ? 'var(--danger)'
                        : isScanned
                        ? 'var(--ok)'
                        : 'var(--teal-border)'
                    }`,
                    background: isPruned
                      ? 'var(--bg-subtle)'
                      : isDel
                      ? 'var(--danger-soft)'
                      : isScanned
                      ? 'var(--ok-soft)'
                      : 'var(--teal-soft)',
                    opacity: isPruned ? 0.48 : 1,
                    fontSize: '0.7rem',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.25rem' }}>
                    <span className="mono" style={{ fontWeight: 700, color: 'var(--text)' }}>
                      {m.label}
                    </span>
                    <span
                      className="mono"
                      style={{
                        fontSize: '0.62rem',
                        fontWeight: 700,
                        color: isPruned
                          ? 'var(--text-muted)'
                          : isDel
                          ? 'var(--danger)'
                          : isScanned
                          ? 'var(--ok)'
                          : 'var(--teal)',
                      }}
                    >
                      {isPruned ? 'PRUNED' : isDel ? 'DELETE' : isScanned ? 'READ' : `${m.fileIds.length} files`}
                    </span>
                  </div>
                  <div className="mono" style={{ fontSize: '0.66rem', color: 'var(--text-secondary)' }}>
                    date: [{m.partitionRange}]
                  </div>
                </div>
              );
            })}
          </div>
          <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', marginTop: 'auto' }}>
            Stores partition bounds + per-file column min/max zone maps.
          </div>
        </div>

        {/* Layer 4: Immutable S3 Parquet Data & Delete Files */}
        <div
          className="panel-box iceberg-anim-node"
          style={{ padding: '0.5rem 0.65rem', display: 'flex', flexDirection: 'column', gap: '0.32rem' }}
        >
          <div
            className="panel-box-title"
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 0 }}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <HardDrive size={12} style={{ color: 'var(--ok)' }} />
              4. Immutable S3 Objects (Parquet)
            </span>
            <span className="mono" style={{ fontSize: '0.67rem', color: 'var(--ok)' }}>
              S3 LIST Calls: 0
            </span>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              gap: '0.3rem',
            }}
          >
            {model.activeFiles.map((f) => {
              const fst = model.fileStatus[f.id];
              const isPruned = fst === 'pruned-manifest' || fst === 'pruned-zonemap';
              const isScanned = fst === 'scanned';
              const isMergeDel = fst === 'merge-delete';
              const isDel = f.kind === 'delete';

              let borderColor = 'var(--border-strong)';
              let bg = 'var(--bg-subtle)';
              let badgeText = `${f.sizeMb < 1 ? '4 KB' : `${f.sizeMb} MB`}`;
              let badgeColor = 'var(--text-muted)';

              if (isPruned) {
                borderColor = 'var(--border)';
                bg = 'var(--bg-subtle)';
                badgeText = fst === 'pruned-manifest' ? 'SKIP (PART)' : 'SKIP (ZONE MAP)';
                badgeColor = 'var(--text-faint)';
              } else if (isDel || isMergeDel) {
                borderColor = 'var(--danger)';
                bg = 'var(--danger-soft)';
                badgeText = isMergeDel ? 'MERGE-ON-READ' : 'POS DELETE (4 KB)';
                badgeColor = 'var(--danger)';
              } else if (isScanned) {
                borderColor = 'var(--ok)';
                bg = 'var(--ok-soft)';
                badgeText = `S3 GET (${f.sizeMb} MB)`;
                badgeColor = 'var(--ok)';
              }

              return (
                <div
                  key={f.id}
                  style={{
                    padding: '0.3rem 0.45rem',
                    borderRadius: 'var(--radius-xs)',
                    border: `1.5px ${isPruned ? 'dashed' : 'solid'} ${borderColor}`,
                    background: bg,
                    opacity: isPruned ? 0.42 : 1,
                    fontSize: '0.7rem',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.2rem' }}>
                    <span className="mono" style={{ fontWeight: 700, color: 'var(--text)' }}>
                      {f.label}
                    </span>
                    <span className="mono" style={{ fontSize: '0.61rem', fontWeight: 700, color: badgeColor }}>
                      {badgeText}
                    </span>
                  </div>
                  <div className="mono" style={{ fontSize: '0.66rem', color: 'var(--text-secondary)' }}>
                    {isDel ? (
                      <span>{f.note}</span>
                    ) : (
                      <span>
                        dt={f.partition} · amt:[{f.minAmount}..{f.maxAmount}]
                      </span>
                    )}
                  </div>
                  {!isDel && f.note && (
                    <div style={{ fontSize: '0.64rem', color: 'var(--accent)', fontWeight: 600 }}>
                      {f.note}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Live Telemetry & Diagnosis Strip */}
      <div className="lab-grid-4" style={{ gap: '0.45rem' }}>
        <div className="panel-box" style={{ padding: '0.4rem 0.6rem' }}>
          <div style={{ fontSize: '0.66rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
            Last Write Cost
          </div>
          <div
            className="mono"
            style={{
              fontSize: '0.86rem',
              fontWeight: 750,
              color:
                state.lastWriteKind === 'delete-mor'
                  ? 'var(--ok)'
                  : state.lastWriteKind === 'delete-cow'
                  ? 'var(--danger)'
                  : 'var(--text)',
            }}
          >
            {formatBytesFromKb(state.lastWriteKb)}
          </div>
          <div style={{ fontSize: '0.66rem', color: 'var(--text-muted)' }}>
            {state.lastWriteKind === 'delete-mor'
              ? 'MoR positional delta'
              : state.lastWriteKind === 'delete-cow'
              ? 'CoW full file rewrite'
              : 'Immutable Parquet write'}
          </div>
        </div>

        <div className="panel-box" style={{ padding: '0.4rem 0.6rem' }}>
          <div style={{ fontSize: '0.66rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
            Files Pruned (Skipped)
          </div>
          <div className="mono" style={{ fontSize: '0.86rem', fontWeight: 750, color: state.filterActive ? 'var(--ok)' : 'var(--text)' }}>
            {state.filterActive ? `${model.prunedPct}% skipped` : 'No filter active'}
          </div>
          <div style={{ fontSize: '0.66rem', color: 'var(--text-muted)' }}>
            Reading {model.scannedDataFiles}/{model.totalDataFiles} data files ({model.scannedBytesMb} MB)
          </div>
        </div>

        <div className="panel-box" style={{ padding: '0.4rem 0.6rem' }}>
          <div style={{ fontSize: '0.66rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
            Read-Side Merge Penalty
          </div>
          <div
            className="mono"
            style={{
              fontSize: '0.86rem',
              fontWeight: 750,
              color: model.hasUncompactedDeletes ? 'var(--warn)' : 'var(--ok)',
            }}
          >
            {model.hasUncompactedDeletes ? `${model.scannedDeleteFiles} Delete File(s)` : 'Zero (Clean)'}
          </div>
          <div style={{ fontSize: '0.66rem', color: 'var(--text-muted)' }}>
            {model.hasUncompactedDeletes ? 'Anti-join on read until Compaction' : 'Direct vectorized Parquet scan'}
          </div>
        </div>

        <div className="panel-box" style={{ padding: '0.4rem 0.6rem' }}>
          <div style={{ fontSize: '0.66rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
            Active Query View
          </div>
          <div
            className="mono"
            style={{
              fontSize: '0.86rem',
              fontWeight: 750,
              color: isTimeTraveling ? 'var(--warn)' : 'var(--accent)',
            }}
          >
            {model.activeSnapshot.id} {isTimeTraveling ? '(Time Travel)' : '(Latest)'}
          </div>
          <div style={{ fontSize: '0.66rem', color: 'var(--text-muted)' }}>
            2025-03 rows: {model.marTotalRows.toLocaleString()} · 0 LISTs
          </div>
        </div>
      </div>

      {/* Diagnostic Event Banner */}
      <div
        className={`lab-banner ${
          model.hasUncompactedDeletes
            ? 'lab-banner--warn'
            : state.filterActive
            ? 'lab-banner--ok'
            : ''
        }`}
        style={{ padding: '0.42rem 0.72rem', fontSize: '0.78rem' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
          <Sparkles size={14} style={{ color: 'var(--accent)', flexShrink: 0 }} />
          <span>
            <strong>Engine Trace:</strong> {state.lastActionLabel}
          </span>
        </div>
      </div>
    </CustomLab>
  );
}
