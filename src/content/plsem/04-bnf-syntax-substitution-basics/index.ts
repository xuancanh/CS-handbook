import type { Module } from '@/types/content';
import { syntaxBnfAndInductiveJudgmentsTopic } from './syntaxBnfAndInductiveJudgments';
import { variablesScopeAlphaAndSubstitutionTopic } from './variablesScopeAlphaAndSubstitution';

export const plsemModule04BnfSubstitution: Module = {
  id: 'plsem-04-bnf-substitution',
  number: 1,
  title: 'Syntax, Backus–Naur Form (BNF), Inductive Judgments & Substitution',
  subtitle:
    'Concrete strings vs. Abstract Syntax Trees (ASTs), Backus–Naur Form (BNF) ambiguity, structural induction and inference rules, syntax vs. semantic errors (1 + true), Free vs. Bound Variables FV(e), Lexical vs. Dynamic Scope, α-Equivalence, Capture-Avoiding Substitution, De Bruijn Indices, and Macro Hygiene.',
  prerequisites:
    'None — foundational Programming Language (PL) Semantics chapter. Basic comfort writing expressions and functions in any language is sufficient.',
  status: 'ready',
  topics: [syntaxBnfAndInductiveJudgmentsTopic, variablesScopeAlphaAndSubstitutionTopic],
};
