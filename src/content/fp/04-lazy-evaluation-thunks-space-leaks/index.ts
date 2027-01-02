import type { Module } from '@/types/content';
import { graphReductionAndStreamsTopic } from './graphReductionAndStreams';
import { strictnessAndSpaceLeaksTopic } from './strictnessAndSpaceLeaks';

export const fpModule04LazinessSpaceLeaks: Module = {
  id: '04-lazy-evaluation-thunks-space-leaks',
  number: 4,
  title: 'Lazy Evaluation, Thunks & Space Leaks',
  subtitle:
    'Call-by-Need graph reduction, WHNF vs. Normal Form, infinite coinductive streams, strictness annotations (! / seq / deepseq), and diagnosing thunk space leaks in production.',
  prerequisites: 'Chapters 1–2 (purity, folds, foldl\' vs. lazy foldl).',
  status: 'ready',
  topics: [graphReductionAndStreamsTopic, strictnessAndSpaceLeaksTopic],
};
