import type { Module } from '@/types/content';
import { enumerativeCountingAndPigeonholeTopic } from './enumerativeCountingAndPigeonhole';
import { inclusionExclusionAndGeneratingFunctionsTopic } from './inclusionExclusionAndGeneratingFunctions';

export const discreteModule04CombinatoricsGenFunc: Module = {
  id: 'discrete-04-combinatorics',
  number: 4,
  title: 'Combinatorics, Pigeonhole Principle & Generating Functions',
  subtitle:
    'Sum, Product, Division & Complement rules, Permutations/Combinations & Stars-and-Bars multisets, Pigeonhole Principle (Birthday Paradox hash collisions & lossless compression impossibility), Inclusion–Exclusion Principle (derangements & surjections), Ordinary & Exponential Generating Functions (Fibonacci & Catalan (1/(n+1))·C(2n,n) binary trees), plus CombinatoricsGenFuncLab.',
  prerequisites:
    'discrete-02-induction and discrete-03-sets-posets — Mathematical Induction, Contradiction proofs, set algebra, injections, surjections, and bijections.',
  status: 'ready',
  topics: [
    enumerativeCountingAndPigeonholeTopic,
    inclusionExclusionAndGeneratingFunctionsTopic,
  ],
};
