import type { Module } from '@/types/content';
import { lexingAndParsingTopic } from './lexingAndParsing';
import { cstRecoveryTypesAndLoweringTopic } from './cstRecoveryTypesAndLowering';

export const compModule01Frontend: Module = {
  id: 'comp-01-frontend',
  number: 2,
  title: 'Lexing, Parsing & Typed AST Lowering',
  subtitle:
    'Zero-copy UTF-8 scanners and SWAR/SIMD string matching, LL(k) Recursive Descent + Pratt Top-Down Operator Precedence vs. LR(1)/LALR(1) shift-reduce tables, panic-mode recovery & Rowan lossless CSTs, CST → AST/HIR desugaring (bridging to Ch 3 Semantic Analysis), and lowering ASTs to Typed IR + Control-Flow Graphs (CFGs).',
  prerequisites:
    'comp-06-grammars-automata (Chapter 1: Formal Languages, Finite Automata & Context-Free Grammars) and basic data structures (trees, hash tables).',
  status: 'ready',
  topics: [lexingAndParsingTopic, cstRecoveryTypesAndLoweringTopic],
};
