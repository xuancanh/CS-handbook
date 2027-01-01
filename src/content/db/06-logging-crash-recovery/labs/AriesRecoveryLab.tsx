import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Database,
  Flame,
  HardDrive,
  RotateCcw,
  ScrollText,
  Zap,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

interface WalEntry {
  lsn: number;
  prevLsn: number | null;
  txn: string;
  page: string | null;
  type: 'UPDATE' | 'COMMIT' | 'CHECKPOINT' | 'CLR' | 'END';
  payload: string;
  undoNextLsn?: number | null;
  isNew?: boolean;
}

interface AttRow {
  txn: string;
  status: 'ACTIVE (Loser)' | 'COMMITTED (Winner)' | 'ABORTING (Undo)' | 'DONE';
  lastLsn: number;
  undoNext?: number | null;
  tone: 'danger' | 'ok' | 'warn' | 'muted';
}

interface DptRow {
  page: string;
  recLsn: number;
  note: string;
}

interface ToUndoEntry {
  lsn: number;
  txn: string;
  isClr?: boolean;
}

interface DiskPageState {
  page: string;
  account: string;
  balance: number;
  pageLsn: number;
  badge: string;
  tone: 'danger' | 'warn' | 'ok' | 'accent';
  changed?: boolean;
}

interface RecoveryStep {
  id: string;
  pillLabel: string;
  phaseBadge: string;
  phaseTone: 'danger' | 'accent' | 'warn' | 'purple' | 'ok';
  bannerTone: 'danger' | 'warn' | 'ok' | 'neutral';
  headline: string;
  explanation: string;
  walRecords: WalEntry[];
  activeLsn?: number | null;
  scannedLsns?: number[];
  skippedLsns?: number[];
  redoneLsns?: number[];
  undoneLsns?: number[];
  att: AttRow[];
  dpt: DptRow[];
  toUndoHeap?: ToUndoEntry[];
  minRecLsn: number | null;
  pages: DiskPageState[];
}

const BASE_WAL: WalEntry[] = [
  {
    lsn: 10,
    prevLsn: null,
    txn: 'T3',
    page: 'P3',
    type: 'UPDATE',
    payload: 'Acct C: $500 → $700',
  },
  {
    lsn: 20,
    prevLsn: 10,
    txn: 'T3',
    page: null,
    type: 'COMMIT',
    payload: 'T3 committed (P3 flushed)',
  },
  {
    lsn: 30,
    prevLsn: null,
    txn: 'T2',
    page: 'P1',
    type: 'UPDATE',
    payload: 'Acct A: $500 → $400',
  },
  {
    lsn: 40,
    prevLsn: null,
    txn: '—',
    page: null,
    type: 'CHECKPOINT',
    payload: 'ATT={T2:30}, DPT={P1:30}',
  },
  {
    lsn: 50,
    prevLsn: null,
    txn: 'T1',
    page: 'P2',
    type: 'UPDATE',
    payload: 'Acct B: $500 → $650',
  },
  {
    lsn: 55,
    prevLsn: null,
    txn: 'T4',
    page: 'P2',
    type: 'UPDATE',
    payload: 'Acct B: $650 → $600',
  },
  {
    lsn: 60,
    prevLsn: 30,
    txn: 'T2',
    page: 'P1',
    type: 'UPDATE',
    payload: 'Acct A: $400 → $250',
  },
  {
    lsn: 70,
    prevLsn: 50,
    txn: 'T1',
    page: null,
    type: 'COMMIT',
    payload: 'T1 committed (P2 in RAM)',
  },
];

const CLR_80: WalEntry = {
  lsn: 80,
  prevLsn: 60,
  txn: 'T2',
  page: 'P1',
  type: 'CLR',
  payload: 'Undo(60): A $250 → $400',
  undoNextLsn: 30,
  isNew: true,
};

const CLR_90: WalEntry = {
  lsn: 90,
  prevLsn: 55,
  txn: 'T4',
  page: 'P2',
  type: 'CLR',
  payload: 'Undo(55): B $600 → $650',
  undoNextLsn: null,
  isNew: true,
};

const END_95: WalEntry = {
  lsn: 95,
  prevLsn: 90,
  txn: 'T4',
  page: null,
  type: 'END',
  payload: 'T4 rollback complete',
  isNew: true,
};

const CLR_100: WalEntry = {
  lsn: 100,
  prevLsn: 80,
  txn: 'T2',
  page: 'P1',
  type: 'CLR',
  payload: 'Undo(30): A $400 → $500',
  undoNextLsn: null,
  isNew: true,
};

const END_110: WalEntry = {
  lsn: 110,
  prevLsn: 100,
  txn: 'T2',
  page: null,
  type: 'END',
  payload: 'T2 rollback complete',
  isNew: true,
};

const NORMAL_STEPS: RecoveryStep[] = [
  {
    id: 'crash-state',
    pillLabel: '0. Crash State',
    phaseBadge: 'POWER LOST',
    phaseTone: 'danger',
    bannerTone: 'danger',
    headline: 'Crash mid-flight! RAM is wiped; uncommitted T2/T4 & committed T1 leave disk inconsistent.',
    explanation:
      'Disk holds WAL up to LSN 70 & Master Record → LSN 40. Uncommitted T2’s LSN 30 was stolen to disk P1 ($400, pageLSN=30) while LSN 60 sits only in WAL. Committed T1 (50) and uncommitted T4 (55) never flushed P2 ($500). Only T3’s P3 ($700) is clean.',
    walRecords: BASE_WAL,
    activeLsn: null,
    att: [],
    dpt: [],
    minRecLsn: null,
    pages: [
      {
        page: 'P1',
        account: 'Acct A',
        balance: 400,
        pageLsn: 30,
        badge: 'STOLEN LSN 30 (T2); 60 in WAL',
        tone: 'danger',
      },
      {
        page: 'P2',
        account: 'Acct B',
        balance: 500,
        pageLsn: 0,
        badge: 'MISSING T1 (50) & T4 (55)',
        tone: 'warn',
      },
      {
        page: 'P3',
        account: 'Acct C',
        balance: 700,
        pageLsn: 10,
        badge: 'CLEAN (Pre-ckpt T3)',
        tone: 'ok',
      },
    ],
  },
  {
    id: 'analysis',
    pillLabel: '1. Analysis',
    phaseBadge: 'PHASE 1: ANALYSIS',
    phaseTone: 'accent',
    bannerTone: 'neutral',
    headline: 'Scan forward from Checkpoint (LSN 40) to end of WAL (70) to rebuild ATT & DPT.',
    explanation:
      'Checkpoint seeds ATT={T2:30}, DPT={P1:30}. Scanning 50→70 adds T1 (50) and loser T4 (55), adds P2 (recLSN=50), advances T2.lastLSN to 60 (keeping P1.recLSN=30), and marks T1 COMMITTED. Result: Redo starts at min(recLSN)=30; ToUndo max-heap = [60 (T2), 55 (T4)].',
    walRecords: BASE_WAL,
    activeLsn: 40,
    scannedLsns: [40, 50, 55, 60, 70],
    att: [
      { txn: 'T1', status: 'COMMITTED (Winner)', lastLsn: 70, tone: 'ok' },
      { txn: 'T2', status: 'ACTIVE (Loser)', lastLsn: 60, tone: 'danger' },
      { txn: 'T4', status: 'ACTIVE (Loser)', lastLsn: 55, tone: 'danger' },
    ],
    dpt: [
      { page: 'P1', recLsn: 30, note: 'From ckpt (kept earliest LSN)' },
      { page: 'P2', recLsn: 50, note: 'Added at LSN 50 (kept 50 < 55)' },
    ],
    toUndoHeap: [
      { lsn: 60, txn: 'T2' },
      { lsn: 55, txn: 'T4' },
    ],
    minRecLsn: 30,
    pages: [
      {
        page: 'P1',
        account: 'Acct A',
        balance: 400,
        pageLsn: 30,
        badge: 'In DPT (recLSN=30)',
        tone: 'danger',
      },
      {
        page: 'P2',
        account: 'Acct B',
        balance: 500,
        pageLsn: 0,
        badge: 'In DPT (recLSN=50)',
        tone: 'warn',
      },
      {
        page: 'P3',
        account: 'Acct C',
        balance: 700,
        pageLsn: 10,
        badge: 'Not in DPT (Safe)',
        tone: 'ok',
      },
    ],
  },
  {
    id: 'redo',
    pillLabel: '2. Redo',
    phaseBadge: 'PHASE 2: REDO (REPEATING HISTORY)',
    phaseTone: 'warn',
    bannerTone: 'warn',
    headline: 'Repeat History from min(recLSN)=30: redo Winner T1 (50) AND Losers T4 (55) & T2 (60)!',
    explanation:
      'LSN 30 (P1): disk pageLSN (30) ≥ 30 → SKIPPED. LSN 50 (T1) & LSN 55 (uncommitted loser T4!) on P2 (pageLSN 0 < 50, 55) → BOTH REDONE (P2=$600). LSN 60 (uncommitted loser T2!) on P1 (30 < 60) → REDONE (P1=$250). Every page now matches exact pre-crash RAM!',
    walRecords: BASE_WAL,
    activeLsn: 60,
    skippedLsns: [30],
    redoneLsns: [50, 55, 60],
    att: [
      { txn: 'T1', status: 'DONE', lastLsn: 70, tone: 'ok' },
      { txn: 'T2', status: 'ABORTING (Undo)', lastLsn: 60, tone: 'danger' },
      { txn: 'T4', status: 'ABORTING (Undo)', lastLsn: 55, tone: 'danger' },
    ],
    dpt: [
      { page: 'P1', recLsn: 30, note: '30 skipped; 60 redone!' },
      { page: 'P2', recLsn: 50, note: '50 (T1) & 55 (T4) redone!' },
    ],
    toUndoHeap: [
      { lsn: 60, txn: 'T2' },
      { lsn: 55, txn: 'T4' },
    ],
    minRecLsn: 30,
    pages: [
      {
        page: 'P1',
        account: 'Acct A',
        balance: 250,
        pageLsn: 60,
        badge: 'REDONE LSN 60 (Loser T2!)',
        tone: 'danger',
        changed: true,
      },
      {
        page: 'P2',
        account: 'Acct B',
        balance: 600,
        pageLsn: 55,
        badge: 'REDONE 50 (T1) + 55 (Loser T4!)',
        tone: 'warn',
        changed: true,
      },
      {
        page: 'P3',
        account: 'Acct C',
        balance: 700,
        pageLsn: 10,
        badge: 'Untouched (< min recLSN)',
        tone: 'ok',
      },
    ],
  },
  {
    id: 'undo-1',
    pillLabel: '3a. Undo 60 (T2)',
    phaseBadge: 'PHASE 3: UNDO + CLR',
    phaseTone: 'purple',
    bannerTone: 'neutral',
    headline: 'ToUndo max-heap pops 60 (T2): reverse P1 to $400 and append CLR 80 (undoNextLSN=30).',
    explanation:
      'Among active losers {T2:60, T4:55}, 60 is highest. ARIES reverses LSN 60 ($250 → $400), sets P1.pageLSN=80, logs CLR 80 with undoNextLSN=30 (T2’s prevLSN), and pushes 30 into ToUndo → heap is now [55 (T4), 30 (T2)].',
    walRecords: [...BASE_WAL, CLR_80],
    activeLsn: 80,
    undoneLsns: [60],
    att: [
      { txn: 'T2', status: 'ABORTING (Undo)', lastLsn: 80, undoNext: 30, tone: 'warn' },
      { txn: 'T4', status: 'ABORTING (Undo)', lastLsn: 55, tone: 'danger' },
    ],
    dpt: [
      { page: 'P1', recLsn: 30, note: 'Dirty in RAM (CLR 80)' },
      { page: 'P2', recLsn: 50, note: 'Dirty in RAM (pageLSN=55)' },
    ],
    toUndoHeap: [
      { lsn: 55, txn: 'T4' },
      { lsn: 30, txn: 'T2' },
    ],
    minRecLsn: 30,
    pages: [
      {
        page: 'P1',
        account: 'Acct A',
        balance: 400,
        pageLsn: 80,
        badge: 'UNDONE LSN 60 (CLR 80)',
        tone: 'accent',
        changed: true,
      },
      {
        page: 'P2',
        account: 'Acct B',
        balance: 600,
        pageLsn: 55,
        badge: 'Dirty in RAM (Loser T4 pending)',
        tone: 'warn',
      },
      {
        page: 'P3',
        account: 'Acct C',
        balance: 700,
        pageLsn: 10,
        badge: 'Durable (T3)',
        tone: 'ok',
      },
    ],
  },
  {
    id: 'undo-2',
    pillLabel: '3b. Undo 55 (T4)',
    phaseBadge: 'PHASE 3: UNDO + CLR',
    phaseTone: 'purple',
    bannerTone: 'neutral',
    headline: 'ToUndo max-heap pops 55 (T4) before 30 (T2): reverse P2 to $650, log CLR 90 & END 95.',
    explanation:
      'Because 55 > 30, the max-heap interleaves T4’s rollback ahead of T2’s remaining record! Reverses LSN 55 ($600 → $650), sets P2.pageLSN=90, logs CLR 90 (undoNextLSN=null) + END 95. Only [30 (T2)] remains in ToUndo.',
    walRecords: [...BASE_WAL, { ...CLR_80, isNew: false }, CLR_90, END_95],
    activeLsn: 90,
    undoneLsns: [60, 55],
    att: [
      { txn: 'T2', status: 'ABORTING (Undo)', lastLsn: 80, undoNext: 30, tone: 'warn' },
      { txn: 'T4', status: 'DONE', lastLsn: 95, tone: 'muted' },
    ],
    dpt: [
      { page: 'P1', recLsn: 30, note: 'Dirty in RAM (CLR 80)' },
      { page: 'P2', recLsn: 50, note: 'Dirty in RAM (pageLSN=90)' },
    ],
    toUndoHeap: [{ lsn: 30, txn: 'T2' }],
    minRecLsn: 30,
    pages: [
      {
        page: 'P1',
        account: 'Acct A',
        balance: 400,
        pageLsn: 80,
        badge: 'Dirty in RAM (pageLSN=80)',
        tone: 'accent',
      },
      {
        page: 'P2',
        account: 'Acct B',
        balance: 650,
        pageLsn: 90,
        badge: 'UNDONE LSN 55 (CLR 90)',
        tone: 'ok',
        changed: true,
      },
      {
        page: 'P3',
        account: 'Acct C',
        balance: 700,
        pageLsn: 10,
        badge: 'Durable (T3)',
        tone: 'ok',
      },
    ],
  },
  {
    id: 'undo-3',
    pillLabel: '3c. Undo 30 (T2)',
    phaseBadge: 'PHASE 3: UNDO + CLR',
    phaseTone: 'purple',
    bannerTone: 'neutral',
    headline: 'Pop final ToUndo entry 30 (T2): reverse P1 to $500, append CLR 100 & END 110.',
    explanation:
      'ARIES reverses LSN 30 (Acct A: $400 → $500), sets P1.pageLSN=100, and logs CLR 100 (undoNextLSN=null) + END 110. ToUndo max-heap is now empty — all losers are completely rolled back in a single backward log pass.',
    walRecords: [
      ...BASE_WAL,
      { ...CLR_80, isNew: false },
      { ...CLR_90, isNew: false },
      { ...END_95, isNew: false },
      CLR_100,
      END_110,
    ],
    activeLsn: 100,
    undoneLsns: [60, 55, 30],
    att: [
      { txn: 'T2', status: 'DONE', lastLsn: 110, tone: 'muted' },
      { txn: 'T4', status: 'DONE', lastLsn: 95, tone: 'muted' },
    ],
    dpt: [
      { page: 'P1', recLsn: 30, note: 'Dirty in RAM (pageLSN=100)' },
      { page: 'P2', recLsn: 50, note: 'Dirty in RAM (pageLSN=90)' },
    ],
    toUndoHeap: [],
    minRecLsn: 30,
    pages: [
      {
        page: 'P1',
        account: 'Acct A',
        balance: 500,
        pageLsn: 100,
        badge: 'UNDONE LSN 30 (CLR 100)',
        tone: 'ok',
        changed: true,
      },
      {
        page: 'P2',
        account: 'Acct B',
        balance: 650,
        pageLsn: 90,
        badge: 'Dirty in RAM (pageLSN=90)',
        tone: 'ok',
      },
      {
        page: 'P3',
        account: 'Acct C',
        balance: 700,
        pageLsn: 10,
        badge: 'Durable (T3)',
        tone: 'ok',
      },
    ],
  },
  {
    id: 'recovered',
    pillLabel: '4. Recovered',
    phaseBadge: 'RECOVERY COMPLETE',
    phaseTone: 'ok',
    bannerTone: 'ok',
    headline: 'Clean, ACID-consistent database! Ready for new OLTP traffic.',
    explanation:
      'Atomicity holds: uncommitted T2 (P1=$500) and T4 (P2 rolled back to $650) are completely erased. Durability holds: committed T1’s P2 ($650) and T3’s P3 ($700) survived the crash intact.',
    walRecords: [
      ...BASE_WAL,
      { ...CLR_80, isNew: false },
      { ...CLR_90, isNew: false },
      { ...END_95, isNew: false },
      { ...CLR_100, isNew: false },
      { ...END_110, isNew: false },
    ],
    activeLsn: null,
    att: [],
    dpt: [],
    toUndoHeap: [],
    minRecLsn: null,
    pages: [
      {
        page: 'P1',
        account: 'Acct A',
        balance: 500,
        pageLsn: 100,
        badge: 'CLEAN (T2 Rolled Back)',
        tone: 'ok',
      },
      {
        page: 'P2',
        account: 'Acct B',
        balance: 650,
        pageLsn: 90,
        badge: 'CLEAN (T1 Durable, T4 Undone)',
        tone: 'ok',
      },
      {
        page: 'P3',
        account: 'Acct C',
        balance: 700,
        pageLsn: 10,
        badge: 'CLEAN (T3 Durable)',
        tone: 'ok',
      },
    ],
  },
];

const DOUBLE_CRASH_STEPS: RecoveryStep[] = [
  ...NORMAL_STEPS.slice(0, 4),
  {
    id: 'crash-during-undo',
    pillLabel: '4. ⚡ Crash #2!',
    phaseBadge: 'SECOND POWER FAILURE MID-UNDO!',
    phaseTone: 'danger',
    bannerTone: 'danger',
    headline: '⚡ Power fails AGAIN right after CLR 80 is flushed to WAL — before T4 (55) or T2 (30) are undone!',
    explanation:
      'RAM is wiped a second time! Suppose dirty pages P1 and P2 had NOT flushed to disk yet (disk still holds P1=$400 pageLSN=30, P2=$500 pageLSN=0), but CLR 80 IS durable in the WAL. Without CLRs, naive recovery could double-undo LSN 60 or lose rollback progress!',
    walRecords: [...BASE_WAL, { ...CLR_80, isNew: false }],
    activeLsn: 80,
    att: [],
    dpt: [],
    toUndoHeap: [],
    minRecLsn: null,
    pages: [
      {
        page: 'P1',
        account: 'Acct A',
        balance: 400,
        pageLsn: 30,
        badge: 'STALE (CLR 80 only in WAL)',
        tone: 'danger',
        changed: true,
      },
      {
        page: 'P2',
        account: 'Acct B',
        balance: 500,
        pageLsn: 0,
        badge: 'STALE (50/55 only in WAL)',
        tone: 'warn',
        changed: true,
      },
      {
        page: 'P3',
        account: 'Acct C',
        balance: 700,
        pageLsn: 10,
        badge: 'CLEAN (Pre-ckpt T3)',
        tone: 'ok',
      },
    ],
  },
  {
    id: 'reboot-2-redo',
    pillLabel: '5. Reboot #2 Redo',
    phaseBadge: 'REBOOT #2: ANALYSIS + REDO CLR',
    phaseTone: 'warn',
    bannerTone: 'warn',
    headline: 'Analysis #2 sets T2.lastLSN = 80 (undoNext=30); Redo #2 replays 50, 55, 60 AND CLR 80!',
    explanation:
      'Because CLRs are redo-only records, Repeating History replays LSN 50 (T1), LSN 55 (T4), LSN 60 (T2), and CLR 80 (P1 restored to $400, pageLSN=80). Previous Undo progress is NEVER lost, and ToUndo starts with [80 (T2 CLR), 55 (T4)].',
    walRecords: [...BASE_WAL, { ...CLR_80, isNew: false }],
    activeLsn: 80,
    skippedLsns: [30],
    redoneLsns: [50, 55, 60, 80],
    att: [
      { txn: 'T1', status: 'DONE', lastLsn: 70, tone: 'ok' },
      { txn: 'T2', status: 'ABORTING (Undo)', lastLsn: 80, undoNext: 30, tone: 'danger' },
      { txn: 'T4', status: 'ABORTING (Undo)', lastLsn: 55, tone: 'danger' },
    ],
    dpt: [
      { page: 'P1', recLsn: 30, note: '60 then CLR 80 redone (LSN=80)' },
      { page: 'P2', recLsn: 50, note: '50 & 55 redone (LSN=55)' },
    ],
    toUndoHeap: [
      { lsn: 80, txn: 'T2', isClr: true },
      { lsn: 55, txn: 'T4' },
    ],
    minRecLsn: 30,
    pages: [
      {
        page: 'P1',
        account: 'Acct A',
        balance: 400,
        pageLsn: 80,
        badge: 'CLR 80 REDONE!',
        tone: 'accent',
        changed: true,
      },
      {
        page: 'P2',
        account: 'Acct B',
        balance: 600,
        pageLsn: 55,
        badge: '50 + 55 REDONE!',
        tone: 'warn',
        changed: true,
      },
      {
        page: 'P3',
        account: 'Acct C',
        balance: 700,
        pageLsn: 10,
        badge: 'Untouched (Safe)',
        tone: 'ok',
      },
    ],
  },
  {
    id: 'reboot-2-undo',
    pillLabel: '6. Jump via undoNextLSN',
    phaseBadge: 'REBOOT #2: IDEMPOTENT UNDO',
    phaseTone: 'ok',
    bannerTone: 'ok',
    headline: 'Undo #2 pops CLR 80 → jumps straight to undoNextLSN=30 (SKIPS 60!), then undoes 55 & 30!',
    explanation:
      'ARIES NEVER undoes a CLR! Popping T2.lastLSN=80 (CLR), it pushes CLR 80.undoNextLSN=30 onto ToUndo (bypassing LSN 60!). Max-heap next pops 55 (T4 → CLR 90 + END 95) and 30 (T2 → CLR 100 + END 110), reaching the exact same clean state!',
    walRecords: [...BASE_WAL, { ...CLR_80, isNew: false }, CLR_90, END_95, CLR_100, END_110],
    activeLsn: 100,
    skippedLsns: [60],
    undoneLsns: [55, 30],
    att: [],
    dpt: [],
    toUndoHeap: [],
    minRecLsn: null,
    pages: [
      {
        page: 'P1',
        account: 'Acct A',
        balance: 500,
        pageLsn: 100,
        badge: 'IDEMPOTENT CLEAN ($500)',
        tone: 'ok',
        changed: true,
      },
      {
        page: 'P2',
        account: 'Acct B',
        balance: 650,
        pageLsn: 90,
        badge: 'CLEAN (T1 Durable, T4 Undone)',
        tone: 'ok',
        changed: true,
      },
      {
        page: 'P3',
        account: 'Acct C',
        balance: 700,
        pageLsn: 10,
        badge: 'CLEAN (T3 Durable)',
        tone: 'ok',
      },
    ],
  },
];

function toneColor(tone: 'danger' | 'warn' | 'ok' | 'accent' | 'purple' | 'muted') {
  switch (tone) {
    case 'danger':
      return { fg: 'var(--danger)', bg: 'var(--danger-soft)', bd: 'var(--danger-border)' };
    case 'warn':
      return { fg: 'var(--warn)', bg: 'var(--warn-soft)', bd: 'var(--warn-border)' };
    case 'ok':
      return { fg: 'var(--ok)', bg: 'var(--ok-soft)', bd: 'var(--ok-border)' };
    case 'purple':
      return { fg: 'var(--purple)', bg: 'var(--purple-soft)', bd: 'var(--purple-border)' };
    case 'muted':
      return { fg: 'var(--text-muted)', bg: 'var(--bg-subtle)', bd: 'var(--border)' };
    default:
      return { fg: 'var(--accent)', bg: 'var(--accent-soft)', bd: 'var(--accent-border)' };
  }
}

export function AriesRecoveryLab() {
  const { reducedMotion } = useSlidePlayback();
  const [doubleCrash, setDoubleCrash] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);
  const [highlightInjectedPills, setHighlightInjectedPills] = useState(false);

  const steps = doubleCrash ? DOUBLE_CRASH_STEPS : NORMAL_STEPS;
  const clampedIdx = Math.min(stepIdx, steps.length - 1);
  const step = steps[clampedIdx] ?? steps[0];

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!highlightInjectedPills) return;
    const timer = window.setTimeout(() => setHighlightInjectedPills(false), 2600);
    return () => window.clearTimeout(timer);
  }, [highlightInjectedPills]);

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      const changedPages = containerRef.current.querySelectorAll('[data-page-changed="true"]');
      if (changedPages.length > 0) {
        gsap.fromTo(
          changedPages,
          { scale: 0.96, y: 4 },
          { scale: 1, y: 0, duration: 0.28, ease: 'power2.out' }
        );
      }
      const newRows = containerRef.current.querySelectorAll('[data-wal-new="true"]');
      if (newRows.length > 0) {
        gsap.fromTo(
          newRows,
          { opacity: 0, x: -10 },
          { opacity: 1, x: 0, duration: 0.3, ease: 'power2.out', stagger: 0.06 }
        );
      }
      if (step.id === 'crash-during-undo') {
        const banner = containerRef.current.querySelector('[data-crash-banner="true"]');
        if (banner) {
          gsap.fromTo(
            banner,
            { x: -6 },
            { x: 0, duration: 0.35, ease: 'elastic.out(1.2, 0.35)' }
          );
        }
      }
    },
    { dependencies: [clampedIdx, doubleCrash, reducedMotion], scope: containerRef }
  );

  const handleToggleDoubleCrash = () => {
    const next = !doubleCrash;
    setDoubleCrash(next);
    if (next) {
      if (clampedIdx >= 4) {
        setStepIdx(4);
      } else {
        setHighlightInjectedPills(true);
      }
    } else {
      setHighlightInjectedPills(false);
      if (clampedIdx >= NORMAL_STEPS.length) {
        setStepIdx(NORMAL_STEPS.length - 1);
      }
    }
  };

  const phaseStyle = toneColor(step.phaseTone);

  return (
    <CustomLab
      title="ARIES 3-Phase Crash Recovery Simulator"
      badge="Interactive Lab"
      actions={
        <>
          <button
            type="button"
            className={`step-btn ${doubleCrash ? 'danger-active' : ''}`}
            onClick={handleToggleDoubleCrash}
            title="Inject a second power failure right after CLR 80 is logged during Phase 3 Undo"
          >
            <Zap size={13} />
            {doubleCrash ? 'Crash During Undo: ON' : 'Crash During Undo!'}
          </button>
          <button
            type="button"
            className="step-btn"
            disabled={clampedIdx === 0}
            onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
          >
            <ChevronLeft size={14} /> Prev
          </button>
          <span className="slide-counter">
            {clampedIdx + 1} / {steps.length}
          </span>
          <button
            type="button"
            className="step-btn primary"
            disabled={clampedIdx === steps.length - 1}
            onClick={() => setStepIdx((i) => Math.min(steps.length - 1, i + 1))}
          >
            Next <ChevronRight size={14} />
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => setStepIdx(0)}
            title="Reset to initial crash state"
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {/* Step pills */}
        <div className="step-pills">
          {steps.map((s, idx) => {
            const isInjectedHighlight = highlightInjectedPills && doubleCrash && idx >= 4;
            return (
              <button
                key={s.id}
                type="button"
                className={`step-pill ${idx === clampedIdx ? 'active' : ''}`}
                style={
                  isInjectedHighlight
                    ? {
                        borderColor: 'var(--danger)',
                        background: 'var(--danger-soft)',
                        color: 'var(--danger)',
                        fontWeight: 700,
                      }
                    : undefined
                }
                onClick={() => setStepIdx(idx)}
              >
                {s.pillLabel}
              </button>
            );
          })}
        </div>

        {/* Status Banner */}
        <div
          data-crash-banner={step.id === 'crash-during-undo' ? 'true' : undefined}
          className={`lab-banner ${
            step.bannerTone === 'danger'
              ? 'lab-banner--danger'
              : step.bannerTone === 'warn'
              ? 'lab-banner--warn'
              : step.bannerTone === 'ok'
              ? 'lab-banner--ok'
              : ''
          }`}
          style={{ padding: '0.45rem 0.75rem', alignItems: 'flex-start' }}
        >
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem', width: '100%' }}>
            {step.bannerTone === 'danger' ? (
              <Flame size={16} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
            ) : step.bannerTone === 'warn' ? (
              <AlertTriangle size={16} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
            ) : step.bannerTone === 'ok' ? (
              <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
            ) : (
              <Database size={16} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
            )}
            <div style={{ fontSize: '0.78rem', lineHeight: 1.38 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
                <span
                  className="mono"
                  style={{
                    fontSize: '0.66rem',
                    fontWeight: 700,
                    padding: '0.06rem 0.4rem',
                    borderRadius: '4px',
                    color: phaseStyle.fg,
                    background: phaseStyle.bg,
                    border: `1px solid ${phaseStyle.bd}`,
                  }}
                >
                  {step.phaseBadge}
                </span>
                <strong style={{ color: 'var(--text)' }}>{step.headline}</strong>
              </div>
              <div style={{ color: 'var(--text-secondary)', marginTop: '0.14rem' }}>
                {step.explanation}
              </div>
            </div>
          </div>
        </div>

        {/* Main 2-column grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.36fr) minmax(0, 1fr)',
            gap: '0.65rem',
            alignItems: 'start',
          }}
        >
          {/* Left: WAL Table */}
          <div className="panel-box" style={{ padding: '0.52rem 0.65rem' }}>
            <div
              className="panel-box-title"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '0.32rem',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                <ScrollText size={13} /> Write-Ahead Log (WAL) on Stable Disk
              </span>
              <span className="mono" style={{ fontSize: '0.68rem', color: 'var(--accent)' }}>
                masterRecord → LSN 40
              </span>
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table
                className="state-trace-table"
                style={{ fontSize: '0.71rem', borderRadius: '6px' }}
              >
                <thead>
                  <tr>
                    <th style={{ padding: '0.24rem 0.36rem' }}>LSN</th>
                    <th style={{ padding: '0.24rem 0.36rem' }}>prev</th>
                    <th style={{ padding: '0.24rem 0.36rem' }}>Txn</th>
                    <th style={{ padding: '0.24rem 0.36rem' }}>Pg</th>
                    <th style={{ padding: '0.24rem 0.36rem' }}>Type</th>
                    <th style={{ padding: '0.24rem 0.36rem' }}>Payload</th>
                    <th style={{ padding: '0.24rem 0.36rem' }}>undoNext</th>
                  </tr>
                </thead>
                <tbody>
                  {step.walRecords.map((rec) => {
                    const isActive = step.activeLsn === rec.lsn;
                    const isRedone = step.redoneLsns?.includes(rec.lsn);
                    const isSkipped = step.skippedLsns?.includes(rec.lsn);
                    const isUndone = step.undoneLsns?.includes(rec.lsn);
                    const isScanned = step.scannedLsns?.includes(rec.lsn);

                    let rowBg = 'transparent';
                    let badgeText: string | null = null;
                    let badgeTone: 'ok' | 'warn' | 'purple' | 'accent' | 'muted' = 'accent';

                    if (isRedone) {
                      rowBg = 'var(--ok-soft)';
                      badgeText = 'REDONE';
                      badgeTone = 'ok';
                    } else if (isUndone) {
                      rowBg = 'var(--purple-soft)';
                      badgeText = 'UNDONE';
                      badgeTone = 'purple';
                    } else if (isSkipped) {
                      rowBg = 'var(--bg-subtle)';
                      badgeText = 'SKIP';
                      badgeTone = 'muted';
                    } else if (isActive) {
                      rowBg = 'var(--accent-soft)';
                    } else if (isScanned) {
                      rowBg = 'var(--accent-soft)';
                    }

                    const typeColor =
                      rec.type === 'CLR'
                        ? 'var(--purple)'
                        : rec.type === 'COMMIT' || rec.type === 'END'
                        ? 'var(--ok)'
                        : rec.type === 'CHECKPOINT'
                        ? 'var(--accent)'
                        : 'var(--text)';

                    return (
                      <tr
                        key={rec.lsn}
                        data-wal-new={rec.isNew ? 'true' : undefined}
                        style={{
                          background: rowBg,
                          outline: isActive ? '1.5px solid var(--accent)' : undefined,
                        }}
                      >
                        <td
                          className="mono"
                          style={{
                            padding: '0.2rem 0.36rem',
                            fontWeight: 700,
                            color: isActive ? 'var(--accent)' : 'var(--text)',
                          }}
                        >
                          {rec.lsn}
                        </td>
                        <td
                          className="mono"
                          style={{ padding: '0.2rem 0.36rem', color: 'var(--text-muted)' }}
                        >
                          {rec.prevLsn ?? '—'}
                        </td>
                        <td
                          className="mono"
                          style={{
                            padding: '0.2rem 0.36rem',
                            fontWeight: 650,
                            color:
                              rec.txn === 'T2'
                                ? 'var(--danger)'
                                : rec.txn === 'T4'
                                ? 'var(--warn)'
                                : rec.txn === 'T1'
                                ? 'var(--accent)'
                                : rec.txn === 'T3'
                                ? 'var(--ok)'
                                : 'var(--text-muted)',
                          }}
                        >
                          {rec.txn}
                        </td>
                        <td
                          className="mono"
                          style={{ padding: '0.2rem 0.36rem', color: 'var(--text-secondary)' }}
                        >
                          {rec.page ?? '—'}
                        </td>
                        <td
                          className="mono"
                          style={{
                            padding: '0.2rem 0.36rem',
                            fontWeight: 700,
                            color: typeColor,
                          }}
                        >
                          {rec.type}
                        </td>
                        <td style={{ padding: '0.2rem 0.36rem', color: 'var(--text-secondary)' }}>
                          <span>{rec.payload}</span>
                          {badgeText && (
                            <span
                              className="mono"
                              style={{
                                marginLeft: '0.3rem',
                                fontSize: '0.61rem',
                                fontWeight: 700,
                                padding: '0.03rem 0.28rem',
                                borderRadius: '3px',
                                color: toneColor(badgeTone).fg,
                                background: toneColor(badgeTone).bg,
                                border: `1px solid ${toneColor(badgeTone).bd}`,
                              }}
                            >
                              {badgeText}
                            </span>
                          )}
                        </td>
                        <td
                          className="mono"
                          style={{
                            padding: '0.2rem 0.36rem',
                            fontWeight: rec.type === 'CLR' ? 700 : 400,
                            color: rec.type === 'CLR' ? 'var(--purple)' : 'var(--text-faint)',
                          }}
                        >
                          {rec.type === 'CLR' ? (rec.undoNextLsn ?? 'null') : '—'}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right: ATT + DPT + ToUndo Heap + Disk Pages */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {/* ATT & DPT side by side */}
            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.15fr) minmax(0, 0.95fr)', gap: '0.5rem' }}>
              <div className="panel-box" style={{ padding: '0.48rem 0.58rem' }}>
                <div className="panel-box-title" style={{ marginBottom: '0.28rem', fontSize: '0.68rem' }}>
                  Active Txn Table (ATT)
                </div>
                {step.att.length === 0 ? (
                  <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-faint)' }}>
                    ∅ (empty)
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.24rem' }}>
                    {step.att.map((row) => {
                      const c = toneColor(row.tone);
                      return (
                        <div
                          key={row.txn}
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            gap: '0.25rem',
                            padding: '0.2rem 0.36rem',
                            borderRadius: '5px',
                            background: c.bg,
                            border: `1px solid ${c.bd}`,
                            fontSize: '0.69rem',
                          }}
                        >
                          <div>
                            <strong className="mono" style={{ color: c.fg }}>
                              {row.txn}
                            </strong>{' '}
                            <span style={{ color: 'var(--text-secondary)', fontSize: '0.66rem' }}>
                              {row.status}
                            </span>
                          </div>
                          <div className="mono" style={{ fontWeight: 700, color: 'var(--text)', whiteSpace: 'nowrap' }}>
                            L:{row.lastLsn}
                            {row.undoNext !== undefined && (
                              <span style={{ color: 'var(--purple)', marginLeft: '0.25rem', fontSize: '0.63rem' }}>
                                (uN={row.undoNext ?? '∅'})
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="panel-box" style={{ padding: '0.48rem 0.58rem' }}>
                <div
                  className="panel-box-title"
                  style={{
                    marginBottom: '0.28rem',
                    fontSize: '0.68rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <span>Dirty Page Table</span>
                  {step.minRecLsn !== null && (
                    <span className="mono" style={{ color: 'var(--warn)', fontSize: '0.66rem' }}>
                      min={step.minRecLsn}
                    </span>
                  )}
                </div>
                {step.dpt.length === 0 ? (
                  <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-faint)' }}>
                    ∅ (empty)
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.24rem' }}>
                    {step.dpt.map((row) => (
                      <div
                        key={row.page}
                        style={{
                          padding: '0.2rem 0.36rem',
                          borderRadius: '5px',
                          background: 'var(--bg-subtle)',
                          border: '1px solid var(--border-strong)',
                          fontSize: '0.69rem',
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <strong className="mono" style={{ color: 'var(--text)' }}>
                            {row.page}
                          </strong>
                          <span className="mono" style={{ fontWeight: 700, color: 'var(--warn)' }}>
                            rec={row.recLsn}
                          </span>
                        </div>
                        <div style={{ fontSize: '0.63rem', color: 'var(--text-muted)' }}>
                          {row.note}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* ToUndo Max-Heap Strip */}
            <div
              className="panel-box"
              style={{
                padding: '0.36rem 0.58rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.45rem',
                flexWrap: 'wrap',
              }}
            >
              <span
                className="panel-box-title"
                style={{ margin: 0, fontSize: '0.67rem', color: 'var(--purple)' }}
              >
                ToUndo Max-Heap (Highest LSN First):
              </span>
              {!step.toUndoHeap || step.toUndoHeap.length === 0 ? (
                <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-faint)' }}>
                  ∅ (empty)
                </span>
              ) : (
                <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                  {step.toUndoHeap.map((item, i) => (
                    <span
                      key={`${item.txn}-${item.lsn}`}
                      className="mono"
                      style={{
                        fontSize: '0.68rem',
                        fontWeight: 700,
                        padding: '0.08rem 0.38rem',
                        borderRadius: '4px',
                        color: i === 0 ? 'var(--purple)' : 'var(--text-secondary)',
                        background: i === 0 ? 'var(--purple-soft)' : 'var(--bg-subtle)',
                        border: `1px solid ${i === 0 ? 'var(--purple)' : 'var(--border)'}`,
                      }}
                    >
                      {i === 0 ? 'NEXT → ' : ''}
                      LSN {item.lsn} ({item.txn}
                      {item.isClr ? ' CLR' : ''})
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Data Pages */}
            <div className="panel-box" style={{ padding: '0.5rem 0.6rem' }}>
              <div
                className="panel-box-title"
                style={{
                  marginBottom: '0.36rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                }}
              >
                <HardDrive size={13} /> Data Pages (On-Disk / Recovered Buffer State)
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.45rem' }}>
                {step.pages.map((pg) => {
                  const c = toneColor(pg.tone);
                  return (
                    <div
                      key={pg.page}
                      data-page-changed={pg.changed ? 'true' : undefined}
                      style={{
                        borderRadius: '7px',
                        border: `1.5px solid ${c.bd}`,
                        background: c.bg,
                        padding: '0.42rem 0.48rem',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.18rem',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                        }}
                      >
                        <span className="mono" style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--text)' }}>
                          {pg.page}
                        </span>
                        <span className="mono" style={{ fontSize: '0.66rem', color: 'var(--text-muted)' }}>
                          {pg.account}
                        </span>
                      </div>
                      <div
                        className="mono"
                        style={{ fontSize: '1.02rem', fontWeight: 750, color: c.fg }}
                      >
                        ${pg.balance}
                      </div>
                      <div className="mono" style={{ fontSize: '0.67rem', color: 'var(--text-secondary)' }}>
                        pageLSN = <strong>{pg.pageLsn}</strong>
                      </div>
                      <div
                        style={{
                          fontSize: '0.63rem',
                          fontWeight: 650,
                          color: c.fg,
                          lineHeight: 1.22,
                          marginTop: '0.06rem',
                        }}
                      >
                        {pg.badge}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
