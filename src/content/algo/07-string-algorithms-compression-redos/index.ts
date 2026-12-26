import type { Module } from '@/types/content';
import { stringMatchingAndSuffixIndexingTopic } from './stringMatchingAndSuffixIndexing';
import { compressionAndRegexAutomataTopic } from './compressionAndRegexAutomata';

export const algoModule07StringsComp: Module = {
  id: 'algo-07-strings-compression',
  number: 8,
  title: 'String Matching, Suffix Arrays, Compression (zstd) & ReDoS',
  subtitle:
    'Knuth–Morris–Pratt (KMP) prefix borders and Z-algorithm linear matching, Aho–Corasick multi-pattern failure and output links, O(n) Suffix Array Induced Sorting (SA-IS) with Kasai LCP, minimal Finite-State Transducers (FST), LZ77 and Finite-State Entropy (FSE / ANS) inside zstd, and O(2^n) ReDoS backtracking vs. O(n |P|) Thompson/RE2 automata.',
  prerequisites:
    'Chapter 2 (algo-01-amortized: Amortized potential analysis and loop invariants) & Chapter 4 (algo-03-dp: Dynamic programming state tables and prefix recurrence invariants).',
  status: 'ready',
  topics: [stringMatchingAndSuffixIndexingTopic, compressionAndRegexAutomataTopic],
};
