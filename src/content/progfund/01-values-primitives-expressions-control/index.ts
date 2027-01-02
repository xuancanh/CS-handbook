import type { Module } from '@/types/content';
import { bitsIntsFloatsTopic } from './bitsIntsFloats';
import { expressionsAndControlTopic } from './expressionsAndControl';

export const pfModule01ValuesControl: Module = {
  id: '01-values-primitives-expressions-control',
  number: 1,
  title: 'Values, Primitives, Expressions & Control Flow',
  subtitle:
    'Bits, bytes, endianness, two’s-complement signed UB vs. wraparound, IEEE 754 floating-point rounding (0.1 + 0.2), short-circuit logic, half-open loop boundaries, and formal loop invariants.',
  prerequisites: 'None — completely self-contained starting chapter.',
  status: 'ready',
  topics: [bitsIntsFloatsTopic, expressionsAndControlTopic],
};
