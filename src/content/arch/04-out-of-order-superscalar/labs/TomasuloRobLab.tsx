import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Play,
  RotateCcw,
  ShieldAlert,
  Square,
  Zap,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type InstrStatus =
  | 'queued'
  | 'dispatched'
  | 'waiting'
  | 'executing'
  | 'done-ooo'
  | 'committed'
  | 'faulted'
  | 'squashed';

interface InstrRow {
  id: 'I0' | 'I1' | 'I2' | 'I3';
  asm: string;
  renamed: string;
  hazardTag: string;
  hazardTone: 'accent' | 'warn' | 'purple' | 'teal';
  status: InstrStatus;
  stageLabel: string;
}

interface RatEntry {
  arch: string;
  frontendPhys: string;
  retirePhys: string;
  retireValue: string;
  value: string;
  ready: boolean;
  changed?: boolean;
  speculative?: boolean;
}

interface RsSlot {
  slot: string;
  unit: string;
  busy: boolean;
  op: string;
  destTag: string;
  src1: string;
  src1Ready: boolean;
  src2: string;
  src2Ready: boolean;
  state: 'free' | 'waiting' | 'ready' | 'executing' | 'broadcast';
  detail: string;
}

interface RobEntry {
  robId: string;
  instrId: string;
  op: string;
  archDest: string;
  newPhys: string;
  oldPhys: string;
  state: 'Executing' | 'Waiting' | 'Done (OoO)' | 'Done' | 'Committed' | 'FAULT (#PF)' | 'Squashed';
  result: string;
  isHead?: boolean;
  isTail?: boolean;
}

interface CycleSnapshot {
  cycle: number;
  headline: string;
  cdbEvent: string;
  bannerTone: 'normal' | 'warn' | 'ok' | 'danger';
  instructions: InstrRow[];
  rat: RatEntry[];
  freeList: string[];
  rs: RsSlot[];
  rob: RobEntry[];
  insight: string;
}

function buildSnapshots(injectFault: boolean): CycleSnapshot[] {
  const baseRat = (): RatEntry[] => [
    { arch: 'R0', frontendPhys: 'P0', retirePhys: 'P0', retireValue: '0x1000', value: '0x1000', ready: true },
    { arch: 'R1', frontendPhys: 'P1', retirePhys: 'P1', retireValue: '10', value: '10', ready: true },
    { arch: 'R2', frontendPhys: 'P2', retirePhys: 'P2', retireValue: '20', value: '20', ready: true },
    { arch: 'R3', frontendPhys: 'P3', retirePhys: 'P3', retireValue: '5', value: '5', ready: true },
    { arch: 'R4', frontendPhys: 'P4', retirePhys: 'P4', retireValue: '6', value: '6', ready: true },
    { arch: 'R5', frontendPhys: 'P5', retirePhys: 'P5', retireValue: '7', value: '7', ready: true },
    { arch: 'R6', frontendPhys: 'P6', retirePhys: 'P6', retireValue: '30', value: '30', ready: true },
    { arch: 'R7', frontendPhys: 'P7', retirePhys: 'P7', retireValue: '2', value: '2', ready: true },
  ];

  const c0: CycleSnapshot = {
    cycle: 0,
    headline: 'Cycle 0: Initial Committed Architectural State (Pre-Dispatch)',
    cdbEvent: 'CDB idle — Front-end RAT and Retirement RAT (R-RAT) are identical.',
    bannerTone: 'normal',
    instructions: [
      {
        id: 'I0',
        asm: 'LD  R1, [R0]',
        renamed: '—',
        hazardTag: 'L2 miss (4c)',
        hazardTone: 'warn',
        status: 'queued',
        stageLabel: 'Fetch Queue',
      },
      {
        id: 'I1',
        asm: 'ADD R2, R1, R3',
        renamed: '—',
        hazardTag: 'True RAW (R1)',
        hazardTone: 'accent',
        status: 'queued',
        stageLabel: 'Fetch Queue',
      },
      {
        id: 'I2',
        asm: 'MUL R1, R4, R5',
        renamed: '—',
        hazardTag: 'WAW/WAR (R1!)',
        hazardTone: 'purple',
        status: 'queued',
        stageLabel: 'Fetch Queue',
      },
      {
        id: 'I3',
        asm: 'SUB R6, R1, R7',
        renamed: '—',
        hazardTag: 'RAW on I2 R1',
        hazardTone: 'teal',
        status: 'queued',
        stageLabel: 'Fetch Queue',
      },
    ],
    rat: baseRat(),
    freeList: ['P32', 'P33', 'P34', 'P35', 'P36'],
    rs: [
      { slot: 'RS-LD0', unit: 'Load (4c)', busy: false, op: '—', destTag: '—', src1: '—', src1Ready: true, src2: '—', src2Ready: true, state: 'free', detail: 'Empty' },
      { slot: 'RS-ALU0', unit: 'ALU0 (1c)', busy: false, op: '—', destTag: '—', src1: '—', src1Ready: true, src2: '—', src2Ready: true, state: 'free', detail: 'Empty' },
      { slot: 'RS-MUL0', unit: 'MUL (2c)', busy: false, op: '—', destTag: '—', src1: '—', src1Ready: true, src2: '—', src2Ready: true, state: 'free', detail: 'Empty' },
      { slot: 'RS-ALU1', unit: 'ALU1 (1c)', busy: false, op: '—', destTag: '—', src1: '—', src1Ready: true, src2: '—', src2Ready: true, state: 'free', detail: 'Empty' },
    ],
    rob: [],
    insight:
      'Baseline state before dispatch: notice the false name dependencies on R1 (I2 overwrites R1 while I0 is slow and I1 reads I0’s R1). Step to Cycle 1 to watch the RAT split R1 into P32 and P34.',
  };

  const c1: CycleSnapshot = {
    cycle: 1,
    headline: 'Cycle 1: 2-Wide Dispatch & Rename (I0 + I1) → R1 Mapped to P32',
    cdbEvent: 'Renamed I0 (R1 → P32, old P1) and I1 (R2 → P33, old P2). Intra-group bypass feeds P32 to I1.',
    bannerTone: 'normal',
    instructions: [
      {
        id: 'I0',
        asm: 'LD  R1, [R0]',
        renamed: 'LD  P32, [P0]',
        hazardTag: 'Alloc P32',
        hazardTone: 'warn',
        status: 'dispatched',
        stageLabel: 'Dispatched → RS-LD0',
      },
      {
        id: 'I1',
        asm: 'ADD R2, R1, R3',
        renamed: 'ADD P33, P32, P3',
        hazardTag: 'RAW waits P32',
        hazardTone: 'accent',
        status: 'waiting',
        stageLabel: 'Waiting on P32',
      },
      {
        id: 'I2',
        asm: 'MUL R1, R4, R5',
        renamed: '—',
        hazardTag: 'WAW/WAR (R1!)',
        hazardTone: 'purple',
        status: 'queued',
        stageLabel: 'Fetch Queue',
      },
      {
        id: 'I3',
        asm: 'SUB R6, R1, R7',
        renamed: '—',
        hazardTag: 'RAW on I2 R1',
        hazardTone: 'teal',
        status: 'queued',
        stageLabel: 'Fetch Queue',
      },
    ],
    rat: baseRat().map((r) => {
      if (r.arch === 'R1') return { ...r, frontendPhys: 'P32', value: 'pending', ready: false, changed: true, speculative: true };
      if (r.arch === 'R2') return { ...r, frontendPhys: 'P33', value: 'pending', ready: false, changed: true, speculative: true };
      return r;
    }),
    freeList: ['P34', 'P35', 'P36'],
    rs: [
      { slot: 'RS-LD0', unit: 'Load (4c)', busy: true, op: 'LD', destTag: 'P32', src1: 'P0=0x1000', src1Ready: true, src2: '—', src2Ready: true, state: 'ready', detail: 'Ready to issue' },
      { slot: 'RS-ALU0', unit: 'ALU0 (1c)', busy: true, op: 'ADD', destTag: 'P33', src1: 'Wait P32', src1Ready: false, src2: 'P3=5', src2Ready: true, state: 'waiting', detail: 'Blocked (RAW on P32)' },
      { slot: 'RS-MUL0', unit: 'MUL (2c)', busy: false, op: '—', destTag: '—', src1: '—', src1Ready: true, src2: '—', src2Ready: true, state: 'free', detail: 'Empty' },
      { slot: 'RS-ALU1', unit: 'ALU1 (1c)', busy: false, op: '—', destTag: '—', src1: '—', src1Ready: true, src2: '—', src2Ready: true, state: 'free', detail: 'Empty' },
    ],
    rob: [
      { robId: 'ROB#1', instrId: 'I0', op: 'LD', archDest: 'R1', newPhys: 'P32', oldPhys: 'P1', state: 'Waiting', result: '—', isHead: true },
      { robId: 'ROB#2', instrId: 'I1', op: 'ADD', archDest: 'R2', newPhys: 'P33', oldPhys: 'P2', state: 'Waiting', result: '—', isTail: true },
    ],
    insight:
      'I0 and I1 dispatch together in 1 cycle. Because I1 reads R1 written by older sibling I0 in the same rename group, intra-group dependence logic forwards tag P32 directly into RS-ALU0.',
  };

  const c2: CycleSnapshot = {
    cycle: 2,
    headline: 'Cycle 2: WAW & WAR Eliminated! R1 Re-Mapped P32 → P34 while I0 Misses in L1',
    cdbEvent: 'I0 issues to Load Unit (Exec 1/4 — L2 miss). I2 renames R1 → P34 (old P32); I3 captures P34!',
    bannerTone: 'warn',
    instructions: [
      {
        id: 'I0',
        asm: 'LD  R1, [R0]',
        renamed: 'LD  P32, [P0]',
        hazardTag: 'L2 miss 1/4',
        hazardTone: 'warn',
        status: 'executing',
        stageLabel: 'Exec Load (1/4)',
      },
      {
        id: 'I1',
        asm: 'ADD R2, R1, R3',
        renamed: 'ADD P33, P32, P3',
        hazardTag: 'Stalled (P32)',
        hazardTone: 'accent',
        status: 'waiting',
        stageLabel: 'Waiting in RS-ALU0',
      },
      {
        id: 'I2',
        asm: 'MUL R1, R4, R5',
        renamed: 'MUL P34, P4, P5',
        hazardTag: 'R1 → P34 (No WAW/WAR!)',
        hazardTone: 'purple',
        status: 'dispatched',
        stageLabel: 'Ready in RS-MUL0!',
      },
      {
        id: 'I3',
        asm: 'SUB R6, R1, R7',
        renamed: 'SUB P35, P34, P7',
        hazardTag: 'Reads P34 (NOT P32)',
        hazardTone: 'teal',
        status: 'waiting',
        stageLabel: 'Waiting on P34',
      },
    ],
    rat: baseRat().map((r) => {
      if (r.arch === 'R1') return { ...r, frontendPhys: 'P34', value: 'pending', ready: false, changed: true, speculative: true };
      if (r.arch === 'R2') return { ...r, frontendPhys: 'P33', value: 'pending', ready: false, speculative: true };
      if (r.arch === 'R6') return { ...r, frontendPhys: 'P35', value: 'pending', ready: false, changed: true, speculative: true };
      return r;
    }),
    freeList: ['P36'],
    rs: [
      { slot: 'RS-LD0', unit: 'Load (4c)', busy: true, op: 'LD', destTag: 'P32', src1: 'P0=0x1000', src1Ready: true, src2: '—', src2Ready: true, state: 'executing', detail: 'L2 miss (cycle 1/4)' },
      { slot: 'RS-ALU0', unit: 'ALU0 (1c)', busy: true, op: 'ADD', destTag: 'P33', src1: 'Wait P32', src1Ready: false, src2: 'P3=5', src2Ready: true, state: 'waiting', detail: 'Still bound to P32!' },
      { slot: 'RS-MUL0', unit: 'MUL (2c)', busy: true, op: 'MUL', destTag: 'P34', src1: 'P4=6', src1Ready: true, src2: 'P5=7', src2Ready: true, state: 'ready', detail: 'Operands ready → OoO!' },
      { slot: 'RS-ALU1', unit: 'ALU1 (1c)', busy: true, op: 'SUB', destTag: 'P35', src1: 'Wait P34', src1Ready: false, src2: 'P7=2', src2Ready: true, state: 'waiting', detail: 'Waiting for P34' },
    ],
    rob: [
      { robId: 'ROB#1', instrId: 'I0', op: 'LD', archDest: 'R1', newPhys: 'P32', oldPhys: 'P1', state: 'Executing', result: '1/4', isHead: true },
      { robId: 'ROB#2', instrId: 'I1', op: 'ADD', archDest: 'R2', newPhys: 'P33', oldPhys: 'P2', state: 'Waiting', result: '—' },
      { robId: 'ROB#3', instrId: 'I2', op: 'MUL', archDest: 'R1', newPhys: 'P34', oldPhys: 'P32', state: 'Waiting', result: '—' },
      { robId: 'ROB#4', instrId: 'I3', op: 'SUB', archDest: 'R6', newPhys: 'P35', oldPhys: 'P6', state: 'Waiting', result: '—', isTail: true },
    ],
    insight:
      'Key moment: Front-end RAT now points R1 → P34, while RS-ALU0 (I1) STILL holds tag P32! Two physical versions of architectural R1 coexist simultaneously in the PRF with zero conflict.',
  };

  const c3: CycleSnapshot = {
    cycle: 3,
    headline: 'Cycle 3: Out-of-Order Issue! MUL Leapfrogs Stalled LD and ADD (Exec 1/2)',
    cdbEvent: 'RS-MUL0 issues I2 (MUL P34 = 6 × 7, Exec 1/2) OUT OF ORDER while I0 is in Load Exec 2/4.',
    bannerTone: 'normal',
    instructions: [
      {
        id: 'I0',
        asm: 'LD  R1, [R0]',
        renamed: 'LD  P32, [P0]',
        hazardTag: 'L2 miss 2/4',
        hazardTone: 'warn',
        status: 'executing',
        stageLabel: 'Exec Load (2/4)',
      },
      {
        id: 'I1',
        asm: 'ADD R2, R1, R3',
        renamed: 'ADD P33, P32, P3',
        hazardTag: 'Stalled (P32)',
        hazardTone: 'accent',
        status: 'waiting',
        stageLabel: 'Sleeping in RS-ALU0',
      },
      {
        id: 'I2',
        asm: 'MUL R1, R4, R5',
        renamed: 'MUL P34, P4, P5',
        hazardTag: 'OoO Exec 1/2',
        hazardTone: 'purple',
        status: 'executing',
        stageLabel: 'Exec MUL OoO (1/2)',
      },
      {
        id: 'I3',
        asm: 'SUB R6, R1, R7',
        renamed: 'SUB P35, P34, P7',
        hazardTag: 'Waiting on P34',
        hazardTone: 'teal',
        status: 'waiting',
        stageLabel: 'Waiting in RS-ALU1',
      },
    ],
    rat: baseRat().map((r) => {
      if (r.arch === 'R1') return { ...r, frontendPhys: 'P34', value: 'pending', ready: false, speculative: true };
      if (r.arch === 'R2') return { ...r, frontendPhys: 'P33', value: 'pending', ready: false, speculative: true };
      if (r.arch === 'R6') return { ...r, frontendPhys: 'P35', value: 'pending', ready: false, speculative: true };
      return r;
    }),
    freeList: ['P36'],
    rs: [
      { slot: 'RS-LD0', unit: 'Load (4c)', busy: true, op: 'LD', destTag: 'P32', src1: 'P0=0x1000', src1Ready: true, src2: '—', src2Ready: true, state: 'executing', detail: 'L2 miss (cycle 2/4)' },
      { slot: 'RS-ALU0', unit: 'ALU0 (1c)', busy: true, op: 'ADD', destTag: 'P33', src1: 'Wait P32', src1Ready: false, src2: 'P3=5', src2Ready: true, state: 'waiting', detail: 'Blocked on P32' },
      { slot: 'RS-MUL0', unit: 'MUL (2c)', busy: true, op: 'MUL', destTag: 'P34', src1: 'P4=6', src1Ready: true, src2: 'P5=7', src2Ready: true, state: 'executing', detail: 'OoO Multiply (1/2)' },
      { slot: 'RS-ALU1', unit: 'ALU1 (1c)', busy: true, op: 'SUB', destTag: 'P35', src1: 'Wait P34', src1Ready: false, src2: 'P7=2', src2Ready: true, state: 'waiting', detail: 'Snooping CDB for P34' },
    ],
    rob: [
      { robId: 'ROB#1', instrId: 'I0', op: 'LD', archDest: 'R1', newPhys: 'P32', oldPhys: 'P1', state: 'Executing', result: '2/4', isHead: true },
      { robId: 'ROB#2', instrId: 'I1', op: 'ADD', archDest: 'R2', newPhys: 'P33', oldPhys: 'P2', state: 'Waiting', result: '—' },
      { robId: 'ROB#3', instrId: 'I2', op: 'MUL', archDest: 'R1', newPhys: 'P34', oldPhys: 'P32', state: 'Executing', result: '1/2' },
      { robId: 'ROB#4', instrId: 'I3', op: 'SUB', archDest: 'R6', newPhys: 'P35', oldPhys: 'P6', state: 'Waiting', result: '—', isTail: true },
    ],
    insight:
      'An in-order pipeline would be completely frozen behind I0/I1. Tomasulo’s Reservation Stations let I2 issue as soon as its true operands (P4, P5) are ready.',
  };

  const c4: CycleSnapshot = {
    cycle: 4,
    headline: 'Cycle 4: Parallel Multi-Cycle Overlap — Load (3/4) & MUL (2/2) Execute Together',
    cdbEvent: 'I0 continues Load Exec (3/4) while I2 completes its second multiply stage (2/2 — ready to broadcast next cycle).',
    bannerTone: 'normal',
    instructions: [
      {
        id: 'I0',
        asm: 'LD  R1, [R0]',
        renamed: 'LD  P32, [P0]',
        hazardTag: 'L2 miss 3/4',
        hazardTone: 'warn',
        status: 'executing',
        stageLabel: 'Exec Load (3/4)',
      },
      {
        id: 'I1',
        asm: 'ADD R2, R1, R3',
        renamed: 'ADD P33, P32, P3',
        hazardTag: 'Stalled (P32)',
        hazardTone: 'accent',
        status: 'waiting',
        stageLabel: 'Sleeping in RS-ALU0',
      },
      {
        id: 'I2',
        asm: 'MUL R1, R4, R5',
        renamed: 'MUL P34, P4, P5',
        hazardTag: 'OoO Exec 2/2',
        hazardTone: 'purple',
        status: 'executing',
        stageLabel: 'Exec MUL OoO (2/2)',
      },
      {
        id: 'I3',
        asm: 'SUB R6, R1, R7',
        renamed: 'SUB P35, P34, P7',
        hazardTag: 'Waiting on P34',
        hazardTone: 'teal',
        status: 'waiting',
        stageLabel: 'Waiting in RS-ALU1',
      },
    ],
    rat: baseRat().map((r) => {
      if (r.arch === 'R1') return { ...r, frontendPhys: 'P34', value: 'pending', ready: false, speculative: true };
      if (r.arch === 'R2') return { ...r, frontendPhys: 'P33', value: 'pending', ready: false, speculative: true };
      if (r.arch === 'R6') return { ...r, frontendPhys: 'P35', value: 'pending', ready: false, speculative: true };
      return r;
    }),
    freeList: ['P36'],
    rs: [
      { slot: 'RS-LD0', unit: 'Load (4c)', busy: true, op: 'LD', destTag: 'P32', src1: 'P0=0x1000', src1Ready: true, src2: '—', src2Ready: true, state: 'executing', detail: 'L2 miss (cycle 3/4)' },
      { slot: 'RS-ALU0', unit: 'ALU0 (1c)', busy: true, op: 'ADD', destTag: 'P33', src1: 'Wait P32', src1Ready: false, src2: 'P3=5', src2Ready: true, state: 'waiting', detail: 'Blocked on P32' },
      { slot: 'RS-MUL0', unit: 'MUL (2c)', busy: true, op: 'MUL', destTag: 'P34', src1: 'P4=6', src1Ready: true, src2: 'P5=7', src2Ready: true, state: 'executing', detail: 'OoO Multiply (2/2)' },
      { slot: 'RS-ALU1', unit: 'ALU1 (1c)', busy: true, op: 'SUB', destTag: 'P35', src1: 'Wait P34', src1Ready: false, src2: 'P7=2', src2Ready: true, state: 'waiting', detail: 'Snooping CDB for P34' },
    ],
    rob: [
      { robId: 'ROB#1', instrId: 'I0', op: 'LD', archDest: 'R1', newPhys: 'P32', oldPhys: 'P1', state: 'Executing', result: '3/4', isHead: true },
      { robId: 'ROB#2', instrId: 'I1', op: 'ADD', archDest: 'R2', newPhys: 'P33', oldPhys: 'P2', state: 'Waiting', result: '—' },
      { robId: 'ROB#3', instrId: 'I2', op: 'MUL', archDest: 'R1', newPhys: 'P34', oldPhys: 'P32', state: 'Executing', result: '2/2' },
      { robId: 'ROB#4', instrId: 'I3', op: 'SUB', archDest: 'R6', newPhys: 'P35', oldPhys: 'P6', state: 'Waiting', result: '—', isTail: true },
    ],
    insight:
      'Both multi-cycle units overlap cleanly: I2 finishes its 2nd multiply cycle (2/2) strictly in parallel with I0’s 3rd cache-miss cycle (3/4). Next cycle, I2 broadcasts P34 on the CDB.',
  };

  const c5: CycleSnapshot = {
    cycle: 5,
    headline: 'Cycle 5: CDB Broadcast P34 = 42! I2 Finishes OoO & Wakes I3 while Load Reaches 4/4',
    cdbEvent: 'CDB Broadcast → Tag P34 = 42! PRF[P34] updated; RS-ALU1 (I3) wakes via parallel tag compare (CAM); ROB#3 Done (OoO).',
    bannerTone: 'ok',
    instructions: [
      {
        id: 'I0',
        asm: 'LD  R1, [R0]',
        renamed: 'LD  P32, [P0]',
        hazardTag: injectFault ? 'MMU detects #PF!' : 'L2 miss 4/4',
        hazardTone: 'warn',
        status: 'executing',
        stageLabel: injectFault ? 'Load Faults (4/4)' : 'Exec Load (4/4)',
      },
      {
        id: 'I1',
        asm: 'ADD R2, R1, R3',
        renamed: 'ADD P33, P32, P3',
        hazardTag: 'Stalled (P32)',
        hazardTone: 'accent',
        status: 'waiting',
        stageLabel: 'Sleeping in RS-ALU0',
      },
      {
        id: 'I2',
        asm: 'MUL R1, R4, R5',
        renamed: 'MUL P34, P4, P5',
        hazardTag: 'CDB: P34=42!',
        hazardTone: 'purple',
        status: 'done-ooo',
        stageLabel: 'Done OoO (Wait ROB)',
      },
      {
        id: 'I3',
        asm: 'SUB R6, R1, R7',
        renamed: 'SUB P35, P34, P7',
        hazardTag: 'Woke up (P34=42)',
        hazardTone: 'teal',
        status: 'dispatched',
        stageLabel: 'Ready in RS-ALU1!',
      },
    ],
    rat: baseRat().map((r) => {
      if (r.arch === 'R1') return { ...r, frontendPhys: 'P34', value: '42', ready: true, changed: true, speculative: true };
      if (r.arch === 'R2') return { ...r, frontendPhys: 'P33', value: 'pending', ready: false, speculative: true };
      if (r.arch === 'R6') return { ...r, frontendPhys: 'P35', value: 'pending', ready: false, speculative: true };
      return r;
    }),
    freeList: ['P36'],
    rs: [
      { slot: 'RS-LD0', unit: 'Load (4c)', busy: true, op: 'LD', destTag: 'P32', src1: 'P0=0x1000', src1Ready: true, src2: '—', src2Ready: true, state: 'executing', detail: injectFault ? 'MMU Page Fault #PF (4/4)' : 'L2 data arriving (4/4)' },
      { slot: 'RS-ALU0', unit: 'ALU0 (1c)', busy: true, op: 'ADD', destTag: 'P33', src1: 'Wait P32', src1Ready: false, src2: 'P3=5', src2Ready: true, state: 'waiting', detail: 'Ignored P34 (wants P32)' },
      { slot: 'RS-MUL0', unit: 'MUL (2c)', busy: false, op: 'MUL', destTag: 'P34', src1: '6', src1Ready: true, src2: '7', src2Ready: true, state: 'broadcast', detail: 'Broadcast P34=42 → Freed' },
      { slot: 'RS-ALU1', unit: 'ALU1 (1c)', busy: true, op: 'SUB', destTag: 'P35', src1: 'P34=42', src1Ready: true, src2: 'P7=2', src2Ready: true, state: 'ready', detail: 'Tag match P34 → Ready!' },
    ],
    rob: [
      { robId: 'ROB#1', instrId: 'I0', op: 'LD', archDest: 'R1', newPhys: 'P32', oldPhys: 'P1', state: 'Executing', result: injectFault ? '#PF!' : '4/4', isHead: true },
      { robId: 'ROB#2', instrId: 'I1', op: 'ADD', archDest: 'R2', newPhys: 'P33', oldPhys: 'P2', state: 'Waiting', result: '—' },
      { robId: 'ROB#3', instrId: 'I2', op: 'MUL', archDest: 'R1', newPhys: 'P34', oldPhys: 'P32', state: 'Done (OoO)', result: '42' },
      { robId: 'ROB#4', instrId: 'I3', op: 'SUB', archDest: 'R6', newPhys: 'P35', oldPhys: 'P6', state: 'Waiting', result: '—', isTail: true },
    ],
    insight:
      'RS-ALU0 (I1) snoops the CDB, sees tag P34 ≠ P32, and ignores it — zero WAR corruption! Meanwhile ROB#3 is Done (OoO), yet R-RAT still points R1 → P1 (=10) because ROB#1 has not committed.',
  };

  if (injectFault) {
    const c6Fault: CycleSnapshot = {
      cycle: 6,
      headline: 'Cycle 6: I0 Flags Page Fault (#PF) in ROB#1 while I3 (SUB) Finishes OoO (P35 = 40)',
      cdbEvent: 'MMU (Memory Management Unit) flags #PF in ROB#1 (trap deferred); meanwhile I3 finishes 42 − 2 = 40 speculatively!',
      bannerTone: 'danger',
      instructions: [
        {
          id: 'I0',
          asm: 'LD  R1, [R0]',
          renamed: 'LD  P32, [P0]',
          hazardTag: 'Page Fault (#PF)',
          hazardTone: 'warn',
          status: 'faulted',
          stageLabel: 'Fault Flagged in ROB#1',
        },
        {
          id: 'I1',
          asm: 'ADD R2, R1, R3',
          renamed: 'ADD P33, P32, P3',
          hazardTag: 'Never ran',
          hazardTone: 'accent',
          status: 'waiting',
          stageLabel: 'Pending Squash',
        },
        {
          id: 'I2',
          asm: 'MUL R1, R4, R5',
          renamed: 'MUL P34, P4, P5',
          hazardTag: 'Speculative (P34=42)',
          hazardTone: 'purple',
          status: 'done-ooo',
          stageLabel: 'Uncommitted in ROB#3',
        },
        {
          id: 'I3',
          asm: 'SUB R6, R1, R7',
          renamed: 'SUB P35, P34, P7',
          hazardTag: 'Speculative (P35=40)',
          hazardTone: 'teal',
          status: 'done-ooo',
          stageLabel: 'Done OoO (Uncommitted)',
        },
      ],
      rat: baseRat().map((r) => {
        if (r.arch === 'R1') return { ...r, frontendPhys: 'P34', value: '42', ready: true, speculative: true };
        if (r.arch === 'R2') return { ...r, frontendPhys: 'P33', value: 'pending', ready: false, speculative: true };
        if (r.arch === 'R6') return { ...r, frontendPhys: 'P35', value: '40', ready: true, changed: true, speculative: true };
        return r;
      }),
      freeList: ['P36'],
      rs: [
        { slot: 'RS-LD0', unit: 'Load (4c)', busy: false, op: 'LD', destTag: 'P32', src1: '0x1000', src1Ready: true, src2: '—', src2Ready: true, state: 'free', detail: 'Flagged #PF in ROB#1' },
        { slot: 'RS-ALU0', unit: 'ALU0 (1c)', busy: true, op: 'ADD', destTag: 'P33', src1: 'Wait P32', src1Ready: false, src2: 'P3=5', src2Ready: true, state: 'waiting', detail: 'Will be squashed' },
        { slot: 'RS-MUL0', unit: 'MUL (2c)', busy: false, op: '—', destTag: '—', src1: '—', src1Ready: true, src2: '—', src2Ready: true, state: 'free', detail: 'Empty' },
        { slot: 'RS-ALU1', unit: 'ALU1 (1c)', busy: false, op: 'SUB', destTag: 'P35', src1: '42', src1Ready: true, src2: '2', src2Ready: true, state: 'broadcast', detail: 'Broadcast P35=40 → Freed' },
      ],
      rob: [
        { robId: 'ROB#1', instrId: 'I0', op: 'LD', archDest: 'R1', newPhys: 'P32', oldPhys: 'P1', state: 'FAULT (#PF)', result: 'Exc @ 0x1000', isHead: true },
        { robId: 'ROB#2', instrId: 'I1', op: 'ADD', archDest: 'R2', newPhys: 'P33', oldPhys: 'P2', state: 'Waiting', result: '—' },
        { robId: 'ROB#3', instrId: 'I2', op: 'MUL', archDest: 'R1', newPhys: 'P34', oldPhys: 'P32', state: 'Done (OoO)', result: '42' },
        { robId: 'ROB#4', instrId: 'I3', op: 'SUB', archDest: 'R6', newPhys: 'P35', oldPhys: 'P6', state: 'Done (OoO)', result: '40', isTail: true },
      ],
      insight:
        'Look at the ROB: both younger instructions (I2=42, I3=40) already finished out of order into speculative PRF slots, yet R-RAT is untouched! The CPU never traps out of order — it waits until ROB#1 commits.',
    };

    const c7Fault: CycleSnapshot = {
      cycle: 7,
      headline: 'Cycle 7: 1-Cycle Precise Exception Flush! R-RAT Restores Front-End RAT',
      cdbEvent: 'ROB#1 commits Page Fault (#PF) → Flush ROB#2–4, copy R-RAT → Front-End RAT in 1 cycle, reclaim P32–P35, trap to OS!',
      bannerTone: 'danger',
      instructions: [
        {
          id: 'I0',
          asm: 'LD  R1, [R0]',
          renamed: 'LD  P32, [P0]',
          hazardTag: 'Precise #PF Trap',
          hazardTone: 'warn',
          status: 'faulted',
          stageLabel: 'Trapped at ROB Head',
        },
        {
          id: 'I1',
          asm: 'ADD R2, R1, R3',
          renamed: 'ADD P33, P32, P3',
          hazardTag: 'Squashed',
          hazardTone: 'accent',
          status: 'squashed',
          stageLabel: 'Flushed (Reclaim P33)',
        },
        {
          id: 'I2',
          asm: 'MUL R1, R4, R5',
          renamed: 'MUL P34, P4, P5',
          hazardTag: 'Squashed (P34=42 tossed)',
          hazardTone: 'purple',
          status: 'squashed',
          stageLabel: 'Flushed (Reclaim P34)',
        },
        {
          id: 'I3',
          asm: 'SUB R6, R1, R7',
          renamed: 'SUB P35, P34, P7',
          hazardTag: 'Squashed (P35=40 tossed)',
          hazardTone: 'teal',
          status: 'squashed',
          stageLabel: 'Flushed (Reclaim P35)',
        },
      ],
      rat: baseRat().map((r) =>
        r.arch === 'R1' || r.arch === 'R2' || r.arch === 'R6' ? { ...r, changed: true } : r
      ),
      freeList: ['P32', 'P33', 'P34', 'P35', 'P36'],
      rs: [
        { slot: 'RS-LD0', unit: 'Load (4c)', busy: false, op: '—', destTag: '—', src1: '—', src1Ready: true, src2: '—', src2Ready: true, state: 'free', detail: 'Flushed' },
        { slot: 'RS-ALU0', unit: 'ALU0 (1c)', busy: false, op: '—', destTag: '—', src1: '—', src1Ready: true, src2: '—', src2Ready: true, state: 'free', detail: 'Flushed' },
        { slot: 'RS-MUL0', unit: 'MUL (2c)', busy: false, op: '—', destTag: '—', src1: '—', src1Ready: true, src2: '—', src2Ready: true, state: 'free', detail: 'Flushed' },
        { slot: 'RS-ALU1', unit: 'ALU1 (1c)', busy: false, op: '—', destTag: '—', src1: '—', src1Ready: true, src2: '—', src2Ready: true, state: 'free', detail: 'Flushed' },
      ],
      rob: [
        { robId: 'ROB#1', instrId: 'I0', op: 'LD', archDest: 'R1', newPhys: 'P32', oldPhys: 'P1', state: 'FAULT (#PF)', result: 'Trap to OS', isHead: true },
        { robId: 'ROB#2', instrId: 'I1', op: 'ADD', archDest: 'R2', newPhys: 'P33', oldPhys: 'P2', state: 'Squashed', result: 'discarded' },
        { robId: 'ROB#3', instrId: 'I2', op: 'MUL', archDest: 'R1', newPhys: 'P34', oldPhys: 'P32', state: 'Squashed', result: '42 discarded' },
        { robId: 'ROB#4', instrId: 'I3', op: 'SUB', archDest: 'R6', newPhys: 'P35', oldPhys: 'P6', state: 'Squashed', result: '40 discarded', isTail: true },
      ],
      insight:
        'Precise exception achieved in 1 cycle! Copying R-RAT → RAT instantaneously restores R1=10 (P1), R2=20 (P2), R6=30 (P6). After the OS maps the page and executes iret (interrupt return), I0–I3 replay cleanly.',
    };

    return [c0, c1, c2, c3, c4, c5, c6Fault, c7Fault];
  }

  const c6: CycleSnapshot = {
    cycle: 6,
    headline: 'Cycle 6: Dual CDB Broadcast! I0 Returns P32 = 100 (Wakes I1) + I3 Finishes P35 = 40 OoO',
    cdbEvent: '2-wide CDB: I0 broadcasts P32 = 100 (wakes RS-ALU0); simultaneously I3 (1c ALU) executes & broadcasts P35 = 40!',
    bannerTone: 'ok',
    instructions: [
      {
        id: 'I0',
        asm: 'LD  R1, [R0]',
        renamed: 'LD  P32, [P0]',
        hazardTag: 'CDB: P32=100!',
        hazardTone: 'warn',
        status: 'done-ooo',
        stageLabel: 'Done (Ready to Commit)',
      },
      {
        id: 'I1',
        asm: 'ADD R2, R1, R3',
        renamed: 'ADD P33, P32, P3',
        hazardTag: 'Woke up (P32=100)',
        hazardTone: 'accent',
        status: 'dispatched',
        stageLabel: 'Ready in RS-ALU0!',
      },
      {
        id: 'I2',
        asm: 'MUL R1, R4, R5',
        renamed: 'MUL P34, P4, P5',
        hazardTag: 'Waiting ROB Head',
        hazardTone: 'purple',
        status: 'done-ooo',
        stageLabel: 'Done OoO (Wait ROB)',
      },
      {
        id: 'I3',
        asm: 'SUB R6, R1, R7',
        renamed: 'SUB P35, P34, P7',
        hazardTag: 'CDB: P35=40!',
        hazardTone: 'teal',
        status: 'done-ooo',
        stageLabel: 'Done OoO (Wait ROB)',
      },
    ],
    rat: baseRat().map((r) => {
      if (r.arch === 'R1') return { ...r, frontendPhys: 'P34', value: '42', ready: true, speculative: true };
      if (r.arch === 'R2') return { ...r, frontendPhys: 'P33', value: 'pending', ready: false, speculative: true };
      if (r.arch === 'R6') return { ...r, frontendPhys: 'P35', value: '40', ready: true, changed: true, speculative: true };
      return r;
    }),
    freeList: ['P36'],
    rs: [
      { slot: 'RS-LD0', unit: 'Load (4c)', busy: false, op: 'LD', destTag: 'P32', src1: '0x1000', src1Ready: true, src2: '—', src2Ready: true, state: 'broadcast', detail: 'Broadcast P32=100 → Freed' },
      { slot: 'RS-ALU0', unit: 'ALU0 (1c)', busy: true, op: 'ADD', destTag: 'P33', src1: 'P32=100', src1Ready: true, src2: 'P3=5', src2Ready: true, state: 'ready', detail: 'Tag match P32 → Ready!' },
      { slot: 'RS-MUL0', unit: 'MUL (2c)', busy: false, op: '—', destTag: '—', src1: '—', src1Ready: true, src2: '—', src2Ready: true, state: 'free', detail: 'Empty' },
      { slot: 'RS-ALU1', unit: 'ALU1 (1c)', busy: false, op: 'SUB', destTag: 'P35', src1: '42', src1Ready: true, src2: '2', src2Ready: true, state: 'broadcast', detail: 'Broadcast P35=40 → Freed' },
    ],
    rob: [
      { robId: 'ROB#1', instrId: 'I0', op: 'LD', archDest: 'R1', newPhys: 'P32', oldPhys: 'P1', state: 'Done', result: '100', isHead: true },
      { robId: 'ROB#2', instrId: 'I1', op: 'ADD', archDest: 'R2', newPhys: 'P33', oldPhys: 'P2', state: 'Waiting', result: '—' },
      { robId: 'ROB#3', instrId: 'I2', op: 'MUL', archDest: 'R1', newPhys: 'P34', oldPhys: 'P32', state: 'Done (OoO)', result: '42' },
      { robId: 'ROB#4', instrId: 'I3', op: 'SUB', archDest: 'R6', newPhys: 'P35', oldPhys: 'P6', state: 'Done (OoO)', result: '40', isTail: true },
    ],
    insight:
      'Both younger instructions (I2, I3) finished BEFORE I0 even committed! Notice Front-end RAT[R1] stays P34 (=42), NOT overwritten by I0’s P32 (=100) — the WAW hazard is permanently eliminated.',
  };

  const c7: CycleSnapshot = {
    cycle: 7,
    headline: 'Cycle 7: I0 Commits IN ORDER (Frees P1) + I1 Executes & Broadcasts P33 = 105',
    cdbEvent: 'ROB#1 Retires (R-RAT: R1 → P32=100, Free List += P1). Simultaneously, I1 finishes 100 + 5 = 105 on CDB!',
    bannerTone: 'ok',
    instructions: [
      {
        id: 'I0',
        asm: 'LD  R1, [R0]',
        renamed: 'LD  P32, [P0]',
        hazardTag: 'Committed (Free P1)',
        hazardTone: 'warn',
        status: 'committed',
        stageLabel: 'Retired In-Order',
      },
      {
        id: 'I1',
        asm: 'ADD R2, R1, R3',
        renamed: 'ADD P33, P32, P3',
        hazardTag: 'CDB: P33=105!',
        hazardTone: 'accent',
        status: 'done-ooo',
        stageLabel: 'Done (ROB Head next)',
      },
      {
        id: 'I2',
        asm: 'MUL R1, R4, R5',
        renamed: 'MUL P34, P4, P5',
        hazardTag: 'Waiting I1 Commit',
        hazardTone: 'purple',
        status: 'done-ooo',
        stageLabel: 'Done OoO (Wait ROB)',
      },
      {
        id: 'I3',
        asm: 'SUB R6, R1, R7',
        renamed: 'SUB P35, P34, P7',
        hazardTag: 'Waiting I2 Commit',
        hazardTone: 'teal',
        status: 'done-ooo',
        stageLabel: 'Done OoO (Wait ROB)',
      },
    ],
    rat: baseRat().map((r) => {
      if (r.arch === 'R1') {
        return {
          ...r,
          frontendPhys: 'P34',
          retirePhys: 'P32',
          retireValue: '100',
          value: '42',
          ready: true,
          changed: true,
          speculative: true,
        };
      }
      if (r.arch === 'R2') return { ...r, frontendPhys: 'P33', value: '105', ready: true, changed: true, speculative: true };
      if (r.arch === 'R6') return { ...r, frontendPhys: 'P35', value: '40', ready: true, speculative: true };
      return r;
    }),
    freeList: ['P36', 'P1'],
    rs: [
      { slot: 'RS-LD0', unit: 'Load (4c)', busy: false, op: '—', destTag: '—', src1: '—', src1Ready: true, src2: '—', src2Ready: true, state: 'free', detail: 'Empty' },
      { slot: 'RS-ALU0', unit: 'ALU0 (1c)', busy: false, op: 'ADD', destTag: 'P33', src1: '100', src1Ready: true, src2: '5', src2Ready: true, state: 'broadcast', detail: 'Broadcast P33=105 → Freed' },
      { slot: 'RS-MUL0', unit: 'MUL (2c)', busy: false, op: '—', destTag: '—', src1: '—', src1Ready: true, src2: '—', src2Ready: true, state: 'free', detail: 'Empty' },
      { slot: 'RS-ALU1', unit: 'ALU1 (1c)', busy: false, op: '—', destTag: '—', src1: '—', src1Ready: true, src2: '—', src2Ready: true, state: 'free', detail: 'Empty' },
    ],
    rob: [
      { robId: 'ROB#1', instrId: 'I0', op: 'LD', archDest: 'R1', newPhys: 'P32', oldPhys: 'P1', state: 'Committed', result: '100 → Freed P1' },
      { robId: 'ROB#2', instrId: 'I1', op: 'ADD', archDest: 'R2', newPhys: 'P33', oldPhys: 'P2', state: 'Done', result: '105', isHead: true },
      { robId: 'ROB#3', instrId: 'I2', op: 'MUL', archDest: 'R1', newPhys: 'P34', oldPhys: 'P32', state: 'Done (OoO)', result: '42' },
      { robId: 'ROB#4', instrId: 'I3', op: 'SUB', archDest: 'R6', newPhys: 'P35', oldPhys: 'P6', state: 'Done (OoO)', result: '40', isTail: true },
    ],
    insight:
      'Compare R1’s two mappings right now: Front-end RAT points to speculative P34 (=42), while committed R-RAT points to P32 (=100)! P1 (old R1) is freed ONLY now that I0 commits at the ROB head.',
  };

  const c8: CycleSnapshot = {
    cycle: 8,
    headline: 'Cycle 8: 2-Wide In-Order Commit (I1 & I2 Retire Together!)',
    cdbEvent: 'ROB#2 & ROB#3 retire in order: R-RAT updates R2 → P33 (=105, frees P2) and R1 → P34 (=42, frees P32!).',
    bannerTone: 'ok',
    instructions: [
      {
        id: 'I0',
        asm: 'LD  R1, [R0]',
        renamed: 'LD  P32, [P0]',
        hazardTag: 'Committed',
        hazardTone: 'warn',
        status: 'committed',
        stageLabel: 'Retired In-Order',
      },
      {
        id: 'I1',
        asm: 'ADD R2, R1, R3',
        renamed: 'ADD P33, P32, P3',
        hazardTag: 'Committed (Free P2)',
        hazardTone: 'accent',
        status: 'committed',
        stageLabel: 'Retired In-Order',
      },
      {
        id: 'I2',
        asm: 'MUL R1, R4, R5',
        renamed: 'MUL P34, P4, P5',
        hazardTag: 'Committed (Free P32!)',
        hazardTone: 'purple',
        status: 'committed',
        stageLabel: 'Retired In-Order',
      },
      {
        id: 'I3',
        asm: 'SUB R6, R1, R7',
        renamed: 'SUB P35, P34, P7',
        hazardTag: 'ROB Head next',
        hazardTone: 'teal',
        status: 'done-ooo',
        stageLabel: 'Done (ROB Head)',
      },
    ],
    rat: baseRat().map((r) => {
      if (r.arch === 'R1') return { ...r, frontendPhys: 'P34', retirePhys: 'P34', retireValue: '42', value: '42', ready: true, changed: true };
      if (r.arch === 'R2') return { ...r, frontendPhys: 'P33', retirePhys: 'P33', retireValue: '105', value: '105', ready: true, changed: true };
      if (r.arch === 'R6') return { ...r, frontendPhys: 'P35', value: '40', ready: true, speculative: true };
      return r;
    }),
    freeList: ['P36', 'P1', 'P2', 'P32'],
    rs: [
      { slot: 'RS-LD0', unit: 'Load (4c)', busy: false, op: '—', destTag: '—', src1: '—', src1Ready: true, src2: '—', src2Ready: true, state: 'free', detail: 'Empty' },
      { slot: 'RS-ALU0', unit: 'ALU0 (1c)', busy: false, op: '—', destTag: '—', src1: '—', src1Ready: true, src2: '—', src2Ready: true, state: 'free', detail: 'Empty' },
      { slot: 'RS-MUL0', unit: 'MUL (2c)', busy: false, op: '—', destTag: '—', src1: '—', src1Ready: true, src2: '—', src2Ready: true, state: 'free', detail: 'Empty' },
      { slot: 'RS-ALU1', unit: 'ALU1 (1c)', busy: false, op: '—', destTag: '—', src1: '—', src1Ready: true, src2: '—', src2Ready: true, state: 'free', detail: 'Empty' },
    ],
    rob: [
      { robId: 'ROB#1', instrId: 'I0', op: 'LD', archDest: 'R1', newPhys: 'P32', oldPhys: 'P1', state: 'Committed', result: '100' },
      { robId: 'ROB#2', instrId: 'I1', op: 'ADD', archDest: 'R2', newPhys: 'P33', oldPhys: 'P2', state: 'Committed', result: '105 → Freed P2' },
      { robId: 'ROB#3', instrId: 'I2', op: 'MUL', archDest: 'R1', newPhys: 'P34', oldPhys: 'P32', state: 'Committed', result: '42 → Freed P32' },
      { robId: 'ROB#4', instrId: 'I3', op: 'SUB', archDest: 'R6', newPhys: 'P35', oldPhys: 'P6', state: 'Done', result: '40', isHead: true, isTail: true },
    ],
    insight:
      'Look when P32 (I0’s result) is finally recycled: ONLY when I2 (the next writer of R1) commits! Because I1 is older than I2, by the time I2 commits, I1 is guaranteed to have already committed.',
  };

  const c9: CycleSnapshot = {
    cycle: 9,
    headline: 'Cycle 9: All 4 Instructions Committed In-Order (9 Cycles vs. 12+ In-Order!)',
    cdbEvent: 'ROB#4 retires: R-RAT updates R6 → P35 (=40), frees P6. ROB empty. Exact sequential state: R1=42, R2=105, R6=40.',
    bannerTone: 'ok',
    instructions: [
      {
        id: 'I0',
        asm: 'LD  R1, [R0]',
        renamed: 'LD  P32, [P0]',
        hazardTag: 'Committed',
        hazardTone: 'warn',
        status: 'committed',
        stageLabel: 'Retired In-Order',
      },
      {
        id: 'I1',
        asm: 'ADD R2, R1, R3',
        renamed: 'ADD P33, P32, P3',
        hazardTag: 'Committed',
        hazardTone: 'accent',
        status: 'committed',
        stageLabel: 'Retired In-Order',
      },
      {
        id: 'I2',
        asm: 'MUL R1, R4, R5',
        renamed: 'MUL P34, P4, P5',
        hazardTag: 'Committed',
        hazardTone: 'purple',
        status: 'committed',
        stageLabel: 'Retired In-Order',
      },
      {
        id: 'I3',
        asm: 'SUB R6, R1, R7',
        renamed: 'SUB P35, P34, P7',
        hazardTag: 'Committed (Free P6)',
        hazardTone: 'teal',
        status: 'committed',
        stageLabel: 'Retired In-Order',
      },
    ],
    rat: baseRat().map((r) => {
      if (r.arch === 'R1') return { ...r, frontendPhys: 'P34', retirePhys: 'P34', retireValue: '42', value: '42', ready: true };
      if (r.arch === 'R2') return { ...r, frontendPhys: 'P33', retirePhys: 'P33', retireValue: '105', value: '105', ready: true };
      if (r.arch === 'R6') return { ...r, frontendPhys: 'P35', retirePhys: 'P35', retireValue: '40', value: '40', ready: true, changed: true };
      return r;
    }),
    freeList: ['P36', 'P1', 'P2', 'P32', 'P6'],
    rs: [
      { slot: 'RS-LD0', unit: 'Load (4c)', busy: false, op: '—', destTag: '—', src1: '—', src1Ready: true, src2: '—', src2Ready: true, state: 'free', detail: 'Empty' },
      { slot: 'RS-ALU0', unit: 'ALU0 (1c)', busy: false, op: '—', destTag: '—', src1: '—', src1Ready: true, src2: '—', src2Ready: true, state: 'free', detail: 'Empty' },
      { slot: 'RS-MUL0', unit: 'MUL (2c)', busy: false, op: '—', destTag: '—', src1: '—', src1Ready: true, src2: '—', src2Ready: true, state: 'free', detail: 'Empty' },
      { slot: 'RS-ALU1', unit: 'ALU1 (1c)', busy: false, op: '—', destTag: '—', src1: '—', src1Ready: true, src2: '—', src2Ready: true, state: 'free', detail: 'Empty' },
    ],
    rob: [
      { robId: 'ROB#1', instrId: 'I0', op: 'LD', archDest: 'R1', newPhys: 'P32', oldPhys: 'P1', state: 'Committed', result: '100' },
      { robId: 'ROB#2', instrId: 'I1', op: 'ADD', archDest: 'R2', newPhys: 'P33', oldPhys: 'P2', state: 'Committed', result: '105' },
      { robId: 'ROB#3', instrId: 'I2', op: 'MUL', archDest: 'R1', newPhys: 'P34', oldPhys: 'P32', state: 'Committed', result: '42' },
      { robId: 'ROB#4', instrId: 'I3', op: 'SUB', archDest: 'R6', newPhys: 'P35', oldPhys: 'P6', state: 'Committed', result: '40 → Freed P6' },
    ],
    insight:
      'Execution overlapped MUL + SUB completely underneath the 4-cycle L2 load miss, while strict in-order ROB commit preserved sequential semantics. Try toggling "Inject Page Fault (#PF) on LD" above!',
  };

  return [c0, c1, c2, c3, c4, c5, c6, c7, c8, c9];
}

function statusStyle(status: InstrStatus): { bg: string; fg: string; bd: string } {
  switch (status) {
    case 'executing':
      return { bg: 'var(--warn-soft)', fg: 'var(--warn)', bd: 'var(--warn-border)' };
    case 'done-ooo':
      return { bg: 'var(--purple-soft)', fg: 'var(--purple)', bd: 'var(--purple-border)' };
    case 'committed':
      return { bg: 'var(--ok-soft)', fg: 'var(--ok)', bd: 'var(--ok-border)' };
    case 'faulted':
    case 'squashed':
      return { bg: 'var(--danger-soft)', fg: 'var(--danger)', bd: 'var(--danger-border)' };
    case 'dispatched':
      return { bg: 'var(--accent-soft)', fg: 'var(--accent)', bd: 'var(--accent-border)' };
    case 'waiting':
      return { bg: 'var(--bg-subtle)', fg: 'var(--text-secondary)', bd: 'var(--border-strong)' };
    default:
      return { bg: 'var(--bg-subtle)', fg: 'var(--text-muted)', bd: 'var(--border)' };
  }
}

export function TomasuloRobLab() {
  const { reducedMotion } = useSlidePlayback();
  const [injectFault, setInjectFault] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  const snapshots = buildSnapshots(injectFault);
  const clampedIdx = Math.min(stepIdx, snapshots.length - 1);
  const snap = snapshots[clampedIdx];

  useEffect(() => {
    if (!playing || reducedMotion) {
      if (reducedMotion && playing) setPlaying(false);
      return;
    }
    if (clampedIdx >= snapshots.length - 1) {
      setPlaying(false);
      return;
    }
    const id = window.setTimeout(() => {
      setStepIdx((i) => Math.min(snapshots.length - 1, i + 1));
    }, 1450);
    return () => window.clearTimeout(id);
  }, [playing, clampedIdx, snapshots.length, reducedMotion]);

  const handleToggleFault = () => {
    setPlaying(false);
    setInjectFault((prev) => {
      const next = !prev;
      setStepIdx((cur) => Math.min(cur, next ? 7 : 9));
      return next;
    });
  };

  const bannerClass =
    snap.bannerTone === 'danger'
      ? 'lab-banner lab-banner--danger'
      : snap.bannerTone === 'ok'
      ? 'lab-banner lab-banner--ok'
      : snap.bannerTone === 'warn'
      ? 'lab-banner lab-banner--warn'
      : 'lab-banner';

  return (
    <CustomLab
      title="Tomasulo + Reorder Buffer (ROB) Out-of-Order Simulator"
      badge="2-Wide OoO + PRF"
      actions={
        <>
          <button
            type="button"
            className={`step-btn ${injectFault ? 'danger-active' : ''}`}
            onClick={handleToggleFault}
            title="Inject a Page Fault (#PF) on LD R1, [R0] to observe 1-cycle precise exception recovery"
          >
            <ShieldAlert size={13} />
            {injectFault ? 'Page Fault (#PF) ON' : 'Inject Page Fault (#PF) on LD'}
          </button>
          <button
            type="button"
            className="step-btn"
            disabled={clampedIdx === 0}
            onClick={() => {
              setPlaying(false);
              setStepIdx((i) => Math.max(0, i - 1));
            }}
          >
            <ChevronLeft size={14} /> Prev
          </button>
          <span className="slide-counter">
            Cycle {snap.cycle} / {snapshots[snapshots.length - 1].cycle}
          </span>
          <button
            type="button"
            className="step-btn primary"
            disabled={clampedIdx === snapshots.length - 1}
            onClick={() => {
              setPlaying(false);
              setStepIdx((i) => Math.min(snapshots.length - 1, i + 1));
            }}
          >
            Next <ChevronRight size={14} />
          </button>
          <button
            type="button"
            className={`step-btn ${playing ? 'active' : ''}`}
            onClick={() => {
              if (reducedMotion) {
                setPlaying(false);
                setStepIdx((i) => (i >= snapshots.length - 1 ? 0 : i + 1));
                return;
              }
              if (playing) {
                setPlaying(false);
              } else {
                if (clampedIdx >= snapshots.length - 1) setStepIdx(0);
                setPlaying(true);
              }
            }}
            title={reducedMotion ? 'Auto-play disabled in reduced motion; steps forward one cycle' : undefined}
          >
            {playing ? <Square size={12} /> : <Play size={12} />}
            {reducedMotion ? 'Step +1' : playing ? 'Pause' : 'Play'}
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setPlaying(false);
              setStepIdx(0);
            }}
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      {/* Cycle Scrub Pills */}
      <div className="step-pills">
        {snapshots.map((s, idx) => (
          <button
            key={s.cycle}
            type="button"
            className={`step-pill ${idx === clampedIdx ? 'active' : ''}`}
            onClick={() => {
              setPlaying(false);
              setStepIdx(idx);
            }}
          >
            C{s.cycle}
          </button>
        ))}
      </div>

      {/* Live Cycle Banner */}
      <div className={bannerClass}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
          {snap.bannerTone === 'danger' ? (
            <AlertTriangle size={16} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
          ) : snap.bannerTone === 'ok' ? (
            <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
          ) : (
            <Zap size={16} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
          )}
          <div>
            <div style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text)' }}>
              {snap.headline}
            </div>
            <div className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
              {snap.cdbEvent}
            </div>
          </div>
        </div>
      </div>

      {/* Top Row: Instruction Stream + Rename Map Table (RAT) */}
      <div className="lab-grid-2">
        {/* Instruction Stream */}
        <div className="panel-box" style={{ padding: '0.75rem 0.85rem' }}>
          <div className="panel-box-title" style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>1. Program Stream &amp; Dynamic Renaming</span>
            <span className="mono" style={{ fontWeight: 500, color: 'var(--text-faint)' }}>
              4 instrs
            </span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.42rem' }}>
            {snap.instructions.map((ins) => {
              const st = statusStyle(ins.status);
              return (
                <div
                  key={ins.id}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '28px minmax(0, 1fr) auto',
                    gap: '0.45rem',
                    alignItems: 'center',
                    padding: '0.42rem 0.55rem',
                    borderRadius: 'var(--radius-sm)',
                    border: `1px solid ${st.bd}`,
                    background: st.bg,
                  }}
                >
                  <span className="mono" style={{ fontSize: '0.74rem', fontWeight: 700, color: st.fg }}>
                    {ins.id}
                  </span>
                  <div style={{ minWidth: 0 }}>
                    <div className="mono" style={{ fontSize: '0.78rem', fontWeight: 650, color: 'var(--text)' }}>
                      {ins.asm}
                    </div>
                    <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                      {ins.renamed !== '—' ? `⇒ ${ins.renamed}` : 'Not yet renamed'} · {ins.hazardTag}
                    </div>
                  </div>
                  <span
                    className="mono"
                    style={{
                      fontSize: '0.69rem',
                      fontWeight: 650,
                      color: st.fg,
                      padding: '0.15rem 0.42rem',
                      borderRadius: 'var(--radius-xs)',
                      border: `1px solid ${st.bd}`,
                      background: 'var(--bg-elevated)',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {ins.stageLabel}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Register Alias Table (RAT) + Free List */}
        <div className="panel-box" style={{ padding: '0.75rem 0.85rem' }}>
          <div className="panel-box-title" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>2. Register Alias Table (RAT vs. R-RAT)</span>
            <span className="mono" style={{ fontSize: '0.7rem', fontWeight: 600, color: 'var(--teal)' }}>
              Free: [{snap.freeList.join(', ')}]
            </span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '0.38rem' }}>
            {snap.rat.map((entry) => {
              const diverged = entry.frontendPhys !== entry.retirePhys;
              return (
                <div
                  key={entry.arch}
                  title={
                    diverged
                      ? `${entry.arch}: Speculative Front-end RAT → ${entry.frontendPhys} (${entry.value}) | Committed R-RAT → ${entry.retirePhys} (${entry.retireValue})`
                      : `${entry.arch}: Committed ${entry.retirePhys} = ${entry.retireValue}`
                  }
                  style={{
                    padding: '0.36rem 0.46rem',
                    borderRadius: 'var(--radius-xs)',
                    border: `1px solid ${
                      entry.changed
                        ? 'var(--accent)'
                        : diverged
                        ? 'var(--purple-border)'
                        : 'var(--border)'
                    }`,
                    background: entry.changed
                      ? 'var(--accent-soft)'
                      : diverged
                      ? 'var(--purple-soft)'
                      : 'var(--bg-subtle)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                    <span className="mono" style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--text)' }}>
                      {entry.arch}
                    </span>
                    <span
                      className="mono"
                      style={{
                        fontSize: '0.74rem',
                        fontWeight: 700,
                        color: diverged ? 'var(--purple)' : 'var(--accent)',
                      }}
                    >
                      → {entry.frontendPhys}
                    </span>
                  </div>
                  <div
                    className="mono"
                    style={{
                      fontSize: '0.66rem',
                      color: entry.ready ? 'var(--ok)' : 'var(--warn)',
                      marginTop: '0.1rem',
                    }}
                  >
                    {diverged ? `spec: ${entry.value}` : `val: ${entry.value}`}
                  </div>
                  <div
                    className="mono"
                    style={{
                      fontSize: '0.63rem',
                      color: diverged ? 'var(--text-secondary)' : 'var(--text-faint)',
                      fontWeight: diverged ? 600 : 400,
                    }}
                  >
                    R-RAT: {entry.retirePhys}
                    {diverged ? `=${entry.retireValue}` : ''}
                  </div>
                </div>
              );
            })}
          </div>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.45rem' }}>
            <strong>Front-end RAT</strong> tracks speculative mappings (watch <code>R1 → P32 → P34</code>);{' '}
            <strong>R-RAT</strong> tracks committed state (e.g., on C7, R1 shows spec <code>P34=42</code> vs. committed{' '}
            <code>R-RAT: P32=100</code>).
          </div>
        </div>
      </div>

      {/* Bottom Row: Reservation Stations + Reorder Buffer */}
      <div className="lab-grid-2">
        {/* Reservation Stations */}
        <div className="panel-box" style={{ padding: '0.75rem 0.85rem' }}>
          <div className="panel-box-title">
            3. Reservation Stations (Out-of-Order Wakeup &amp; Issue)
          </div>
          <table className="state-trace-table" style={{ fontSize: '0.74rem' }}>
            <thead>
              <tr>
                <th>RS</th>
                <th>Op → Dst</th>
                <th>Src1</th>
                <th>Src2</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {snap.rs.map((slot) => {
                const rowBg =
                  slot.state === 'executing'
                    ? 'var(--warn-soft)'
                    : slot.state === 'broadcast'
                    ? 'var(--ok-soft)'
                    : slot.state === 'ready'
                    ? 'var(--accent-soft)'
                    : undefined;
                return (
                  <tr key={slot.slot} style={{ background: rowBg }}>
                    <td className="mono" style={{ fontWeight: 650, whiteSpace: 'nowrap' }}>
                      {slot.slot}
                    </td>
                    <td className="mono" style={{ whiteSpace: 'nowrap' }}>
                      {slot.op === '—' ? '—' : `${slot.op} → ${slot.destTag}`}
                    </td>
                    <td
                      className="mono"
                      style={{ color: slot.src1Ready ? 'var(--ok)' : 'var(--danger)', fontWeight: slot.src1Ready ? 500 : 700 }}
                    >
                      {slot.src1}
                    </td>
                    <td
                      className="mono"
                      style={{ color: slot.src2Ready ? 'var(--ok)' : 'var(--danger)' }}
                    >
                      {slot.src2}
                    </td>
                    <td style={{ fontSize: '0.71rem', color: 'var(--text-secondary)' }}>{slot.detail}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <div style={{ fontSize: '0.69rem', color: 'var(--text-muted)', marginTop: '0.45rem' }}>
            <em>Display note:</em> RS slots show classic 1967 data-capture values alongside tags for clarity; modern
            unified-PRF cores broadcast <strong>tags only</strong> during Wakeup and read operand values from the PRF
            after Select.
          </div>
        </div>

        {/* Reorder Buffer */}
        <div className="panel-box" style={{ padding: '0.75rem 0.85rem' }}>
          <div className="panel-box-title" style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>4. Reorder Buffer (FIFO · Strict In-Order Commit)</span>
            <Cpu size={13} style={{ color: 'var(--text-muted)' }} />
          </div>
          {snap.rob.length === 0 ? (
            <div
              style={{
                padding: '1.2rem',
                textAlign: 'center',
                fontSize: '0.78rem',
                color: 'var(--text-faint)',
                border: '1px dashed var(--border)',
                borderRadius: 'var(--radius-sm)',
              }}
            >
              ROB empty (HEAD = TAIL). Step to Cycle 1 to dispatch I0 &amp; I1.
            </div>
          ) : (
            <table className="state-trace-table" style={{ fontSize: '0.74rem' }}>
              <thead>
                <tr>
                  <th>Entry</th>
                  <th>Instr</th>
                  <th>Arch (New / Old)</th>
                  <th>State</th>
                  <th>Result</th>
                </tr>
              </thead>
              <tbody>
                {snap.rob.map((r) => {
                  const rowBg =
                    r.state === 'FAULT (#PF)' || r.state === 'Squashed'
                      ? 'var(--danger-soft)'
                      : r.state === 'Committed'
                      ? 'var(--ok-soft)'
                      : r.state === 'Done (OoO)'
                      ? 'var(--purple-soft)'
                      : undefined;
                  return (
                    <tr key={r.robId} style={{ background: rowBg }}>
                      <td className="mono" style={{ fontWeight: 700, whiteSpace: 'nowrap' }}>
                        {r.robId}
                        {r.isHead && (
                          <span
                            style={{
                              marginLeft: '0.3rem',
                              fontSize: '0.64rem',
                              padding: '0.04rem 0.28rem',
                              borderRadius: 3,
                              background: 'var(--accent)',
                              color: '#fff',
                            }}
                          >
                            HEAD
                          </span>
                        )}
                      </td>
                      <td className="mono">
                        {r.instrId} ({r.op})
                      </td>
                      <td className="mono" style={{ whiteSpace: 'nowrap' }}>
                        {r.archDest} ({r.newPhys} / <span style={{ opacity: 0.7 }}>{r.oldPhys}</span>)
                      </td>
                      <td style={{ fontWeight: 650, color: r.state === 'FAULT (#PF)' ? 'var(--danger)' : r.state === 'Done (OoO)' ? 'var(--purple)' : r.state === 'Committed' ? 'var(--ok)' : 'var(--text)' }}>
                        {r.state}
                      </td>
                      <td className="mono">{r.result}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Microarchitectural Insight Footer */}
      <div className="state-step-summary" style={{ fontSize: '0.81rem' }}>
        <strong>Microarchitectural Note:</strong> {snap.insight}
      </div>
    </CustomLab>
  );
}
