import type { Module } from '@/types/content';
import { operationalSemanticsLambdaTopic } from './operationalSemanticsLambda';
import { scopingClosuresContinuationsTopic } from './scopingClosuresContinuations';

export const plsemModule01SemanticsClosures: Module = {
  id: 'plsem-01-semantics',
  number: 2,
  title: 'Operational Semantics, λ-Calculus, Scoping & Closures',
  subtitle:
    'Small-step vs. big-step operational semantics, λ-calculus (α-renaming, β-reduction, capture-avoiding substitution, and evaluation strategies), Lexical vs. Dynamic scoping, flat/linked Closures & Upvalues (Lua/Go/Rust heap escape), the CEK machine, and Proper Tail Calls / Continuation-Passing Style (CPS).',
  prerequisites:
    'Chapter 1: Syntax, Backus–Naur Form (BNF), Inductive Judgments & Substitution (plsem-04-bnf-substitution). Assumes familiarity with ASTs, structural induction, free/bound variables, and α-equivalence.',
  status: 'ready',
  topics: [operationalSemanticsLambdaTopic, scopingClosuresContinuationsTopic],
};
