import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Lock,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type IsolationMode = 'rc' | 'si' | 'ssi';
type ScenarioId = 'write-skew' | 'lost-update';

interface ModeMeta {
  id: IsolationMode;
  label: string;
  pgSql: string;
  snapshotPolicy: string;
  protectsWriteSkew: boolean;
  protectsLostUpdate: boolean;
}

const MODES: ModeMeta[] = [
  {
    id: 'rc',
    label: 'Read Committed',
    pgSql: 'READ COMMITTED (PG default)',
    snapshotPolicy: 'Fresh snapshot per statement',
    protectsWriteSkew: false,
    protectsLostUpdate: false,
  },
  {
    id: 'si',
    label: 'Snapshot Isolation',
    pgSql: 'REPEATABLE READ (PG = SI)',
    snapshotPolicy: 'Frozen txn snapshot + First-Committer-Wins',
    protectsWriteSkew: false,
    protectsLostUpdate: true,
  },
  {
    id: 'ssi',
    label: 'Serializable (SSI)',
    pgSql: 'SERIALIZABLE (PG = SSI)',
    snapshotPolicy: 'Frozen snapshot + SIREAD locks + rw-cycle check',
    protectsWriteSkew: true,
    protectsLostUpdate: true,
  },
];

interface TupleVersion {
  version: string;
  valueLabel: string;
  valueOk: boolean;
  xmin: number;
  xmax: string;
  state: 'live' | 'superseded' | 'uncommitted' | 'aborted';
  tCtid?: string;
}

interface StepSnapshot {
  id: number;
  shortLabel: string;
  title: string;
  bannerTone: 'normal' | 'ok' | 'warn' | 'danger';
  summary: string;
  invariantLabel: string;
  invariantTone: 'ok' | 'warn' | 'danger';
  t1Status: 'IDLE' | 'ACTIVE' | 'COMMITTED';
  t2Status: 'IDLE' | 'ACTIVE' | 'COMMITTED' | 'ABORTED (40001)';
  t1ActiveLine: number;
  t2ActiveLine: number;
  t1Snap: string;
  t2Snap: string;
  rowAName: string;
  rowBName?: string;
  rowAVersions: TupleVersion[];
  rowBVersions?: TupleVersion[];
  siReadLocks: {
    rowA: string[];
    rowB: string[];
  };
  edges: Array<{
    from: 'T1' | 'T2';
    to: 'T1' | 'T2';
    label: string;
    kind: 'rw' | 'ww';
    dangerous?: boolean;
  }>;
  graphCaption: string;
  commitOrderNote: string;
}

const WRITE_SKEW_T1_LINES = [
  'BEGIN;  -- xid = 101',
  'SELECT COUNT(*) FROM doctors WHERE on_call = true;  -- expects >= 2',
  "UPDATE doctors SET on_call = false WHERE name = 'Alice';",
  'COMMIT;',
];

const WRITE_SKEW_T2_LINES = [
  'BEGIN;  -- xid = 102',
  'SELECT COUNT(*) FROM doctors WHERE on_call = true;  -- expects >= 2',
  "UPDATE doctors SET on_call = false WHERE name = 'Bob';",
  'COMMIT;',
];

const LOST_UPDATE_T1_LINES = [
  'BEGIN;  -- xid = 101',
  "SELECT qty FROM inventory WHERE sku = 'GPU';  -- app reads 10",
  "UPDATE inventory SET qty = 9 WHERE sku = 'GPU';  -- app computed 10-1",
  'COMMIT;',
];

const LOST_UPDATE_T2_LINES = [
  'BEGIN;  -- xid = 102',
  "SELECT qty FROM inventory WHERE sku = 'GPU';  -- app reads 10",
  "UPDATE inventory SET qty = 9 WHERE sku = 'GPU';  -- app computed 10-1",
  'COMMIT;',
];

function buildWriteSkewSteps(mode: IsolationMode): StepSnapshot[] {
  const isSsi = mode === 'ssi';
  const isRc = mode === 'rc';

  const snapActive = isRc
    ? 'Per-stmt: snap_xmax=103, xip={101,102}'
    : 'Txn snap: snap_xmin=101, snap_xmax=103, xip={101,102}';

  const snapAfterT1Commit = isRc
    ? 'Next stmt sees xid=101 (SELECT already ran @ Step 3)'
    : 'Frozen snap: xip={101,102} (still hides xid=101!)';

  return [
    {
      id: 0,
      shortLabel: 'Init',
      title: 'Initial Heap — Both Doctors On Call (Invariant: >= 1)',
      bannerTone: 'ok',
      summary:
        'Committed xid=10 inserted Alice and Bob with on_call=true. Invariant: at least 1 doctor must remain on call.',
      invariantLabel: 'On Call: 2 / 2 · OK',
      invariantTone: 'ok',
      t1Status: 'IDLE',
      t2Status: 'IDLE',
      t1ActiveLine: -1,
      t2ActiveLine: -1,
      t1Snap: '—',
      t2Snap: '—',
      rowAName: 'Alice (id=1)',
      rowBName: 'Bob (id=2)',
      rowAVersions: [{ version: 'v1', valueLabel: 'on_call=true', valueOk: true, xmin: 10, xmax: '0', state: 'live' }],
      rowBVersions: [{ version: 'v1', valueLabel: 'on_call=true', valueOk: true, xmin: 10, xmax: '0', state: 'live' }],
      siReadLocks: { rowA: [], rowB: [] },
      edges: [],
      graphCaption: 'No active transactions or dependency edges yet.',
      commitOrderNote: 'Committed XID ≤ 100',
    },
    {
      id: 1,
      shortLabel: 'BEGIN',
      title: 'T1 (xid=101) & T2 (xid=102) BEGIN Concurrently',
      bannerTone: 'normal',
      summary: isRc
        ? 'Both doctors start transactions. Under Read Committed, each SQL statement acquires a fresh snapshot.'
        : isSsi
        ? 'Both start SERIALIZABLE transactions: frozen snapshot at first query + non-blocking SIREAD predicate locks.'
        : 'Both start Snapshot Isolation (PG REPEATABLE READ): frozen snapshot at first query + First-Committer-Wins on overlapping writes.',
      invariantLabel: 'On Call: 2 / 2 · OK',
      invariantTone: 'ok',
      t1Status: 'ACTIVE',
      t2Status: 'ACTIVE',
      t1ActiveLine: 0,
      t2ActiveLine: 0,
      t1Snap: isRc ? 'Pending (per-stmt)' : 'Pending (first query)',
      t2Snap: isRc ? 'Pending (per-stmt)' : 'Pending (first query)',
      rowAName: 'Alice (id=1)',
      rowBName: 'Bob (id=2)',
      rowAVersions: [{ version: 'v1', valueLabel: 'on_call=true', valueOk: true, xmin: 10, xmax: '0', state: 'live' }],
      rowBVersions: [{ version: 'v1', valueLabel: 'on_call=true', valueOk: true, xmin: 10, xmax: '0', state: 'live' }],
      siReadLocks: { rowA: [], rowB: [] },
      edges: [],
      graphCaption: isSsi
        ? 'SSI tracker armed; waiting for predicate reads.'
        : 'No rw-antidependency tracking under this isolation level.',
      commitOrderNote: 'Active XIDs (xip): {101, 102}',
    },
    {
      id: 2,
      shortLabel: 'T1 SELECT',
      title: 'T1 Reads COUNT(*) WHERE on_call = true → 2',
      bannerTone: 'normal',
      summary: isSsi
        ? 'T1 captures Snap(snap_xmin=101, snap_xmax=103, xip={101,102}), sees count=2, and attaches non-blocking SIREAD locks to Alice and Bob.'
        : 'T1 sees Alice v1 (true) and Bob v1 (true) → count=2. Because 2 >= 2, app code decides Alice can leave.',
      invariantLabel: 'On Call: 2 / 2 · OK',
      invariantTone: 'ok',
      t1Status: 'ACTIVE',
      t2Status: 'ACTIVE',
      t1ActiveLine: 1,
      t2ActiveLine: -1,
      t1Snap: snapActive,
      t2Snap: isRc ? 'Pending (per-stmt)' : 'Pending (first query)',
      rowAName: 'Alice (id=1)',
      rowBName: 'Bob (id=2)',
      rowAVersions: [{ version: 'v1', valueLabel: 'on_call=true', valueOk: true, xmin: 10, xmax: '0', state: 'live' }],
      rowBVersions: [{ version: 'v1', valueLabel: 'on_call=true', valueOk: true, xmin: 10, xmax: '0', state: 'live' }],
      siReadLocks: isSsi ? { rowA: ['T1'], rowB: ['T1'] } : { rowA: [], rowB: [] },
      edges: [],
      graphCaption: isSsi
        ? 'T1 holds SIREAD locks on {Alice, Bob}. Readers never block writers.'
        : 'No read locks retained after statement finishes.',
      commitOrderNote: 'T1 saw COUNT(*) = 2',
    },
    {
      id: 3,
      shortLabel: 'T2 SELECT',
      title: 'T2 Reads COUNT(*) WHERE on_call = true → Also 2',
      bannerTone: 'normal',
      summary: isSsi
        ? 'T2 freezes the same snapshot (xip={101,102}), sees count=2, and attaches its own SIREAD locks to Alice and Bob.'
        : 'T2 also reads Alice v1 and Bob v1 → count=2. Both transactions now believe the other doctor stays on call!',
      invariantLabel: 'On Call: 2 / 2 · OK',
      invariantTone: 'ok',
      t1Status: 'ACTIVE',
      t2Status: 'ACTIVE',
      t1ActiveLine: -1,
      t2ActiveLine: 1,
      t1Snap: snapActive,
      t2Snap: snapActive,
      rowAName: 'Alice (id=1)',
      rowBName: 'Bob (id=2)',
      rowAVersions: [{ version: 'v1', valueLabel: 'on_call=true', valueOk: true, xmin: 10, xmax: '0', state: 'live' }],
      rowBVersions: [{ version: 'v1', valueLabel: 'on_call=true', valueOk: true, xmin: 10, xmax: '0', state: 'live' }],
      siReadLocks: isSsi ? { rowA: ['T1', 'T2'], rowB: ['T1', 'T2'] } : { rowA: [], rowB: [] },
      edges: [],
      graphCaption: isSsi
        ? 'Both T1 and T2 hold SIREAD locks on {Alice, Bob}.'
        : 'Both apps cached count=2 in memory.',
      commitOrderNote: 'Both T1 & T2 saw COUNT(*) = 2',
    },
    {
      id: 4,
      shortLabel: 'T1 UPDATE',
      title: 'T1 Appends Alice v2 (on_call=false, t_xmin=101)',
      bannerTone: 'warn',
      summary: isSsi
        ? 'T1 stamps Alice v1.t_xmax=101 and appends v2. Alice carries T2’s SIREAD lock → SSI records T2 --rw--> T1!'
        : 'T1 locks row Alice, stamps v1.t_xmax=101, and appends v2 (t_xmin=101). MVCC keeps v1 intact for concurrent snapshots.',
      invariantLabel: 'Committed: 2 / 2 · T1 Open',
      invariantTone: 'warn',
      t1Status: 'ACTIVE',
      t2Status: 'ACTIVE',
      t1ActiveLine: 2,
      t2ActiveLine: -1,
      t1Snap: snapActive,
      t2Snap: snapActive,
      rowAName: 'Alice (id=1)',
      rowBName: 'Bob (id=2)',
      rowAVersions: [
        { version: 'v1', valueLabel: 'on_call=true', valueOk: true, xmin: 10, xmax: '101', state: 'superseded', tCtid: '→ v2' },
        { version: 'v2', valueLabel: 'on_call=false', valueOk: false, xmin: 101, xmax: '0', state: 'uncommitted' },
      ],
      rowBVersions: [{ version: 'v1', valueLabel: 'on_call=true', valueOk: true, xmin: 10, xmax: '0', state: 'live' }],
      siReadLocks: isSsi ? { rowA: ['T1', 'T2'], rowB: ['T1', 'T2'] } : { rowA: [], rowB: [] },
      edges: isSsi ? [{ from: 'T2', to: 'T1', label: 'rw (Alice)', kind: 'rw' }] : [],
      graphCaption: isSsi
        ? '1st rw-edge: T2 read Alice v1 before T1 overwrote it → T2 must serialize before T1.'
        : 'Only row Alice is X-locked; Bob is untouched.',
      commitOrderNote: 'WriteSet(T1) = {Alice}',
    },
    {
      id: 5,
      shortLabel: 'T2 UPDATE',
      title: 'T2 Appends Bob v2 (t_xmin=102) — Disjoint Row!',
      bannerTone: isSsi ? 'danger' : 'warn',
      summary: isSsi
        ? 'T2 updates Bob (disjoint row!). Bob carries T1’s SIREAD lock → SSI records T1 --rw--> T2, flagging dangerous structure T1 --rw--> T2 --rw--> T1!'
        : 'T2 locks Bob and appends Bob v2. Because WriteSet(T1)={Alice} and WriteSet(T2)={Bob} are DISJOINT, neither row locks nor First-Committer-Wins see a conflict!',
      invariantLabel: isSsi ? 'Dangerous rw-Cycle Flagged!' : 'Disjoint Writes · Blind!',
      invariantTone: isSsi ? 'danger' : 'warn',
      t1Status: 'ACTIVE',
      t2Status: 'ACTIVE',
      t1ActiveLine: -1,
      t2ActiveLine: 2,
      t1Snap: snapActive,
      t2Snap: snapActive,
      rowAName: 'Alice (id=1)',
      rowBName: 'Bob (id=2)',
      rowAVersions: [
        { version: 'v1', valueLabel: 'on_call=true', valueOk: true, xmin: 10, xmax: '101', state: 'superseded', tCtid: '→ v2' },
        { version: 'v2', valueLabel: 'on_call=false', valueOk: false, xmin: 101, xmax: '0', state: 'uncommitted' },
      ],
      rowBVersions: [
        { version: 'v1', valueLabel: 'on_call=true', valueOk: true, xmin: 10, xmax: '102', state: 'superseded', tCtid: '→ v2' },
        { version: 'v2', valueLabel: 'on_call=false', valueOk: false, xmin: 102, xmax: '0', state: 'uncommitted' },
      ],
      siReadLocks: isSsi ? { rowA: ['T1', 'T2'], rowB: ['T1', 'T2'] } : { rowA: [], rowB: [] },
      edges: isSsi
        ? [
            { from: 'T2', to: 'T1', label: 'rw (Alice)', kind: 'rw', dangerous: true },
            { from: 'T1', to: 'T2', label: 'rw (Bob)', kind: 'rw', dangerous: true },
          ]
        : [],
      graphCaption: isSsi
        ? 'DANGEROUS STRUCTURE: T1 --rw--> T2 --rw--> T1! Both cannot commit serially.'
        : 'Disjoint write sets ({Alice} ∩ {Bob} = ∅) — WW conflict check passes!',
      commitOrderNote: 'WriteSet(T1)={Alice}, WriteSet(T2)={Bob}',
    },
    {
      id: 6,
      shortLabel: 'T1 COMMIT',
      title: 'T1 Commits — Alice v2 Is Now Live',
      bannerTone: 'ok',
      summary: isSsi
        ? 'T1 commits first (Alice=false, Bob=true → 1 doctor on call). SSI retains T1’s SIREAD & rw-edge metadata because concurrent T2 is still open.'
        : isRc
        ? 'T1 commits Alice=false. T2 is NOT executing a statement here — its SELECT already ran at Step 3, so it never re-checks!'
        : 'T1 commits Alice=false. Because xid=101 ∈ T2’s xip[], T2’s frozen snapshot still hides Alice v2 — and FCW sees zero write overlap.',
      invariantLabel: 'On Call: 1 / 2 (Bob) · OK',
      invariantTone: 'ok',
      t1Status: 'COMMITTED',
      t2Status: 'ACTIVE',
      t1ActiveLine: 3,
      t2ActiveLine: -1,
      t1Snap: snapActive,
      t2Snap: snapAfterT1Commit,
      rowAName: 'Alice (id=1)',
      rowBName: 'Bob (id=2)',
      rowAVersions: [
        { version: 'v1', valueLabel: 'on_call=true', valueOk: true, xmin: 10, xmax: '101', state: 'superseded', tCtid: '→ v2' },
        { version: 'v2', valueLabel: 'on_call=false', valueOk: false, xmin: 101, xmax: '0', state: 'live' },
      ],
      rowBVersions: [
        { version: 'v1', valueLabel: 'on_call=true', valueOk: true, xmin: 10, xmax: '102', state: 'superseded', tCtid: '→ v2' },
        { version: 'v2', valueLabel: 'on_call=false', valueOk: false, xmin: 102, xmax: '0', state: 'uncommitted' },
      ],
      siReadLocks: isSsi ? { rowA: ['T1*', 'T2'], rowB: ['T1*', 'T2'] } : { rowA: [], rowB: [] },
      edges: isSsi
        ? [
            { from: 'T2', to: 'T1', label: 'rw (Alice)', kind: 'rw', dangerous: true },
            { from: 'T1', to: 'T2', label: 'rw (Bob)', kind: 'rw', dangerous: true },
          ]
        : [],
      graphCaption: isSsi
        ? 'T1 committed first (T1* retained in SSI table). T2 is now doomed at COMMIT.'
        : 'T1 committed cleanly. Bob v2 is still uncommitted.',
      commitOrderNote: 'T1 (xid=101) COMMITTED · 1st committer',
    },
    {
      id: 7,
      shortLabel: 'T2 COMMIT',
      title: isSsi
        ? 'SSI ABORTS T2 (SQLSTATE 40001) — Write Skew Stopped!'
        : 'T2 Commits — WRITE SKEW! 0 Doctors On Call!',
      bannerTone: isSsi ? 'ok' : 'danger',
      summary: isSsi
        ? 'At T2 COMMIT, SSI sees a dangerous structure with T1 already committed → aborts T2 (SQLSTATE 40001: serialization_failure). Bob stays on call!'
        : isRc
        ? 'Read Committed lets T2 commit Bob=false → 0/2 doctors on call! Impossible under any serial order.'
        : 'Snapshot Isolation lets T2 commit because First-Committer-Wins only checks SAME-row WW overlaps → 0/2 doctors on call (Write Skew)!',
      invariantLabel: isSsi ? 'On Call: 1 / 2 · PRESERVED' : 'On Call: 0 / 2 · WRITE SKEW!',
      invariantTone: isSsi ? 'ok' : 'danger',
      t1Status: 'COMMITTED',
      t2Status: isSsi ? 'ABORTED (40001)' : 'COMMITTED',
      t1ActiveLine: -1,
      t2ActiveLine: 3,
      t1Snap: snapActive,
      t2Snap: snapAfterT1Commit,
      rowAName: 'Alice (id=1)',
      rowBName: 'Bob (id=2)',
      rowAVersions: [
        { version: 'v1', valueLabel: 'on_call=true', valueOk: true, xmin: 10, xmax: '101', state: 'superseded', tCtid: '→ v2' },
        { version: 'v2', valueLabel: 'on_call=false', valueOk: false, xmin: 101, xmax: '0', state: 'live' },
      ],
      rowBVersions: isSsi
        ? [
            { version: 'v1', valueLabel: 'on_call=true', valueOk: true, xmin: 10, xmax: '102 (aborted)', state: 'live' },
            { version: 'v2', valueLabel: 'on_call=false', valueOk: false, xmin: 102, xmax: '0', state: 'aborted' },
          ]
        : [
            { version: 'v1', valueLabel: 'on_call=true', valueOk: true, xmin: 10, xmax: '102', state: 'superseded', tCtid: '→ v2' },
            { version: 'v2', valueLabel: 'on_call=false', valueOk: false, xmin: 102, xmax: '0', state: 'live' },
          ],
      siReadLocks: { rowA: [], rowB: [] },
      edges: isSsi
        ? [
            { from: 'T2', to: 'T1', label: 'rw (Alice)', kind: 'rw', dangerous: true },
            { from: 'T1', to: 'T2', label: 'rw (Bob) → ABORT', kind: 'rw', dangerous: true },
          ]
        : [],
      graphCaption: isSsi
        ? 'SQLSTATE 40001 raised on T2 → Bob v2 rolled back. App retries T2, sees count=1, declines!'
        : 'Non-serializable outcome: neither (T1;T2) nor (T2;T1) can leave 0 doctors on call!',
      commitOrderNote: isSsi
        ? 'T1 COMMITTED · T2 ABORTED (40001)'
        : 'Both COMMITTED · Invariant Broken',
    },
  ];
}

function buildLostUpdateSteps(mode: IsolationMode): StepSnapshot[] {
  const isRc = mode === 'rc';
  const isSsi = mode === 'ssi';
  const abortsT2 = !isRc; // Both SI (FCW) and SSI prevent same-row Lost Update!

  const snapActive = isRc
    ? 'Per-stmt: snap_xmax=103, xip={101,102}'
    : 'Txn snap: snap_xmin=101, snap_xmax=103, xip={101,102}';

  const snapAfterT1Commit = isRc
    ? 'Fresh stmt snap sees xid=101 (committed qty=9)'
    : 'Frozen snap: xip={101,102} (sees v1 qty=10!)';

  return [
    {
      id: 0,
      shortLabel: 'Init',
      title: 'Initial Heap — Single Row inventory(GPU, qty=10)',
      bannerTone: 'ok',
      summary:
        'Committed xid=10 inserted GPU with qty=10. Two concurrent checkouts each buy 1 unit via read-modify-write (expected final qty = 8).',
      invariantLabel: 'qty = 10 · Expected after 2 sales: 8',
      invariantTone: 'ok',
      t1Status: 'IDLE',
      t2Status: 'IDLE',
      t1ActiveLine: -1,
      t2ActiveLine: -1,
      t1Snap: '—',
      t2Snap: '—',
      rowAName: "inventory (sku='GPU')",
      rowAVersions: [{ version: 'v1', valueLabel: 'qty=10', valueOk: true, xmin: 10, xmax: '0', state: 'live' }],
      siReadLocks: { rowA: [], rowB: [] },
      edges: [],
      graphCaption: 'No active transactions yet.',
      commitOrderNote: 'Committed XID ≤ 100',
    },
    {
      id: 1,
      shortLabel: 'BEGIN',
      title: 'T1 (xid=101) & T2 (xid=102) Both BEGIN',
      bannerTone: 'normal',
      summary: isRc
        ? 'Both checkout workers start under READ COMMITTED. App reads qty in memory, subtracts 1, and sends literal UPDATE qty=9.'
        : 'Both start under Snapshot Isolation / SSI. First-Committer-Wins (FCW) tracks concurrent writes to the SAME row!',
      invariantLabel: 'qty = 10 · 2 Active Buyers',
      invariantTone: 'ok',
      t1Status: 'ACTIVE',
      t2Status: 'ACTIVE',
      t1ActiveLine: 0,
      t2ActiveLine: 0,
      t1Snap: isRc ? 'Pending (per-stmt)' : 'Pending (first query)',
      t2Snap: isRc ? 'Pending (per-stmt)' : 'Pending (first query)',
      rowAName: "inventory (sku='GPU')",
      rowAVersions: [{ version: 'v1', valueLabel: 'qty=10', valueOk: true, xmin: 10, xmax: '0', state: 'live' }],
      siReadLocks: { rowA: [], rowB: [] },
      edges: [],
      graphCaption: 'Both transactions about to read the SAME row (sku=GPU).',
      commitOrderNote: 'Active XIDs (xip): {101, 102}',
    },
    {
      id: 2,
      shortLabel: 'T1 SELECT',
      title: 'T1 Reads GPU qty → 10 (App Computes 10 - 1 = 9)',
      bannerTone: 'normal',
      summary:
        'T1 reads v1 (qty=10) from its snapshot. Application code computes next_qty = 9 in local RAM.',
      invariantLabel: 'qty = 10 · T1 read 10',
      invariantTone: 'ok',
      t1Status: 'ACTIVE',
      t2Status: 'ACTIVE',
      t1ActiveLine: 1,
      t2ActiveLine: -1,
      t1Snap: snapActive,
      t2Snap: isRc ? 'Pending (per-stmt)' : 'Pending (first query)',
      rowAName: "inventory (sku='GPU')",
      rowAVersions: [{ version: 'v1', valueLabel: 'qty=10', valueOk: true, xmin: 10, xmax: '0', state: 'live' }],
      siReadLocks: isSsi ? { rowA: ['T1'], rowB: [] } : { rowA: [], rowB: [] },
      edges: [],
      graphCaption: isSsi ? 'T1 attaches SIREAD lock on GPU.' : 'T1 holds no row lock during plain SELECT.',
      commitOrderNote: 'T1 cached qty=10',
    },
    {
      id: 3,
      shortLabel: 'T2 SELECT',
      title: 'T2 Also Reads GPU qty → 10 (App Computes 10 - 1 = 9)',
      bannerTone: 'normal',
      summary:
        'T2 reads the exact same committed version v1 (qty=10) and also computes next_qty = 9 in app memory.',
      invariantLabel: 'qty = 10 · Both read 10!',
      invariantTone: 'warn',
      t1Status: 'ACTIVE',
      t2Status: 'ACTIVE',
      t1ActiveLine: -1,
      t2ActiveLine: 1,
      t1Snap: snapActive,
      t2Snap: snapActive,
      rowAName: "inventory (sku='GPU')",
      rowAVersions: [{ version: 'v1', valueLabel: 'qty=10', valueOk: true, xmin: 10, xmax: '0', state: 'live' }],
      siReadLocks: isSsi ? { rowA: ['T1', 'T2'], rowB: [] } : { rowA: [], rowB: [] },
      edges: [],
      graphCaption: 'Classic read-modify-write race setup on the SAME row.',
      commitOrderNote: 'Both T1 & T2 cached qty=10',
    },
    {
      id: 4,
      shortLabel: 'T1 UPDATE',
      title: 'T1 Locks GPU & Appends v2 (qty=9, t_xmin=101)',
      bannerTone: 'warn',
      summary:
        'T1 acquires the row X-lock on GPU, stamps v1.t_xmax=101, and appends v2 (qty=9). T2 has not written yet.',
      invariantLabel: 'Committed: 10 · T1 wrote 9',
      invariantTone: 'warn',
      t1Status: 'ACTIVE',
      t2Status: 'ACTIVE',
      t1ActiveLine: 2,
      t2ActiveLine: -1,
      t1Snap: snapActive,
      t2Snap: snapActive,
      rowAName: "inventory (sku='GPU')",
      rowAVersions: [
        { version: 'v1', valueLabel: 'qty=10', valueOk: true, xmin: 10, xmax: '101', state: 'superseded', tCtid: '→ v2' },
        { version: 'v2', valueLabel: 'qty=9', valueOk: true, xmin: 101, xmax: '0', state: 'uncommitted' },
      ],
      siReadLocks: isSsi ? { rowA: ['T1', 'T2'], rowB: [] } : { rowA: [], rowB: [] },
      edges: isSsi ? [{ from: 'T2', to: 'T1', label: 'rw (GPU)', kind: 'rw' }] : [],
      graphCaption: 'T1 holds exclusive write lock on GPU until COMMIT.',
      commitOrderNote: 'WriteSet(T1) = {GPU}',
    },
    {
      id: 5,
      shortLabel: 'T1 COMMIT',
      title: 'T1 Commits First — GPU v2 (qty=9) Is Now Live',
      bannerTone: 'ok',
      summary:
        'T1 commits and releases its row lock. GPU v2 (qty=9, t_xmin=101) is now the latest committed version!',
      invariantLabel: 'Committed qty = 9 · T1 Done',
      invariantTone: 'ok',
      t1Status: 'COMMITTED',
      t2Status: 'ACTIVE',
      t1ActiveLine: 3,
      t2ActiveLine: -1,
      t1Snap: snapActive,
      t2Snap: snapAfterT1Commit,
      rowAName: "inventory (sku='GPU')",
      rowAVersions: [
        { version: 'v1', valueLabel: 'qty=10', valueOk: true, xmin: 10, xmax: '101', state: 'superseded', tCtid: '→ v2' },
        { version: 'v2', valueLabel: 'qty=9', valueOk: true, xmin: 101, xmax: '0', state: 'live' },
      ],
      siReadLocks: isSsi ? { rowA: ['T1*', 'T2'], rowB: [] } : { rowA: [], rowB: [] },
      edges: isSsi ? [{ from: 'T2', to: 'T1', label: 'rw (GPU)', kind: 'rw' }] : [],
      graphCaption: 'T1 committed v2 (qty=9). Watch what happens when T2 runs UPDATE GPU next!',
      commitOrderNote: 'T1 (xid=101) COMMITTED · 1st committer',
    },
    {
      id: 6,
      shortLabel: 'T2 UPDATE',
      title: abortsT2
        ? 'FIRST-COMMITTER-WINS ABORTS T2 (SQLSTATE 40001)!'
        : 'Read Committed Lets T2 Overwrite v2 → v3 (qty=9)!',
      bannerTone: abortsT2 ? 'ok' : 'danger',
      summary: abortsT2
        ? 'T2 tries to update GPU, but sees v1 was ALREADY superseded by committed xid=101 (invisible to T2’s snapshot!). First-Committer-Wins immediately aborts T2 with SQLSTATE 40001!'
        : 'Under Read Committed, T2’s UPDATE takes a fresh snapshot, sees v2 (qty=9), and blindly overwrites it with the app’s stale literal qty=9 — clobbering T1’s sale!',
      invariantLabel: abortsT2 ? 'FCW Blocked Lost Update! (qty=9)' : 'T2 Overwrote T1’s Sale! (qty=9)',
      invariantTone: abortsT2 ? 'ok' : 'danger',
      t1Status: 'COMMITTED',
      t2Status: abortsT2 ? 'ABORTED (40001)' : 'ACTIVE',
      t1ActiveLine: -1,
      t2ActiveLine: 2,
      t1Snap: snapActive,
      t2Snap: snapAfterT1Commit,
      rowAName: "inventory (sku='GPU')",
      rowAVersions: abortsT2
        ? [
            { version: 'v1', valueLabel: 'qty=10', valueOk: true, xmin: 10, xmax: '101', state: 'superseded', tCtid: '→ v2' },
            { version: 'v2', valueLabel: 'qty=9', valueOk: true, xmin: 101, xmax: '0', state: 'live' },
          ]
        : [
            { version: 'v1', valueLabel: 'qty=10', valueOk: true, xmin: 10, xmax: '101', state: 'superseded', tCtid: '→ v2' },
            { version: 'v2', valueLabel: 'qty=9', valueOk: true, xmin: 101, xmax: '102', state: 'superseded', tCtid: '→ v3' },
            { version: 'v3', valueLabel: 'qty=9 (clobbered!)', valueOk: false, xmin: 102, xmax: '0', state: 'uncommitted' },
          ],
      siReadLocks: { rowA: [], rowB: [] },
      edges: abortsT2
        ? [{ from: 'T1', to: 'T2', label: 'WW conflict (GPU) → ABORT', kind: 'ww', dangerous: true }]
        : [{ from: 'T1', to: 'T2', label: 'ww overwrite (allowed in RC)', kind: 'ww' }],
      graphCaption: abortsT2
        ? 'WriteSet(T1) ∩ WriteSet(T2) = {GPU} ≠ ∅ → First-Committer-Wins catches Lost Update BEFORE COMMIT!'
        : 'Read Committed does not enforce First-Committer-Wins across separate SELECT & UPDATE statements.',
      commitOrderNote: abortsT2
        ? 'T1 COMMITTED · T2 ABORTED (40001)'
        : 'T2 overwrote v2 with stale qty=9',
    },
    {
      id: 7,
      shortLabel: 'Result',
      title: abortsT2
        ? 'Lost Update Prevented — T2 Retries, Reads 9, Writes 8!'
        : 'T2 Commits — LOST UPDATE! 2 GPUs Sold, Stock Only Dropped by 1!',
      bannerTone: abortsT2 ? 'ok' : 'danger',
      summary: abortsT2
        ? 'Both Snapshot Isolation (FCW) and SSI stop same-row Lost Updates! Notice the contrast: SI blocks Lost Updates (same row) but allows Write Skew (disjoint rows).'
        : 'T2 commits v3 (qty=9). Two customers bought GPUs, yet inventory only decremented from 10 to 9 — T1’s update vanished!',
      invariantLabel: abortsT2 ? 'Safe: Retry → qty = 8' : 'LOST UPDATE: qty = 9 (should be 8!)',
      invariantTone: abortsT2 ? 'ok' : 'danger',
      t1Status: 'COMMITTED',
      t2Status: abortsT2 ? 'ABORTED (40001)' : 'COMMITTED',
      t1ActiveLine: -1,
      t2ActiveLine: abortsT2 ? 2 : 3,
      t1Snap: snapActive,
      t2Snap: snapAfterT1Commit,
      rowAName: "inventory (sku='GPU')",
      rowAVersions: abortsT2
        ? [
            { version: 'v1', valueLabel: 'qty=10', valueOk: true, xmin: 10, xmax: '101', state: 'superseded', tCtid: '→ v2' },
            { version: 'v2', valueLabel: 'qty=9', valueOk: true, xmin: 101, xmax: '0', state: 'live' },
          ]
        : [
            { version: 'v1', valueLabel: 'qty=10', valueOk: true, xmin: 10, xmax: '101', state: 'superseded', tCtid: '→ v2' },
            { version: 'v2', valueLabel: 'qty=9', valueOk: true, xmin: 101, xmax: '102', state: 'superseded', tCtid: '→ v3' },
            { version: 'v3', valueLabel: 'qty=9 (LOST -1)', valueOk: false, xmin: 102, xmax: '0', state: 'live' },
          ],
      siReadLocks: { rowA: [], rowB: [] },
      edges: abortsT2
        ? [{ from: 'T1', to: 'T2', label: 'WW conflict (GPU) → 40001', kind: 'ww', dangerous: true }]
        : [{ from: 'T1', to: 'T2', label: 'Silent Lost Update!', kind: 'ww', dangerous: true }],
      graphCaption: abortsT2
        ? 'Same-row WW overlap is caught by BOTH Snapshot Isolation (FCW) and SSI!'
        : 'Under Read Committed, use atomic SQL (SET qty = qty - 1) or FOR UPDATE to avoid Lost Updates.',
      commitOrderNote: abortsT2
        ? 'T1 COMMITTED · T2 ABORTED (40001)'
        : 'Both COMMITTED · 1 Update Lost!',
    },
  ];
}

function VersionChainCard({
  rowName,
  versions,
  siReadLocks,
  showSiRead,
}: {
  rowName: string;
  versions: TupleVersion[];
  siReadLocks: string[];
  showSiRead: boolean;
}) {
  return (
    <div
      style={{
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-sm)',
        background: 'var(--bg-subtle)',
        padding: '0.42rem 0.55rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.3rem',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.35rem' }}>
        <span style={{ fontWeight: 700, fontSize: '0.78rem', color: 'var(--text)' }}>Row: {rowName}</span>
        {showSiRead && siReadLocks.length > 0 && (
          <span
            className="mono"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.2rem',
              fontSize: '0.65rem',
              fontWeight: 600,
              padding: '0.08rem 0.35rem',
              borderRadius: 'var(--radius-xs)',
              background: 'var(--purple-soft)',
              border: '1px solid var(--purple-border)',
              color: 'var(--purple)',
            }}
          >
            <Lock size={9} /> SIREAD: {siReadLocks.join(', ')}
          </span>
        )}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
        {versions.map((v, idx) => {
          const border =
            v.state === 'live'
              ? 'var(--ok-border)'
              : v.state === 'uncommitted'
              ? 'var(--warn-border)'
              : v.state === 'aborted'
              ? 'var(--danger-border)'
              : 'var(--border-strong)';
          const bg =
            v.state === 'live'
              ? 'var(--ok-soft)'
              : v.state === 'uncommitted'
              ? 'var(--warn-soft)'
              : v.state === 'aborted'
              ? 'var(--danger-soft)'
              : 'var(--bg-elevated)';
          const badgeColor =
            v.state === 'live'
              ? 'var(--ok)'
              : v.state === 'uncommitted'
              ? 'var(--warn)'
              : v.state === 'aborted'
              ? 'var(--danger)'
              : 'var(--text-muted)';

          return (
            <div key={`${rowName}-${v.version}`} style={{ display: 'flex', alignItems: 'center', gap: '0.28rem' }}>
              {idx > 0 && (
                <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 700 }}>
                  →
                </span>
              )}
              <div
                className="mvcc-tuple-card"
                style={{
                  border: `1.5px solid ${border}`,
                  background: bg,
                  borderRadius: 'var(--radius-xs)',
                  padding: '0.24rem 0.44rem',
                  fontSize: '0.69rem',
                  opacity: v.state === 'superseded' || v.state === 'aborted' ? 0.78 : 1,
                  textDecoration: v.state === 'aborted' ? 'line-through' : 'none',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  <strong className="mono" style={{ color: 'var(--text)' }}>
                    {v.version}
                  </strong>
                  <span className="mono" style={{ fontWeight: 700, color: v.valueOk ? 'var(--ok)' : 'var(--danger)' }}>
                    {v.valueLabel}
                  </span>
                  <span
                    className="mono"
                    style={{
                      fontSize: '0.61rem',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      color: badgeColor,
                    }}
                  >
                    [{v.state}]
                  </span>
                </div>
                <div className="mono" style={{ fontSize: '0.64rem', color: 'var(--text-muted)', marginTop: '0.06rem' }}>
                  t_xmin={v.xmin} · t_xmax={v.xmax}
                  {v.tCtid ? ` · ctid ${v.tCtid}` : ''}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function MvccIsolationLab() {
  const { reducedMotion } = useSlidePlayback();
  const [scenario, setScenario] = useState<ScenarioId>('write-skew');
  const [mode, setMode] = useState<IsolationMode>('ssi');
  const [stepIdx, setStepIdx] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const bannerRef = useRef<HTMLDivElement>(null);

  const steps = scenario === 'write-skew' ? buildWriteSkewSteps(mode) : buildLostUpdateSteps(mode);
  const current = steps[stepIdx] ?? steps[0];
  const modeMeta = MODES.find((m) => m.id === mode) ?? MODES[2];
  const t1Lines = scenario === 'write-skew' ? WRITE_SKEW_T1_LINES : LOST_UPDATE_T1_LINES;
  const t2Lines = scenario === 'write-skew' ? WRITE_SKEW_T2_LINES : LOST_UPDATE_T2_LINES;

  useGSAP(
    () => {
      if (!containerRef.current || reducedMotion) return;
      const cards = containerRef.current.querySelectorAll('.mvcc-tuple-card');
      if (cards.length > 0) {
        gsap.fromTo(
          cards,
          { scale: 0.96, opacity: 0.72 },
          { scale: 1, opacity: 1, duration: 0.22, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
        );
      }

      if (bannerRef.current && (current.invariantTone === 'danger' || current.t2Status === 'ABORTED (40001)')) {
        gsap.fromTo(
          bannerRef.current,
          { x: -4 },
          { x: 0, duration: 0.3, ease: 'elastic.out(1.2, 0.45)', overwrite: 'auto' }
        );
      }
    },
    { dependencies: [stepIdx, mode, scenario, reducedMotion], scope: containerRef }
  );

  const topEdge = current.edges.find((e) => e.from === 'T1' && e.to === 'T2');
  const bottomEdge = current.edges.find((e) => e.from === 'T2' && e.to === 'T1');
  const isCycle = Boolean(topEdge && bottomEdge);

  const switchScenario = (next: ScenarioId) => {
    setScenario(next);
    setStepIdx(0);
  };

  return (
    <CustomLab
      title="MVCC, First-Committer-Wins & SSI Capstone Simulator"
      badge={modeMeta.pgSql}
      actions={
        <>
          <button
            type="button"
            className="step-btn"
            disabled={stepIdx === 0}
            onClick={() => setStepIdx((s) => Math.max(0, s - 1))}
          >
            <ChevronLeft size={13} /> Back
          </button>
          <span className="slide-counter">
            {stepIdx} / {steps.length - 1}
          </span>
          <button
            type="button"
            className="step-btn primary"
            disabled={stepIdx === steps.length - 1}
            onClick={() => setStepIdx((s) => Math.min(steps.length - 1, s + 1))}
          >
            Next <ChevronRight size={13} />
          </button>
          <button type="button" className="step-btn" onClick={() => setStepIdx(0)}>
            <RotateCcw size={12} /> Reset
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.42rem' }}>
        {/* Compact Controls Row: Scenario Toggle + Isolation Mode Toggle */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.4rem',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem', alignItems: 'center' }}>
            <span className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)', fontWeight: 700 }}>
              Scenario:
            </span>
            <button
              type="button"
              className={`step-btn ${scenario === 'lost-update' ? 'active' : ''}`}
              style={{ padding: '0.22rem 0.5rem', fontSize: '0.73rem' }}
              onClick={() => switchScenario('lost-update')}
            >
              1. Lost Update (Same Row)
            </button>
            <button
              type="button"
              className={`step-btn ${scenario === 'write-skew' ? 'active' : ''}`}
              style={{ padding: '0.22rem 0.5rem', fontSize: '0.73rem' }}
              onClick={() => switchScenario('write-skew')}
            >
              2. Write Skew (Disjoint Rows)
            </button>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem', alignItems: 'center' }}>
            <span className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)', fontWeight: 700 }}>
              Isolation:
            </span>
            {MODES.map((m) => {
              const safe = scenario === 'write-skew' ? m.protectsWriteSkew : m.protectsLostUpdate;
              return (
                <button
                  key={m.id}
                  type="button"
                  className={`step-btn ${mode === m.id ? 'active' : ''}`}
                  style={{ padding: '0.22rem 0.5rem', fontSize: '0.73rem' }}
                  onClick={() => setMode(m.id)}
                >
                  {safe ? <ShieldCheck size={12} /> : <ShieldAlert size={12} />}
                  {m.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Single-line Compact Step Pills */}
        <div className="step-pills" style={{ gap: '0.25rem' }}>
          {steps.map((s) => (
            <button
              key={s.id}
              type="button"
              className={`step-pill ${s.id === stepIdx ? 'active' : ''}`}
              style={{ padding: '0.16rem 0.45rem', fontSize: '0.69rem' }}
              onClick={() => setStepIdx(s.id)}
            >
              {s.id}. {s.shortLabel}
            </button>
          ))}
        </div>

        {/* Status Banner */}
        <div
          ref={bannerRef}
          className={`lab-banner ${
            current.bannerTone === 'ok'
              ? 'lab-banner--ok'
              : current.bannerTone === 'danger'
              ? 'lab-banner--danger'
              : current.bannerTone === 'warn'
              ? 'lab-banner--warn'
              : ''
          }`}
          style={{ padding: '0.4rem 0.65rem' }}
        >
          <div style={{ flex: '1 1 380px', fontSize: '0.77rem', lineHeight: 1.38 }}>
            <strong style={{ color: 'var(--text)' }}>{current.title}: </strong>
            <span style={{ color: 'var(--text-secondary)' }}>{current.summary}</span>
          </div>
          <span
            className="mono"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.28rem',
              padding: '0.18rem 0.52rem',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.69rem',
              fontWeight: 700,
              border: `1px solid ${
                current.invariantTone === 'ok'
                  ? 'var(--ok-border)'
                  : current.invariantTone === 'danger'
                  ? 'var(--danger-border)'
                  : 'var(--warn-border)'
              }`,
              background:
                current.invariantTone === 'ok'
                  ? 'var(--ok-soft)'
                  : current.invariantTone === 'danger'
                  ? 'var(--danger-soft)'
                  : 'var(--warn-soft)',
              color:
                current.invariantTone === 'ok'
                  ? 'var(--ok)'
                  : current.invariantTone === 'danger'
                  ? 'var(--danger)'
                  : 'var(--warn)',
            }}
          >
            {current.invariantTone === 'ok' ? <CheckCircle2 size={12} /> : <AlertTriangle size={12} />}
            {current.invariantLabel}
          </span>
        </div>

        {/* Main 2-Column Interactive Stage */}
        <div className="lab-grid-2" style={{ gap: '0.55rem' }}>
          {/* Left: Concurrent Transactions & Snapshot Watermarks */}
          <div className="panel-box" style={{ minWidth: 0, padding: '0.55rem 0.65rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.4rem' }}>
              <div className="panel-box-title" style={{ margin: 0, fontSize: '0.79rem' }}>
                Concurrent Transactions &amp; Snapshots
              </div>
              <span className="mono" style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>
                {modeMeta.snapshotPolicy}
              </span>
            </div>

            {[
              {
                name: scenario === 'write-skew' ? 'T1 (Alice leaves shift)' : 'T1 (Buyer 1 checkout)',
                xid: 101,
                status: current.t1Status,
                activeLine: current.t1ActiveLine,
                snap: current.t1Snap,
                lines: t1Lines,
                accent: 'var(--accent)',
              },
              {
                name: scenario === 'write-skew' ? 'T2 (Bob leaves shift)' : 'T2 (Buyer 2 checkout)',
                xid: 102,
                status: current.t2Status,
                activeLine: current.t2ActiveLine,
                snap: current.t2Snap,
                lines: t2Lines,
                accent: 'var(--purple)',
              },
            ].map((tx) => {
              const statusColor =
                tx.status === 'COMMITTED'
                  ? 'var(--ok)'
                  : tx.status === 'ABORTED (40001)'
                  ? 'var(--danger)'
                  : tx.status === 'ACTIVE'
                  ? tx.accent
                  : 'var(--text-muted)';
              return (
                <div
                  key={tx.xid}
                  style={{
                    border: '1px solid var(--border)',
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--bg-code)',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0.24rem 0.5rem',
                      background: 'var(--bg-subtle)',
                      borderBottom: '1px solid var(--border)',
                      fontSize: '0.72rem',
                    }}
                  >
                    <strong style={{ color: tx.accent }}>{tx.name}</strong>
                    <span className="mono" style={{ fontWeight: 700, fontSize: '0.66rem', color: statusColor }}>
                      {tx.status}
                    </span>
                  </div>
                  <div style={{ padding: '0.24rem 0.4rem', display: 'flex', flexDirection: 'column', gap: '0.08rem' }}>
                    {tx.lines.map((line, lIdx) => {
                      const active = lIdx === tx.activeLine;
                      return (
                        <div
                          key={line}
                          className="mono"
                          style={{
                            fontSize: '0.66rem',
                            padding: '0.09rem 0.3rem',
                            borderRadius: 'var(--radius-xs)',
                            background: active ? 'var(--bg-code-highlight)' : 'transparent',
                            borderLeft: `2.5px solid ${active ? tx.accent : 'transparent'}`,
                            color: active ? 'var(--text)' : 'var(--text-muted)',
                            fontWeight: active ? 600 : 400,
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          }}
                        >
                          {line}
                        </div>
                      );
                    })}
                  </div>
                  <div
                    className="mono"
                    style={{
                      padding: '0.18rem 0.5rem',
                      borderTop: '1px solid var(--border)',
                      background: 'var(--bg-subtle)',
                      fontSize: '0.64rem',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <strong>{tx.snap}</strong>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: MVCC Heap Chains + Conflict / SSI Graph */}
          <div style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.48rem' }}>
            <div className="panel-box" style={{ padding: '0.55rem 0.65rem', display: 'flex', flexDirection: 'column', gap: '0.36rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div className="panel-box-title" style={{ margin: 0, fontSize: '0.79rem' }}>
                  MVCC Heap Version Chains
                </div>
                <span className="mono" style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>
                  {current.commitOrderNote}
                </span>
              </div>

              <VersionChainCard
                rowName={current.rowAName}
                versions={current.rowAVersions}
                siReadLocks={current.siReadLocks.rowA}
                showSiRead={mode === 'ssi'}
              />
              {current.rowBName && current.rowBVersions && (
                <VersionChainCard
                  rowName={current.rowBName}
                  versions={current.rowBVersions}
                  siReadLocks={current.siReadLocks.rowB}
                  showSiRead={mode === 'ssi'}
                />
              )}
            </div>

            <div className="panel-box" style={{ padding: '0.5rem 0.65rem', display: 'flex', flexDirection: 'column', gap: '0.26rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div className="panel-box-title" style={{ margin: 0, fontSize: '0.79rem' }}>
                  {mode === 'ssi' ? 'SSI rw-Antidependency / WW Graph' : 'Conflict Detection Graph'}
                </div>
                <span
                  className="mono"
                  style={{
                    fontSize: '0.65rem',
                    fontWeight: 700,
                    color: isCycle || topEdge?.dangerous ? 'var(--danger)' : mode === 'ssi' ? 'var(--purple)' : 'var(--text-muted)',
                  }}
                >
                  {isCycle
                    ? 'CYCLE: T1 --rw--> T2 --rw--> T1'
                    : topEdge
                    ? topEdge.label
                    : bottomEdge
                    ? bottomEdge.label
                    : mode === 'ssi'
                    ? '0 conflict edges'
                    : 'Only same-row WW checked'}
                </span>
              </div>

              <svg
                viewBox="0 0 420 82"
                style={{ width: '100%', height: 'auto', display: 'block', maxHeight: 82 }}
                role="img"
                aria-label="Dependency and conflict graph between T1 and T2"
              >
                <defs>
                  <marker id="rw-arrow-danger" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                    <path d="M0,1 L7,4 L0,7 Z" fill="var(--danger)" />
                  </marker>
                  <marker id="rw-arrow-purple" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                    <path d="M0,1 L7,4 L0,7 Z" fill="var(--purple)" />
                  </marker>
                </defs>

                {/* T1 Node */}
                <rect
                  x="20"
                  y="20"
                  width="96"
                  height="40"
                  rx="8"
                  fill={current.t1Status === 'COMMITTED' ? 'var(--ok-soft)' : 'var(--accent-soft)'}
                  stroke={current.t1Status === 'COMMITTED' ? 'var(--ok)' : 'var(--accent)'}
                  strokeWidth="1.8"
                />
                <text x="68" y="38" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
                  T1 (101)
                </text>
                <text x="68" y="52" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {current.t1Status}
                </text>

                {/* T2 Node */}
                <rect
                  x="304"
                  y="20"
                  width="96"
                  height="40"
                  rx="8"
                  fill={
                    current.t2Status === 'ABORTED (40001)' || current.t2Status === 'COMMITTED'
                      ? 'var(--danger-soft)'
                      : 'var(--purple-soft)'
                  }
                  stroke={
                    current.t2Status === 'ABORTED (40001)' || current.t2Status === 'COMMITTED'
                      ? 'var(--danger)'
                      : 'var(--purple)'
                  }
                  strokeWidth="1.8"
                />
                <text x="352" y="38" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
                  T2 (102)
                </text>
                <text x="352" y="52" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {current.t2Status === 'ABORTED (40001)' ? 'ABORT 40001' : current.t2Status}
                </text>

                {/* Top curve: T1 -> T2 */}
                {topEdge ? (
                  <>
                    <path
                      d="M 118 29 Q 210 4 300 29"
                      fill="none"
                      stroke={topEdge.dangerous ? 'var(--danger)' : 'var(--purple)'}
                      strokeWidth="2.1"
                      strokeDasharray={topEdge.kind === 'rw' ? '5 3' : undefined}
                      markerEnd={topEdge.dangerous ? 'url(#rw-arrow-danger)' : 'url(#rw-arrow-purple)'}
                    />
                    <text
                      x="210"
                      y="14"
                      textAnchor="middle"
                      fontSize="9.3"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill={topEdge.dangerous ? 'var(--danger)' : 'var(--purple)'}
                    >
                      {topEdge.label}
                    </text>
                  </>
                ) : (
                  <path
                    d="M 118 29 Q 210 8 300 29"
                    fill="none"
                    stroke="var(--border)"
                    strokeWidth="1.1"
                    strokeDasharray="3 4"
                  />
                )}

                {/* Bottom curve: T2 -> T1 */}
                {bottomEdge ? (
                  <>
                    <path
                      d="M 302 52 Q 210 77 120 52"
                      fill="none"
                      stroke={isCycle || bottomEdge.dangerous ? 'var(--danger)' : 'var(--purple)'}
                      strokeWidth="2.1"
                      strokeDasharray="5 3"
                      markerEnd={isCycle || bottomEdge.dangerous ? 'url(#rw-arrow-danger)' : 'url(#rw-arrow-purple)'}
                    />
                    <text
                      x="210"
                      y="76"
                      textAnchor="middle"
                      fontSize="9.3"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill={isCycle || bottomEdge.dangerous ? 'var(--danger)' : 'var(--purple)'}
                    >
                      {bottomEdge.label}
                    </text>
                  </>
                ) : (
                  <path
                    d="M 302 52 Q 210 73 120 52"
                    fill="none"
                    stroke="var(--border)"
                    strokeWidth="1.1"
                    strokeDasharray="3 4"
                  />
                )}

                {!topEdge && !bottomEdge && (
                  <text x="210" y="44" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-faint)">
                    {mode === 'ssi' ? 'No conflict edge yet' : 'Not tracking rw-antidependencies'}
                  </text>
                )}
              </svg>

              <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', lineHeight: 1.35 }}>
                {current.graphCaption}
              </div>
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
