import type { Module } from '@/types/content';
import { operationalSemanticsLambdaTopic } from './operationalSemanticsLambda';
import { scopingClosuresContinuationsTopic } from './scopingClosuresContinuations';

export const plsemModule01SemanticsClosures: Module = {
  id: 'plsem-01-semantics',
  number: 1,
  title: 'Operational Semantics, λ-Calculus, Scoping & Closures',
  subtitle:
    'Small-step vs. big-step operational semantics, λ-calculus (α-renaming, β-reduction, capture-avoiding substitution, and evaluation strategies), Lexical vs. Dynamic scoping, flat/linked Closures & Upvalues (Lua/Go/Rust heap escape), the CEK machine, and Proper Tail Calls / Continuation-Passing Style (CPS).',
  prerequisites:
    'Basic imperative programming (functions, recursion, call stacks, and heap vs. stack memory). Zero prior Programming Language (PL) semantics theory assumed.',
  status: 'ready',
  topics: [operationalSemanticsLambdaTopic, scopingClosuresContinuationsTopic],
};
