import type { Module } from '@/types/content';
import { booleanAlgebraCanonicalTopic } from './booleanAlgebraAndCanonicalForms';
import { kmapsQmCompletenessTopic } from './kmapsQmAndCompleteness';

export const dlModule02BooleanKmaps: Module = {
  id: '02-boolean-algebra-kmaps-minimization',
  number: 2,
  title: 'Boolean Algebra, K-Maps & Logic Minimization',
  subtitle:
    'Huntington axioms, duality & De Morgan bubble-pushing, canonical SOP/POS forms, 2–5 variable Karnaugh maps with don\'t-cares, Quine–McCluskey/Petrick/Espresso solvers, NAND/NOR universality, and modern AIG/e-graph synthesis.',
  prerequisites:
    'Chapter 1 (binary codes, CMOS inverting gates, and logic voltage levels).',
  status: 'ready',
  topics: [booleanAlgebraCanonicalTopic, kmapsQmCompletenessTopic],
};
