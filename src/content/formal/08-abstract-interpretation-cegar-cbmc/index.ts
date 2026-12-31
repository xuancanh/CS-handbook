import type { Module } from '@/types/content';
import { abstractInterpretationAndDomainsTopic } from './abstractInterpretationAndDomains';
import { cegarCbmcAndProductionVerificationTopic } from './cegarCbmcAndProductionVerification';

export const formalModule08AbstractInterpCegar: Module = {
  id: 'formal-08-abstract-interp-cbmc',
  number: 4,
  title: 'Abstract Interpretation, CEGAR & Bit-Precise Bounded Model Checking',
  subtitle:
    'Sound over-approximation vs. bug-finding, Cousot & Cousot (1977) Galois connections (α, γ), Knaster–Tarski fixed points & widening/narrowing (∇, Δ), non-relational vs. relational abstract domains (Signs, Intervals, Congruences, Octagons, Polyhedra), CEGAR predicate abstraction (SLAM/CPAchecker), bit-precise SSA unrolling (CBMC/Kani), Linux eBPF verifier tnum/bounds tracking, and AbstractInterpCegarLab.',
  prerequisites:
    'formal-04-logic-transitions (Ch 1: Transition Systems & Inductive Invariants), formal-01-temporal-tla (Ch 2: Safety vs. Liveness), and formal-02-alloy-mc (Ch 3: Bounded SAT Compilation & IC3/PDR Invariants).',
  status: 'ready',
  topics: [abstractInterpretationAndDomainsTopic, cegarCbmcAndProductionVerificationTopic],
};
