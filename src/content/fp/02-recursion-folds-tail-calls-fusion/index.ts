import type { Module } from '@/types/content';
import { recursionAndFoldsTopic } from './recursionAndFolds';
import { unfoldsAndFusionTopic } from './unfoldsAndFusion';

export const fpModule02FoldsFusion: Module = {
  id: '02-recursion-folds-tail-calls-fusion',
  number: 2,
  title: 'Recursion, Folds, Tail Calls & Fusion',
  subtitle:
    'Structural recursion over algebraic lists, foldr vs. lazy foldl vs. strict foldl\' stack-overflow cliffs, tail-call accumulators, unfolds (anamorphisms), and map/filter deforestation and foldr/build fusion laws.',
  prerequisites: 'Chapter 1 (pure functions, higher-order functions, equational substitution).',
  status: 'ready',
  topics: [recursionAndFoldsTopic, unfoldsAndFusionTopic],
};
