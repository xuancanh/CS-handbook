import type { Module } from '@/types/content';
import { alphabetsAndDfaTopic } from './alphabetsAndDfa';
import { nfaAndSubsetConstructionTopic } from './nfaAndSubsetConstruction';
import { kleeneClosureAndPacketFiltersTopic } from './kleeneClosureAndPacketFilters';

export const tocModule01RegularDfaNfa: Module = {
  id: '01-languages-dfa-nfa-regex',
  number: 1,
  title: 'Formal Languages, DFAs, NFAs & Regex',
  subtitle:
    'Alphabets Σ* and formal languages, 5-tuple DFAs traced on binary strings, nondeterminism and ε-closures, Rabin–Scott 2^Q subset construction with exact 2^k blowup, Kleene equivalence (DFA ≡ NFA ≡ Regex), closure properties, and table-driven packet filters.',
  prerequisites: 'Basic discrete math (sets, powersets, functions, and mathematical induction).',
  status: 'ready',
  topics: [
    alphabetsAndDfaTopic,
    nfaAndSubsetConstructionTopic,
    kleeneClosureAndPacketFiltersTopic,
  ],
};
