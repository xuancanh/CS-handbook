import type { Module } from '@/types/content';
import { cfgsCnfAndParsingTopic } from './cfgsCnfAndParsing';
import { pdasAndCflLimitsTopic } from './pdasAndCflLimits';
import { parserDifferentialsAndRedosTopic } from './parserDifferentialsAndRedos';

export const tocModule03CfgPdaRedos: Module = {
  id: '03-cfg-pda-parsing-redos',
  number: 3,
  title: 'CFGs, PDAs, CYK/Earley Parsing & ReDoS',
  subtitle:
    'Context-Free Grammars, ambiguity, Chomsky Normal Form, CYK O(n³) and Earley parsing, Deterministic vs. Nondeterministic PDAs (DCFL ⊊ CFL), CFL Pumping & Ogden’s Lemmas, Parikh’s Theorem, undecidable CFG ambiguity, and parser differentials / PCRE backreference ReDoS traps.',
  prerequisites: 'Chapters 1–2 (regular languages, DFAs/NFAs, Pumping Lemma, and closure properties).',
  status: 'ready',
  topics: [
    cfgsCnfAndParsingTopic,
    pdasAndCflLimitsTopic,
    parserDifferentialsAndRedosTopic,
  ],
};
