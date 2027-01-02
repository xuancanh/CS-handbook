import type { Module } from '@/types/content';
import { addersPrefixTopic } from './addersAndPrefixNetworks';
import { multipliersAluTopic } from './multipliersCompressorsAndAlu';

export const dlModule04ArithmeticCircuits: Module = {
  id: '04-arithmetic-circuits-prefix-adders-multipliers',
  number: 4,
  title: 'Arithmetic Circuits: Prefix Adders, Multipliers & ALU',
  subtitle:
    'Half/Full adders and ripple-carry bottleneck, Carry-Lookahead & associative prefix operator, Kogge–Stone vs. Brent–Kung vs. Han–Carlson/Ling trade-offs, 3:2 carry-save compressors & Wallace trees, signed Radix-4 Booth recoding, and ALU flags (Z, N, C, V).',
  prerequisites:
    'Chapters 1–3 (two\'s complement modular arithmetic, Boolean minimization, and gate delay models).',
  status: 'ready',
  topics: [addersPrefixTopic, multipliersAluTopic],
};
