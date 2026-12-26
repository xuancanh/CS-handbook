import type { Module } from '@/types/content';
import { formalLanguagesAndAutomataTopic } from './formalLanguagesAndAutomata';
import { cfgAndPredictiveParsingTopic } from './cfgAndPredictiveParsing';

export const compModule06GrammarsAutomata: Module = {
  id: 'comp-06-grammars-automata',
  number: 1,
  title: 'Formal Languages, Finite Automata & Context-Free Grammars',
  subtitle:
    'Chomsky hierarchy & Pumping Lemma delimiter limits, Deterministic vs. Nondeterministic Finite Automata (DFA/NFA), Thompson Regex-to-NFA construction, Rabin–Scott subset construction & Hopcroft minimization, Context-Free Grammars (CFGs), ambiguity & dangling-else resolution, FIRST/FOLLOW sets, LL(1) predictive parsing vs. Recursive Descent, and linear-time RE2/Rust regex engines defeating ReDoS.',
  prerequisites:
    'No prior Compilers chapters assumed; basic programming intuition (strings, recursion, graphs) suffices.',
  status: 'ready',
  topics: [formalLanguagesAndAutomataTopic, cfgAndPredictiveParsingTopic],
};
