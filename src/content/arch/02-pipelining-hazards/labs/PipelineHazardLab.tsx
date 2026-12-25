import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Play,
  RotateCcw,
  ShieldAlert,
  Square,
  Zap,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type StageName = 'IF' | 'ID' | 'EX' | 'MEM' | 'WB';
type CellKind = StageName | 'STALL_ID' | 'STALL_IF' | 'BUBBLE' | 'EMPTY';

interface InstructionSpec {
  id: string;
  asm: string;
  dest: string | null;
  srcs: string[];
  note: string;
}

interface ForwardingEvent {
  fromStage: 'EX/MEM' | 'MEM/WB';
  toStage: 'EX';
  reg: string;
  producerId: string;
  consumerId: string;
  label: string;
}

interface CycleSnapshot {
  cycle: number;
  /** What each instruction row displays in this cycle */
  rowCells: CellKind[];
  /** Which instruction (or 'NOP' bubble) occupies each hardware stage */
  stageOccupancy: Record<StageName, { label: string; sub: string; tone: 'inst' | 'stall' | 'bubble' | 'idle' }>;
  /** Active bypass paths in this cycle */
  forwarding: ForwardingEvent[];
  /** True when split-cycle RF passes value from WB (1st half) to ID (2nd half) */
  rfBypass?: { reg: string; producerId: string; consumerId: string };
  /** True if Hazard Detection Unit asserted stall this cycle */
  stallReason?: string;
  /** Narrative description of hardware events on this cycle */
  narrative: string;
}

const INSTRUCTIONS: InstructionSpec[] = [
  {
    id: 'I0',
    asm: 'LD   R1, [R2]',
    dest: 'R1',
    srcs: ['R2'],
    note: 'Produces R1 at end of MEM (Load-Use producer)',
  },
  {
    id: 'I1',
    asm: 'ADD  R3, R1, R4',
    dest: 'R3',
    srcs: ['R1', 'R4'],
    note: 'RAW on R1 from I0 (Load-Use); produces R3 at end of EX',
  },
  {
    id: 'I2',
    asm: 'SUB  R5, R3, R6',
    dest: 'R5',
    srcs: ['R3', 'R6'],
    note: 'RAW on R3 from I1 (ALU→ALU); produces R5 at end of EX',
  },
  {
    id: 'I3',
    asm: 'ST   [R7], R5',
    dest: null,
    srcs: ['R7', 'R5'],
    note: 'RAW on R5 from I2 (ALU→Store data)',
  },
];

const STAGES: StageName[] = ['IF', 'ID', 'EX', 'MEM', 'WB'];

/**
 * Exact cycle-by-cycle trace for Forwarding ON (EX→EX and MEM→EX bypass paths,
 * plus standard split-cycle RF).
 * Total cycles: 9 | NOP bubbles injected: 1 (only Load-Use I0→I1).
 */
const TRACE_FWD_ON: CycleSnapshot[] = [
  {
    cycle: 1,
    rowCells: ['IF', 'EMPTY', 'EMPTY', 'EMPTY'],
    stageOccupancy: {
      IF: { label: 'I0: LD', sub: 'Fetch @ PC', tone: 'inst' },
      ID: { label: '—', sub: 'idle', tone: 'idle' },
      EX: { label: '—', sub: 'idle', tone: 'idle' },
      MEM: { label: '—', sub: 'idle', tone: 'idle' },
      WB: { label: '—', sub: 'idle', tone: 'idle' },
    },
    forwarding: [],
    narrative: 'C1: I0 (LD R1, [R2]) enters IF and fetches instruction bits from instruction memory.',
  },
  {
    cycle: 2,
    rowCells: ['ID', 'IF', 'EMPTY', 'EMPTY'],
    stageOccupancy: {
      IF: { label: 'I1: ADD', sub: 'Fetch @ PC+4', tone: 'inst' },
      ID: { label: 'I0: LD', sub: 'Read R2', tone: 'inst' },
      EX: { label: '—', sub: 'idle', tone: 'idle' },
      MEM: { label: '—', sub: 'idle', tone: 'idle' },
      WB: { label: '—', sub: 'idle', tone: 'idle' },
    },
    forwarding: [],
    narrative: 'C2: I0 decodes and reads base address register R2 in ID while I1 (ADD R3, R1, R4) fetches in IF.',
  },
  {
    cycle: 3,
    rowCells: ['EX', 'STALL_ID', 'IF', 'EMPTY'],
    stageOccupancy: {
      IF: { label: 'I2: SUB', sub: 'Fetch (held next)', tone: 'inst' },
      ID: { label: 'I1: ADD', sub: 'LOAD-USE STALL!', tone: 'stall' },
      EX: { label: 'I0: LD', sub: 'Addr = R2 + 0', tone: 'inst' },
      MEM: { label: '—', sub: 'idle', tone: 'idle' },
      WB: { label: '—', sub: 'idle', tone: 'idle' },
    },
    forwarding: [],
    stallReason: 'Load-Use Hazard: I0 in EX is a Load (ID/EX.MemRead=1) writing R1, which I1 in ID needs (IF/ID.Rs1=R1) — data not ready until end of C4 (MEM)!',
    narrative:
      'C3: Hazard Detection Unit catches the Load-Use RAW dependency on R1! I0 is only computing the address in EX — loaded data won’t exist until end of C4 (MEM). Hardware freezes PC & IF/ID and injects 1 NOP bubble into ID/EX.',
  },
  {
    cycle: 4,
    rowCells: ['MEM', 'ID', 'STALL_IF', 'EMPTY'],
    stageOccupancy: {
      IF: { label: 'I2: SUB', sub: 'Held in IF', tone: 'stall' },
      ID: { label: 'I1: ADD', sub: 'Re-decode (ready)', tone: 'inst' },
      EX: { label: 'NOP', sub: '1-cycle bubble', tone: 'bubble' },
      MEM: { label: 'I0: LD', sub: 'Read RAM[R2] → R1', tone: 'inst' },
      WB: { label: '—', sub: 'idle', tone: 'idle' },
    },
    forwarding: [],
    narrative:
      'C4: The injected NOP bubble occupies EX while I0 reads memory in MEM. At the end of C4, loaded R1 latches into MEM/WB. I1 now releases from ID and I2 prepares to advance.',
  },
  {
    cycle: 5,
    rowCells: ['WB', 'EX', 'ID', 'IF'],
    stageOccupancy: {
      IF: { label: 'I3: ST', sub: 'Fetch @ PC+12', tone: 'inst' },
      ID: { label: 'I2: SUB', sub: 'Read R3 (stale), R6', tone: 'inst' },
      EX: { label: 'I1: ADD', sub: 'R1(fwd) + R4 → R3', tone: 'inst' },
      MEM: { label: 'NOP', sub: 'Bubble flows', tone: 'bubble' },
      WB: { label: 'I0: LD', sub: 'Write R1 to RF', tone: 'inst' },
    },
    forwarding: [
      {
        fromStage: 'MEM/WB',
        toStage: 'EX',
        reg: 'R1',
        producerId: 'I0',
        consumerId: 'I1',
        label: 'MEM→EX (R1)',
      },
    ],
    narrative:
      'C5: MEM→EX Forwarding fires! MEM/WB bypasses loaded R1 into I1’s ALU input A in EX (while I0 writes R1 to RF in WB). Meanwhile I2 reads stale R3 from RF in ID — the EX mux will override it via forwarding on C6!',
  },
  {
    cycle: 6,
    rowCells: ['EMPTY', 'MEM', 'EX', 'ID'],
    stageOccupancy: {
      IF: { label: '—', sub: 'drained', tone: 'idle' },
      ID: { label: 'I3: ST', sub: 'Read R7, R5 (stale)', tone: 'inst' },
      EX: { label: 'I2: SUB', sub: 'R3(fwd) - R6 → R5', tone: 'inst' },
      MEM: { label: 'I1: ADD', sub: 'Pass R3 in EX/MEM', tone: 'inst' },
      WB: { label: 'NOP', sub: 'Bubble retires', tone: 'bubble' },
    },
    forwarding: [
      {
        fromStage: 'EX/MEM',
        toStage: 'EX',
        reg: 'R3',
        producerId: 'I1',
        consumerId: 'I2',
        label: 'EX→EX (R3)',
      },
    ],
    narrative:
      'C6: EX→EX Forwarding fires with ZERO stalls! I1’s fresh R3 in EX/MEM overrides the stale R3 at I2’s ALU mux A. Meanwhile I3 reads stale R5 from RF in ID, which will be overridden in EX on C7.',
  },
  {
    cycle: 7,
    rowCells: ['EMPTY', 'WB', 'MEM', 'EX'],
    stageOccupancy: {
      IF: { label: '—', sub: 'drained', tone: 'idle' },
      ID: { label: '—', sub: 'drained', tone: 'idle' },
      EX: { label: 'I3: ST', sub: 'Addr=R7, Data=R5(fwd)', tone: 'inst' },
      MEM: { label: 'I2: SUB', sub: 'Pass R5 in EX/MEM', tone: 'inst' },
      WB: { label: 'I1: ADD', sub: 'Write R3 to RF', tone: 'inst' },
    },
    forwarding: [
      {
        fromStage: 'EX/MEM',
        toStage: 'EX',
        reg: 'R5',
        producerId: 'I2',
        consumerId: 'I3',
        label: 'EX→EX (R5)',
      },
    ],
    narrative:
      'C7: EX→EX Forwarding fires again with ZERO stalls! I2’s fresh R5 bypasses from EX/MEM into I3’s store-data mux in EX so EX/MEM.WriteData carries the updated R5 to MEM next cycle.',
  },
  {
    cycle: 8,
    rowCells: ['EMPTY', 'EMPTY', 'WB', 'MEM'],
    stageOccupancy: {
      IF: { label: '—', sub: 'drained', tone: 'idle' },
      ID: { label: '—', sub: 'drained', tone: 'idle' },
      EX: { label: '—', sub: 'drained', tone: 'idle' },
      MEM: { label: 'I3: ST', sub: 'Write R5 → RAM[R7]', tone: 'inst' },
      WB: { label: 'I2: SUB', sub: 'Write R5 to RF', tone: 'inst' },
    },
    forwarding: [],
    narrative: 'C8: I2 writes R5 back to the register file in WB while I3 commits R5 to memory address [R7] in MEM.',
  },
  {
    cycle: 9,
    rowCells: ['EMPTY', 'EMPTY', 'EMPTY', 'WB'],
    stageOccupancy: {
      IF: { label: '—', sub: 'done', tone: 'idle' },
      ID: { label: '—', sub: 'done', tone: 'idle' },
      EX: { label: '—', sub: 'done', tone: 'idle' },
      MEM: { label: '—', sub: 'done', tone: 'idle' },
      WB: { label: 'I3: ST', sub: 'Retire (no RF write)', tone: 'inst' },
    },
    forwarding: [],
    narrative:
      'C9: Sequence complete in 9 cycles! Only 1 unavoidable Load-Use bubble was inserted; EX→EX forwarding saved 5 full cycles compared to stalling.',
  },
];

/**
 * Exact cycle-by-cycle trace for Forwarding OFF (no EX→EX / MEM→EX bypasses;
 * relies solely on split-cycle Register File: WB writes in 1st half, ID reads in 2nd half).
 * Total cycles: 14 | NOP bubbles injected: 6 (2 per RAW dependency).
 */
const TRACE_FWD_OFF: CycleSnapshot[] = [
  {
    cycle: 1,
    rowCells: ['IF', 'EMPTY', 'EMPTY', 'EMPTY'],
    stageOccupancy: {
      IF: { label: 'I0: LD', sub: 'Fetch @ PC', tone: 'inst' },
      ID: { label: '—', sub: 'idle', tone: 'idle' },
      EX: { label: '—', sub: 'idle', tone: 'idle' },
      MEM: { label: '—', sub: 'idle', tone: 'idle' },
      WB: { label: '—', sub: 'idle', tone: 'idle' },
    },
    forwarding: [],
    narrative: 'C1: I0 (LD R1, [R2]) enters IF.',
  },
  {
    cycle: 2,
    rowCells: ['ID', 'IF', 'EMPTY', 'EMPTY'],
    stageOccupancy: {
      IF: { label: 'I1: ADD', sub: 'Fetch @ PC+4', tone: 'inst' },
      ID: { label: 'I0: LD', sub: 'Read R2', tone: 'inst' },
      EX: { label: '—', sub: 'idle', tone: 'idle' },
      MEM: { label: '—', sub: 'idle', tone: 'idle' },
      WB: { label: '—', sub: 'idle', tone: 'idle' },
    },
    forwarding: [],
    narrative: 'C2: I0 decodes in ID while I1 (ADD R3, R1, R4) fetches in IF.',
  },
  {
    cycle: 3,
    rowCells: ['EX', 'STALL_ID', 'IF', 'EMPTY'],
    stageOccupancy: {
      IF: { label: 'I2: SUB', sub: 'Fetch (held)', tone: 'inst' },
      ID: { label: 'I1: ADD', sub: 'STALL #1 (wait R1)', tone: 'stall' },
      EX: { label: 'I0: LD', sub: 'Addr = R2 + 0', tone: 'inst' },
      MEM: { label: '—', sub: 'idle', tone: 'idle' },
      WB: { label: '—', sub: 'idle', tone: 'idle' },
    },
    forwarding: [],
    stallReason: 'RAW Hazard (No Forwarding): I1 needs R1, but I0 will not write RF until C5 (WB). Inject NOP #1.',
    narrative: 'C3: Without forwarding, I1 must stall in ID until I0 writes R1 to the register file in WB (C5). NOP bubble #1 injected into EX.',
  },
  {
    cycle: 4,
    rowCells: ['MEM', 'STALL_ID', 'STALL_IF', 'EMPTY'],
    stageOccupancy: {
      IF: { label: 'I2: SUB', sub: 'Held in IF', tone: 'stall' },
      ID: { label: 'I1: ADD', sub: 'STALL #2 (wait R1)', tone: 'stall' },
      EX: { label: 'NOP', sub: 'Bubble #1', tone: 'bubble' },
      MEM: { label: 'I0: LD', sub: 'Read RAM[R2]', tone: 'inst' },
      WB: { label: '—', sub: 'idle', tone: 'idle' },
    },
    forwarding: [],
    stallReason: 'RAW Hazard (No Forwarding): I0 is in MEM; R1 still not in RF. Inject NOP #2.',
    narrative: 'C4: I0 finishes reading RAM in MEM, but without MEM→EX forwarding I1 cannot grab it yet — NOP bubble #2 injected.',
  },
  {
    cycle: 5,
    rowCells: ['WB', 'ID', 'STALL_IF', 'EMPTY'],
    stageOccupancy: {
      IF: { label: 'I2: SUB', sub: 'Held in IF', tone: 'stall' },
      ID: { label: 'I1: ADD', sub: 'Read R1 (2nd ½)', tone: 'inst' },
      EX: { label: 'NOP', sub: 'Bubble #2', tone: 'bubble' },
      MEM: { label: 'NOP', sub: 'Bubble #1', tone: 'bubble' },
      WB: { label: 'I0: LD', sub: 'Write R1 (1st ½)', tone: 'inst' },
    },
    forwarding: [],
    rfBypass: { reg: 'R1', producerId: 'I0', consumerId: 'I1' },
    narrative:
      'C5: Split-cycle Register File saves a 3rd stall! I0 writes R1 in the first half of C5 (WB), and I1 reads fresh R1 in the second half (ID).',
  },
  {
    cycle: 6,
    rowCells: ['EMPTY', 'EX', 'STALL_ID', 'IF'],
    stageOccupancy: {
      IF: { label: 'I3: ST', sub: 'Fetch @ PC+12', tone: 'inst' },
      ID: { label: 'I2: SUB', sub: 'STALL #3 (wait R3)', tone: 'stall' },
      EX: { label: 'I1: ADD', sub: 'R1 + R4 → R3', tone: 'inst' },
      MEM: { label: 'NOP', sub: 'Bubble #2', tone: 'bubble' },
      WB: { label: 'NOP', sub: 'Bubble #1 retires', tone: 'bubble' },
    },
    forwarding: [],
    stallReason: 'RAW Hazard (No Forwarding): I2 needs R3 from I1 (currently in EX). Inject NOP #3.',
    narrative:
      'C6: I1 computes R3 in EX, while I2 finally enters ID — and immediately stalls on R3! Even though R3 exists at end of C6, without EX→EX bypass I2 must wait for WB (C8).',
  },
  {
    cycle: 7,
    rowCells: ['EMPTY', 'MEM', 'STALL_ID', 'STALL_IF'],
    stageOccupancy: {
      IF: { label: 'I3: ST', sub: 'Held in IF', tone: 'stall' },
      ID: { label: 'I2: SUB', sub: 'STALL #4 (wait R3)', tone: 'stall' },
      EX: { label: 'NOP', sub: 'Bubble #3', tone: 'bubble' },
      MEM: { label: 'I1: ADD', sub: 'Idle MEM pass', tone: 'inst' },
      WB: { label: 'NOP', sub: 'Bubble #2 retires', tone: 'bubble' },
    },
    forwarding: [],
    stallReason: 'RAW Hazard (No Forwarding): I1 is in MEM; R3 not in RF yet. Inject NOP #4.',
    narrative: 'C7: I1 sits idly passing R3 through MEM while I2 stalls a 2nd cycle waiting for R3. NOP bubble #4 injected.',
  },
  {
    cycle: 8,
    rowCells: ['EMPTY', 'WB', 'ID', 'STALL_IF'],
    stageOccupancy: {
      IF: { label: 'I3: ST', sub: 'Held in IF', tone: 'stall' },
      ID: { label: 'I2: SUB', sub: 'Read R3 (2nd ½)', tone: 'inst' },
      EX: { label: 'NOP', sub: 'Bubble #4', tone: 'bubble' },
      MEM: { label: 'NOP', sub: 'Bubble #3', tone: 'bubble' },
      WB: { label: 'I1: ADD', sub: 'Write R3 (1st ½)', tone: 'inst' },
    },
    forwarding: [],
    rfBypass: { reg: 'R3', producerId: 'I1', consumerId: 'I2' },
    narrative: 'C8: I1 writes R3 in the 1st half of WB; I2 reads R3 in the 2nd half of ID and finally unblocks.',
  },
  {
    cycle: 9,
    rowCells: ['EMPTY', 'EMPTY', 'EX', 'STALL_ID'],
    stageOccupancy: {
      IF: { label: '—', sub: 'drained', tone: 'idle' },
      ID: { label: 'I3: ST', sub: 'STALL #5 (wait R5)', tone: 'stall' },
      EX: { label: 'I2: SUB', sub: 'R3 - R6 → R5', tone: 'inst' },
      MEM: { label: 'NOP', sub: 'Bubble #4', tone: 'bubble' },
      WB: { label: 'NOP', sub: 'Bubble #3 retires', tone: 'bubble' },
    },
    forwarding: [],
    stallReason: 'RAW Hazard (No Forwarding): I3 needs R5 from I2 (currently in EX). Inject NOP #5.',
    narrative: 'C9: I2 computes R5 in EX while I3 (ST) enters ID and stalls waiting for R5. NOP bubble #5 injected.',
  },
  {
    cycle: 10,
    rowCells: ['EMPTY', 'EMPTY', 'MEM', 'STALL_ID'],
    stageOccupancy: {
      IF: { label: '—', sub: 'drained', tone: 'idle' },
      ID: { label: 'I3: ST', sub: 'STALL #6 (wait R5)', tone: 'stall' },
      EX: { label: 'NOP', sub: 'Bubble #5', tone: 'bubble' },
      MEM: { label: 'I2: SUB', sub: 'Idle MEM pass', tone: 'inst' },
      WB: { label: 'NOP', sub: 'Bubble #4 retires', tone: 'bubble' },
    },
    forwarding: [],
    stallReason: 'RAW Hazard (No Forwarding): I2 is in MEM; R5 not in RF yet. Inject NOP #6.',
    narrative: 'C10: I3 stalls a second cycle while I2 carries R5 through MEM. NOP bubble #6 injected.',
  },
  {
    cycle: 11,
    rowCells: ['EMPTY', 'EMPTY', 'WB', 'ID'],
    stageOccupancy: {
      IF: { label: '—', sub: 'drained', tone: 'idle' },
      ID: { label: 'I3: ST', sub: 'Read R7, R5 (2nd ½)', tone: 'inst' },
      EX: { label: 'NOP', sub: 'Bubble #6', tone: 'bubble' },
      MEM: { label: 'NOP', sub: 'Bubble #5', tone: 'bubble' },
      WB: { label: 'I2: SUB', sub: 'Write R5 (1st ½)', tone: 'inst' },
    },
    forwarding: [],
    rfBypass: { reg: 'R5', producerId: 'I2', consumerId: 'I3' },
    narrative: 'C11: I2 writes R5 in 1st half of WB; I3 reads fresh R5 in 2nd half of ID.',
  },
  {
    cycle: 12,
    rowCells: ['EMPTY', 'EMPTY', 'EMPTY', 'EX'],
    stageOccupancy: {
      IF: { label: '—', sub: 'drained', tone: 'idle' },
      ID: { label: '—', sub: 'drained', tone: 'idle' },
      EX: { label: 'I3: ST', sub: 'Addr = R7 + 0', tone: 'inst' },
      MEM: { label: 'NOP', sub: 'Bubble #6', tone: 'bubble' },
      WB: { label: 'NOP', sub: 'Bubble #5 retires', tone: 'bubble' },
    },
    forwarding: [],
    narrative: 'C12: I3 computes store address [R7] in EX as the last bubbles drain.',
  },
  {
    cycle: 13,
    rowCells: ['EMPTY', 'EMPTY', 'EMPTY', 'MEM'],
    stageOccupancy: {
      IF: { label: '—', sub: 'drained', tone: 'idle' },
      ID: { label: '—', sub: 'drained', tone: 'idle' },
      EX: { label: '—', sub: 'drained', tone: 'idle' },
      MEM: { label: 'I3: ST', sub: 'Write R5 → RAM[R7]', tone: 'inst' },
      WB: { label: 'NOP', sub: 'Bubble #6 retires', tone: 'bubble' },
    },
    forwarding: [],
    narrative: 'C13: I3 writes R5 into RAM[R7] in MEM.',
  },
  {
    cycle: 14,
    rowCells: ['EMPTY', 'EMPTY', 'EMPTY', 'WB'],
    stageOccupancy: {
      IF: { label: '—', sub: 'done', tone: 'idle' },
      ID: { label: '—', sub: 'done', tone: 'idle' },
      EX: { label: '—', sub: 'done', tone: 'idle' },
      MEM: { label: '—', sub: 'done', tone: 'idle' },
      WB: { label: 'I3: ST', sub: 'Retire', tone: 'inst' },
    },
    forwarding: [],
    narrative:
      'C14: Sequence finishes in 14 cycles with 6 NOP bubbles (steady-state CPI = 2.50) — 5 cycles slower than with forwarding enabled!',
  },
];

function getCellStyle(cell: CellKind): {
  label: string;
  bg: string;
  border: string;
  color: string;
} {
  switch (cell) {
    case 'IF':
      return { label: 'IF', bg: 'var(--accent-soft)', border: 'var(--accent-border)', color: 'var(--accent)' };
    case 'ID':
      return { label: 'ID', bg: 'var(--purple-soft)', border: 'var(--purple-border)', color: 'var(--purple)' };
    case 'EX':
      return { label: 'EX', bg: 'var(--ok-soft)', border: 'var(--ok-border)', color: 'var(--ok)' };
    case 'MEM':
      return { label: 'MEM', bg: 'var(--teal-soft)', border: 'var(--teal-border)', color: 'var(--teal)' };
    case 'WB':
      return { label: 'WB', bg: 'var(--bg-subtle)', border: 'var(--border-strong)', color: 'var(--text)' };
    case 'STALL_ID':
      return { label: 'STALL', bg: 'var(--danger-soft)', border: 'var(--danger-border)', color: 'var(--danger)' };
    case 'STALL_IF':
      return { label: 'HOLD', bg: 'var(--warn-soft)', border: 'var(--warn-border)', color: 'var(--warn)' };
    case 'BUBBLE':
      return { label: 'NOP', bg: 'var(--danger-soft)', border: 'var(--danger-border)', color: 'var(--danger)' };
    default:
      return { label: '', bg: 'transparent', border: 'transparent', color: 'transparent' };
  }
}

function DatapathStageSvg({ snapshot, forwardingOn }: { snapshot: CycleSnapshot; forwardingOn: boolean }) {
  // Coordinates for 5 stages and 4 inter-stage pipeline registers inside a 820x195 viewBox
  const stageX = [16, 178, 340, 502, 664];
  const stageW = 128;
  const stageY = 58;
  const stageH = 68;
  const latchX = [150, 312, 474, 636];
  const latchW = 22;
  const latchNames = ['IF/ID', 'ID/EX', 'EX/MEM', 'MEM/WB'];

  const hasExToEx = snapshot.forwarding.some((f) => f.fromStage === 'EX/MEM');
  const hasMemToEx = snapshot.forwarding.some((f) => f.fromStage === 'MEM/WB');
  const activeFwd = snapshot.forwarding[0];

  const toneColors = (tone: 'inst' | 'stall' | 'bubble' | 'idle') => {
    if (tone === 'stall') return { fill: 'var(--danger-soft)', stroke: 'var(--danger)', text: 'var(--danger)' };
    if (tone === 'bubble') return { fill: 'var(--warn-soft)', stroke: 'var(--warn)', text: 'var(--warn)' };
    if (tone === 'inst') return { fill: 'var(--accent-soft)', stroke: 'var(--accent)', text: 'var(--text)' };
    return { fill: 'var(--bg-subtle)', stroke: 'var(--border)', text: 'var(--text-faint)' };
  };

  return (
    <svg
      viewBox="0 0 808 196"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label={`5-stage hardware pipeline state at cycle ${snapshot.cycle}`}
    >
      <defs>
        <marker id="fwdArrowOk" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="fwdArrowPurple" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
        <marker id="fwdArrowMuted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--border-strong)" />
        </marker>
      </defs>

      {/* Passive forwarding wire outlines when Forwarding is ON */}
      {forwardingOn && (
        <>
          {/* EX/MEM -> EX bypass track (top arc) */}
          <path
            d={`M ${latchX[2] + latchW / 2} ${stageY - 4} L ${latchX[2] + latchW / 2} 28 L ${stageX[2] + 34} 28 L ${stageX[2] + 34} ${stageY - 3}`}
            fill="none"
            stroke={hasExToEx ? 'var(--ok)' : 'var(--border-strong)'}
            strokeWidth={hasExToEx ? 2.6 : 1.2}
            strokeDasharray={hasExToEx ? undefined : '4 3'}
            markerEnd={hasExToEx ? 'url(#fwdArrowOk)' : 'url(#fwdArrowMuted)'}
          />
          {/* MEM/WB -> EX bypass track (bottom arc) */}
          <path
            d={`M ${latchX[3] + latchW / 2} ${stageY + stageH + 4} L ${latchX[3] + latchW / 2} 166 L ${stageX[2] + 64} 166 L ${stageX[2] + 64} ${stageY + stageH + 3}`}
            fill="none"
            stroke={hasMemToEx ? 'var(--ok)' : 'var(--border-strong)'}
            strokeWidth={hasMemToEx ? 2.6 : 1.2}
            strokeDasharray={hasMemToEx ? undefined : '4 3'}
            markerEnd={hasMemToEx ? 'url(#fwdArrowOk)' : 'url(#fwdArrowMuted)'}
          />
        </>
      )}

      {/* Split-cycle Register File WB -> ID path when active */}
      {snapshot.rfBypass && (
        <>
          <path
            d={`M ${stageX[4] + stageW / 2} ${stageY + stageH + 4} L ${stageX[4] + stageW / 2} 168 L ${stageX[1] + stageW / 2} 168 L ${stageX[1] + stageW / 2} ${stageY + stageH + 3}`}
            fill="none"
            stroke="var(--purple)"
            strokeWidth="2.4"
            markerEnd="url(#fwdArrowPurple)"
          />
          <rect x="336" y="156" width="218" height="22" rx="11" fill="var(--purple-soft)" stroke="var(--purple)" />
          <text x="445" y="171" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
            Split-Cycle RF: WB(½) → ID(½) ({snapshot.rfBypass.reg})
          </text>
        </>
      )}

      {/* Active Forwarding Label Badge */}
      {hasExToEx && activeFwd && (
        <>
          <rect x="366" y="12" width="140" height="22" rx="11" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
          <text x="436" y="27" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
            ⚡ {activeFwd.label}
          </text>
        </>
      )}
      {hasMemToEx && activeFwd && (
        <>
          <rect x="448" y="155" width="150" height="22" rx="11" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
          <text x="523" y="170" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
            ⚡ {activeFwd.label}
          </text>
        </>
      )}

      {/* Stage Boxes */}
      {STAGES.map((st, idx) => {
        const occ = snapshot.stageOccupancy[st];
        const c = toneColors(occ.tone);
        const x = stageX[idx];
        return (
          <g key={st}>
            <rect
              x={x}
              y={stageY}
              width={stageW}
              height={stageH}
              rx="8"
              fill={c.fill}
              stroke={c.stroke}
              strokeWidth={occ.tone === 'idle' ? 1 : 1.75}
            />
            <text x={x + stageW / 2} y={stageY + 18} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text-muted)">
              {st} STAGE
            </text>
            <text
              x={x + stageW / 2}
              y={stageY + 39}
              textAnchor="middle"
              fontSize="12.5"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={c.text}
            >
              {occ.label}
            </text>
            <text x={x + stageW / 2} y={stageY + 56} textAnchor="middle" fontSize="9.8" fill="var(--text-secondary)">
              {occ.sub}
            </text>
          </g>
        );
      })}

      {/* Pipeline Registers (Latches) */}
      {latchX.map((lx, idx) => {
        const isFrozen = Boolean(snapshot.stallReason) && idx === 0;
        const isInjectingBubble = Boolean(snapshot.stallReason) && idx === 1;
        const isFwdSource =
          (idx === 2 && hasExToEx) || (idx === 3 && hasMemToEx);
        const stroke = isFwdSource
          ? 'var(--ok)'
          : isFrozen || isInjectingBubble
          ? 'var(--danger)'
          : 'var(--border-strong)';
        const fill = isFwdSource
          ? 'var(--ok-soft)'
          : isFrozen || isInjectingBubble
          ? 'var(--danger-soft)'
          : 'var(--bg-elevated)';

        return (
          <g key={latchNames[idx]}>
            <rect x={lx} y={stageY - 4} width={latchW} height={stageH + 8} rx="4" fill={fill} stroke={stroke} strokeWidth={isFwdSource || isFrozen ? 1.8 : 1.2} />
            <text
              x={lx + latchW / 2}
              y={stageY + stageH / 2 + 3}
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={isFwdSource ? 'var(--ok)' : isFrozen || isInjectingBubble ? 'var(--danger)' : 'var(--text-muted)'}
              transform={`rotate(-90 ${lx + latchW / 2} ${stageY + stageH / 2 + 3})`}
            >
              {latchNames[idx]}
            </text>
          </g>
        );
      })}

      {/* Static legend when forwarding is ON but not firing on this cycle */}
      {forwardingOn && !hasExToEx && !hasMemToEx && (
        <text x="404" y="18" textAnchor="middle" fontSize="10" fill="var(--text-faint)">
          Bypass paths wired (EX/MEM → EX &amp; MEM/WB → EX) — step to C5, C6, or C7 to watch live forwarding!
        </text>
      )}
      {!forwardingOn && !snapshot.rfBypass && (
        <text x="404" y="18" textAnchor="middle" fontSize="10" fill="var(--danger)">
          Forwarding DISABLED — Hazard unit stalls ID until producer writes Register File in WB
        </text>
      )}
    </svg>
  );
}

export function PipelineHazardLab() {
  const { reducedMotion } = useSlidePlayback();
  const [forwardingOn, setForwardingOn] = useState(true);
  const [cycleIdx, setCycleIdx] = useState(0); // Start at Cycle 1 so the pipeline fills naturally
  const [playing, setPlaying] = useState(false);

  const trace = forwardingOn ? TRACE_FWD_ON : TRACE_FWD_OFF;
  const safeIdx = Math.min(cycleIdx, trace.length - 1);
  const snapshot = trace[safeIdx];

  useEffect(() => {
    if (!playing || reducedMotion) {
      if (reducedMotion && playing) setPlaying(false);
      return;
    }
    const timer = window.setInterval(() => {
      setCycleIdx((prev) => {
        if (prev >= trace.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1050);
    return () => window.clearInterval(timer);
  }, [playing, trace.length, reducedMotion]);

  const handleToggleForwarding = (nextVal: boolean) => {
    setPlaying(false);
    setForwardingOn(nextVal);
    const nextLen = (nextVal ? TRACE_FWD_ON : TRACE_FWD_OFF).length;
    setCycleIdx((prev) => Math.min(prev, nextLen - 1));
  };

  const metrics = useMemo(() => {
    const cyclesOn = TRACE_FWD_ON.length; // 9
    const cyclesOff = TRACE_FWD_OFF.length; // 14
    const bubblesOn = 1;
    const bubblesOff = 6;
    const steadyCpiOn = (1 + bubblesOn / 4).toFixed(2); // 1.25
    const steadyCpiOff = (1 + bubblesOff / 4).toFixed(2); // 2.50
    return { cyclesOn, cyclesOff, bubblesOn, bubblesOff, steadyCpiOn, steadyCpiOff };
  }, []);

  return (
    <CustomLab
      title="5-Stage Pipeline (IF/ID/EX/MEM/WB) & Forwarding Simulator"
      badge={forwardingOn ? 'Forwarding ON' : 'Forwarding OFF'}
      actions={
        <>
          <button
            type="button"
            className={`step-btn ${forwardingOn ? 'active' : ''}`}
            onClick={() => handleToggleForwarding(true)}
          >
            <Zap size={13} /> Forwarding ON
          </button>
          <button
            type="button"
            className={`step-btn ${!forwardingOn ? 'danger-active' : ''}`}
            onClick={() => handleToggleForwarding(false)}
          >
            <ShieldAlert size={13} /> Forwarding OFF
          </button>
          <button
            type="button"
            className="step-btn"
            disabled={safeIdx === 0}
            onClick={() => {
              setPlaying(false);
              setCycleIdx((i) => Math.max(0, i - 1));
            }}
          >
            <ChevronLeft size={14} />
          </button>
          <span className="slide-counter">
            C{snapshot.cycle} / C{trace.length}
          </span>
          <button
            type="button"
            className="step-btn primary"
            disabled={safeIdx === trace.length - 1}
            onClick={() => {
              setPlaying(false);
              setCycleIdx((i) => Math.min(trace.length - 1, i + 1));
            }}
          >
            Next <ChevronRight size={14} />
          </button>
          <button
            type="button"
            className={`step-btn ${playing ? 'danger-active' : ''}`}
            onClick={() => {
              if (reducedMotion) {
                setPlaying(false);
                setCycleIdx((i) => (i >= trace.length - 1 ? 0 : i + 1));
                return;
              }
              if (!playing && safeIdx === trace.length - 1) setCycleIdx(0);
              setPlaying((p) => !p);
            }}
            title={reducedMotion ? 'Auto-play disabled in reduced motion; steps forward one cycle' : undefined}
          >
            {playing ? <Square size={12} /> : <Play size={12} />}
            {reducedMotion ? 'Step' : playing ? 'Stop' : 'Play'}
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setPlaying(false);
              setCycleIdx(0);
            }}
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      {/* Hardware Datapath Snapshot */}
      <div className="panel-box" style={{ padding: '0.65rem 0.75rem' }}>
        <DatapathStageSvg snapshot={snapshot} forwardingOn={forwardingOn} />
      </div>

      {/* Live Cycle Explanation Banner */}
      <div
        className={`lab-banner ${
          snapshot.forwarding.length > 0
            ? 'lab-banner--ok'
            : snapshot.stallReason
            ? 'lab-banner--danger'
            : ''
        }`}
      >
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem', fontSize: '0.84rem', lineHeight: 1.5 }}>
          {snapshot.forwarding.length > 0 ? (
            <Zap size={16} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
          ) : snapshot.stallReason ? (
            <ShieldAlert size={16} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
          ) : (
            <CheckCircle2 size={16} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
          )}
          <div>
            <div>{snapshot.narrative}</div>
            {snapshot.stallReason && (
              <div className="mono" style={{ fontSize: '0.75rem', color: 'var(--danger)', marginTop: '0.2rem' }}>
                {snapshot.stallReason}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Space-Time Pipeline Execution Grid */}
      <div className="panel-box" style={{ padding: '0.7rem 0.8rem', overflowX: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.45rem', flexWrap: 'wrap', gap: '0.5rem' }}>
          <div className="panel-box-title" style={{ margin: 0 }}>
            Cycle-by-Cycle Space-Time Diagram (click any cycle header to inspect)
          </div>
          <div style={{ display: 'flex', gap: '0.55rem', fontSize: '0.72rem', color: 'var(--text-muted)', flexWrap: 'wrap' }}>
            <span><strong style={{ color: 'var(--ok)' }}>⚡</strong> Forwarding active</span>
            <span><strong style={{ color: 'var(--danger)' }}>STALL</strong> ID held (1 NOP injected into EX)</span>
            <span><strong style={{ color: 'var(--warn)' }}>HOLD</strong> IF frozen (waits for ID to advance)</span>
          </div>
        </div>

        <table
          style={{
            width: '100%',
            borderCollapse: 'separate',
            borderSpacing: '3px',
            fontSize: '0.75rem',
            minWidth: 640,
          }}
        >
          <thead>
            <tr>
              <th style={{ textAlign: 'left', padding: '0.25rem 0.4rem', color: 'var(--text-muted)', width: 165 }}>
                Instruction
              </th>
              {trace.map((snap, idx) => {
                const isCurrent = idx === safeIdx;
                return (
                  <th key={snap.cycle} style={{ padding: 0, textAlign: 'center' }}>
                    <button
                      type="button"
                      onClick={() => {
                        setPlaying(false);
                        setCycleIdx(idx);
                      }}
                      className="mono"
                      style={{
                        width: '100%',
                        padding: '0.25rem 0.2rem',
                        borderRadius: '4px',
                        border: `1px solid ${isCurrent ? 'var(--accent)' : 'var(--border)'}`,
                        background: isCurrent ? 'var(--accent)' : 'var(--bg-subtle)',
                        color: isCurrent ? '#ffffff' : 'var(--text-secondary)',
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                      }}
                    >
                      C{snap.cycle}
                    </button>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {INSTRUCTIONS.map((inst, rowIdx) => (
              <tr key={inst.id}>
                <td
                  className="mono"
                  title={inst.note}
                  style={{
                    padding: '0.32rem 0.45rem',
                    fontWeight: 600,
                    color: 'var(--text)',
                    background: 'var(--bg-subtle)',
                    borderRadius: '4px',
                    whiteSpace: 'nowrap',
                  }}
                >
                  <span style={{ color: 'var(--text-faint)', marginRight: '0.35rem' }}>{inst.id}</span>
                  {inst.asm}
                </td>
                {trace.map((snap, colIdx) => {
                  const cell = snap.rowCells[rowIdx];
                  const style = getCellStyle(cell);
                  const isCurrentCol = colIdx === safeIdx;
                  const isFwdTarget = snap.forwarding.some((f) => f.consumerId === inst.id && cell === 'EX');
                  return (
                    <td
                      key={snap.cycle}
                      onClick={() => {
                        setPlaying(false);
                        setCycleIdx(colIdx);
                      }}
                      style={{
                        textAlign: 'center',
                        padding: '0.28rem 0.15rem',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        background: cell === 'EMPTY' ? (isCurrentCol ? 'var(--bg-subtle)' : 'transparent') : style.bg,
                        border: `1px solid ${isCurrentCol ? 'var(--accent)' : style.border}`,
                        color: style.color,
                        fontFamily: 'var(--font-mono)',
                        fontWeight: 700,
                        fontSize: '0.7rem',
                        boxShadow: isCurrentCol ? 'inset 0 0 0 1px var(--accent)' : undefined,
                      }}
                    >
                      {style.label}
                      {isFwdTarget ? '⚡' : ''}
                    </td>
                  );
                })}
              </tr>
            ))}

            {/* Explicit Injected NOP Bubbles Row */}
            <tr>
              <td
                className="mono"
                style={{
                  padding: '0.28rem 0.45rem',
                  color: 'var(--danger)',
                  background: 'var(--danger-soft)',
                  borderRadius: '4px',
                  fontSize: '0.72rem',
                  fontWeight: 600,
                }}
              >
                EX Stage Bubble
              </td>
              {trace.map((snap, colIdx) => {
                const hasExBubble = snap.stageOccupancy.EX.tone === 'bubble';
                const isCurrentCol = colIdx === safeIdx;
                return (
                  <td
                    key={snap.cycle}
                    onClick={() => {
                      setPlaying(false);
                      setCycleIdx(colIdx);
                    }}
                    style={{
                      textAlign: 'center',
                      padding: '0.24rem 0.1rem',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      background: hasExBubble ? 'var(--warn-soft)' : 'transparent',
                      border: `1px solid ${isCurrentCol ? 'var(--accent)' : hasExBubble ? 'var(--warn-border)' : 'transparent'}`,
                      color: hasExBubble ? 'var(--warn)' : 'var(--text-faint)',
                      fontFamily: 'var(--font-mono)',
                      fontWeight: 700,
                      fontSize: '0.68rem',
                    }}
                  >
                    {hasExBubble ? 'NOP' : '·'}
                  </td>
                );
              })}
            </tr>
          </tbody>
        </table>
      </div>

      {/* KPI Diff Strip: Forwarding ON vs OFF */}
      <div className="lab-grid-4">
        <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
          <div className="panel-box-title" style={{ marginBottom: '0.2rem' }}>Total Cycles</div>
          <div className="mono" style={{ fontSize: '1.1rem', fontWeight: 700, color: forwardingOn ? 'var(--ok)' : 'var(--danger)' }}>
            {forwardingOn ? metrics.cyclesOn : metrics.cyclesOff} cycles
          </div>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
            {forwardingOn
              ? `−${metrics.cyclesOff - metrics.cyclesOn} cycles vs. OFF (14)`
              : `+${metrics.cyclesOff - metrics.cyclesOn} cycles vs. ON (9)`}
          </div>
        </div>

        <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
          <div className="panel-box-title" style={{ marginBottom: '0.2rem' }}>Inserted NOP Bubbles</div>
          <div className="mono" style={{ fontSize: '1.1rem', fontWeight: 700, color: forwardingOn ? 'var(--warn)' : 'var(--danger)' }}>
            {forwardingOn ? metrics.bubblesOn : metrics.bubblesOff} bubble{forwardingOn ? '' : 's'}
          </div>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
            {forwardingOn ? 'Only Load-Use (LD → ADD)' : '2 stalls × 3 RAW chains'}
          </div>
        </div>

        <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
          <div className="panel-box-title" style={{ marginBottom: '0.2rem' }}>Steady-State CPI</div>
          <div className="mono" style={{ fontSize: '1.1rem', fontWeight: 700, color: forwardingOn ? 'var(--ok)' : 'var(--danger)' }}>
            {forwardingOn ? metrics.steadyCpiOn : metrics.steadyCpiOff}
          </div>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
            1 + ({forwardingOn ? metrics.bubblesOn : metrics.bubblesOff} stalls / 4 insts)
          </div>
        </div>

        <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
          <div className="panel-box-title" style={{ marginBottom: '0.2rem' }}>Forwarding Speedup</div>
          <div className="mono" style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--accent)' }}>
            1.56× / 2.00×
          </div>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
            Window (14/9) · Loop CPI (2.5/1.25)
          </div>
        </div>
      </div>

      <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)', lineHeight: 1.4, padding: '0 0.15rem' }}>
        <strong>Window Cycles vs. Steady-State CPI:</strong>{' '}
        Total window cycles include the fixed <code className="mono">k − 1 = 4</code> fill/drain cycles (
        <code className="mono">4 fill/drain + 4 insts + {forwardingOn ? metrics.bubblesOn : metrics.bubblesOff} stall{forwardingOn ? '' : 's'} = {forwardingOn ? metrics.cyclesOn : metrics.cyclesOff} cycles</code>
        ), whereas Steady-State CPI (<code className="mono">1 + stalls/inst = {forwardingOn ? metrics.steadyCpiOn : metrics.steadyCpiOff}</code>) measures long-running loop throughput as <code className="mono">N → ∞</code>.
      </div>
    </CustomLab>
  );
}
