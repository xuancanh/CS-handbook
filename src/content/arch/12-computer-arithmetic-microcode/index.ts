import type { Module } from '@/types/content';
import { integerMultipliersAndFixedPointTopic } from './integerMultipliersAndFixedPoint';
import { dividersFmaAndMicrocodeTopic } from './dividersFmaAndMicrocode';
import { subnormalsRasSotaAndTriageTopic } from './subnormalsRasSotaAndTriage';

export const archModule12ArithmeticMicrocode: Module = {
  id: '12-computer-arithmetic-microcode',
  number: 2,
  title: 'Computer Arithmetic Hardware & Microcoded Control Datapaths',
  subtitle:
    'Binary shift-and-add multipliers & restoring dividers, single-cycle combinational control signals, Q-format fixed-point vs. IEEE-754 precision contracts, Carry-Save 3:2 trees, Radix-4 Booth & Wallace/Dadda multipliers, SRT Radix-4 dividers & single-rounding Hardware FMA (GRS + LZA), hardwired FSM vs. MSROM sequencers, subnormal 100+ cycle assists vs. FTZ/DAZ, ECC/MCA RAS & Silent Data Corruption (SDC), OCP MXFP8/MXFP4 block-FP, field-patchable microcode, and perf assists.fp triage.',
  prerequisites:
    'Chapter 1 (Two’s Complement, IEEE 754 representation, Logic Gates, Single-Cycle Fetch–Decode–Execute Datapath & ISA/ABI basics).',
  status: 'ready',
  topics: [
    integerMultipliersAndFixedPointTopic,
    dividersFmaAndMicrocodeTopic,
    subnormalsRasSotaAndTriageTopic,
  ],
};
