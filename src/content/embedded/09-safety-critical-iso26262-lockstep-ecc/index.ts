import type { Module } from '@/types/content';
import { standardsLockstepAndEccTopic } from './standardsLockstepAndEcc';
import { safeLanguagesAndPostmortemsTopic } from './safeLanguagesAndPostmortems';

export const embModule09SafetyLockstep: Module = {
  id: '09-safety-critical-iso26262-lockstep-ecc',
  number: 9,
  title: 'Safety-Critical Systems: ISO 26262, Lockstep & ECC',
  subtitle:
    'ISO 26262 ASIL and DO-178C DAL safety standards, dual-core lockstep CPUs, SECDED ECC and background scrubbing, MISRA-C and Ferrocene Rust, plus Mars Pathfinder, Ariane 5, and Toyota ETCS-i postmortems.',
  prerequisites:
    'Chapter 6 & 8 (Priority inversion, watchdogs, memory protection units, and fault isolation).',
  status: 'ready',
  topics: [
    standardsLockstepAndEccTopic,
    safeLanguagesAndPostmortemsTopic,
  ],
};
