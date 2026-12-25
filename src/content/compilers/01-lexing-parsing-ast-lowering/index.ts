import type { Module } from '@/types/content';
import { lexingAndParsingTopic } from './lexingAndParsing';
import { cstRecoveryTypesAndLoweringTopic } from './cstRecoveryTypesAndLowering';

export const compModule01Frontend: Module = {
  id: 'comp-01-frontend',
  number: 1,
  title: 'Lexing, Parsing & Typed AST Lowering',
  subtitle:
    'Zero-copy UTF-8 scanners and SWAR/SIMD string matching, LL(k) Recursive Descent + Pratt Top-Down Operator Precedence vs. LR(1)/LALR(1) shift-reduce tables, panic-mode recovery & Rowan lossless CSTs, Bidirectional / Hindley–Milner type inference, and lowering ASTs to Typed IR + Control-Flow Graphs (CFGs).',
  prerequisites:
    'Finite automata, context-free grammars, and basic data structures (trees, hash tables). No prior Compilers chapters assumed.',
  status: 'ready',
  topics: [lexingAndParsingTopic, cstRecoveryTypesAndLoweringTopic],
};
