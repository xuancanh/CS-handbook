import type { Module } from '@/types/content';
import { encapsulationAndInvariantsTopic } from './encapsulationAndInvariants';
import { valuesEntitiesAndContractsTopic } from './valuesEntitiesAndContracts';

export const oodModule01EncapsulationValues: Module = {
  id: '01-objects-encapsulation-invariants-values',
  number: 1,
  title: 'Objects, Encapsulation, Invariants & Values',
  subtitle:
    'Encapsulation as an invariant-preserving boundary, atomic smart constructors, defensive aliasing safety, equality and hash contracts, and immutable Value Objects vs. identity-bearing Entities.',
  prerequisites:
    'Basic programming comfort with functions, structs/classes, and hash maps (no prior handbook chapters required).',
  status: 'ready',
  topics: [
    encapsulationAndInvariantsTopic,
    valuesEntitiesAndContractsTopic,
  ],
};
