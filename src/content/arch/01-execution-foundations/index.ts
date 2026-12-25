import type { Module } from '@/types/content';
import { dataRepresentationAndLogicTopic } from './dataRepresentationAndLogic';
import { storedProgramAndCycleTopic } from './storedProgramAndCycle';
import { performanceAndPowerWallTopic } from './performanceAndPowerWall';
import { isaRiscVsCiscTopic } from './isaRiscVsCisc';

export const archModule01Foundations: Module = {
  id: '01-execution-foundations',
  number: 1,
  title: 'How a Computer Executes Instructions',
  subtitle:
    'Start from binary, Two’s Complement, IEEE 754 floating point, and combinational/sequential logic gates: trace the stored-program Fetch–Decode–Execute cycle, master the Iron Law, Amdahl’s Law, and the Power Wall, and understand the ISA/ABI hardware–software contract.',
  prerequisites: 'Basic programming (variables, loops, functions) and binary/hexadecimal notation.',
  status: 'ready',
  topics: [
    dataRepresentationAndLogicTopic,
    storedProgramAndCycleTopic,
    performanceAndPowerWallTopic,
    isaRiscVsCiscTopic,
  ],
};
