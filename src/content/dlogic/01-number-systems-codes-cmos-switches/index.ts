import type { Module } from '@/types/content';
import { numberSystemsCodesTopic } from './numberSystemsAndCodes';
import { cmosSwitchesPowerTopic } from './cmosSwitchesAndPower';

export const dlModule01CodesCmos: Module = {
  id: '01-number-systems-codes-cmos-switches',
  number: 1,
  title: 'Number Systems, Binary Codes & CMOS Switches',
  subtitle:
    'Positional radix arithmetic, two\'s complement modular wraparound, BCD & unit-distance Gray codes, Qm.n fixed-point, nMOS/pMOS switches, CMOS NAND/NOR sizing, noise margins, and static/dynamic power with GAA SOTA.',
  prerequisites:
    'None — completely self-contained from basic algebra and voltage intuition.',
  status: 'ready',
  topics: [numberSystemsCodesTopic, cmosSwitchesPowerTopic],
};
