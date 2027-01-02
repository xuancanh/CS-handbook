import type { Module } from '@/types/content';
import { pumpingLemmaAndLimitsTopic } from './pumpingLemmaAndLimits';
import { myhillNerodeAndHopcroftTopic } from './myhillNerodeAndHopcroft';
import { buchiAutomataAndLtlTopic } from './buchiAutomataAndLtl';

export const tocModule02MyhillBuchi: Module = {
  id: '02-myhill-nerode-minimization-buchi',
  number: 2,
  title: 'Myhill–Nerode, Minimization & Büchi Automata',
  subtitle:
    'The Regular Pumping Lemma as an adversarial game (plus why its converse fails!), exact Myhill–Nerode equivalence classes, canonical minimal DFAs with Hopcroft O(n log n) partition refinement, and ω-regular Büchi automata for LTL model checking.',
  prerequisites: 'Chapter 1 (DFAs, NFAs, Rabin–Scott subset construction, and regular closure properties).',
  status: 'ready',
  topics: [
    pumpingLemmaAndLimitsTopic,
    myhillNerodeAndHopcroftTopic,
    buchiAutomataAndLtlTopic,
  ],
};
