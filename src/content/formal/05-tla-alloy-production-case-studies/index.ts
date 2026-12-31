import type { Module } from '@/types/content';
import { safetyAndConsensusCaseStudiesTopic } from './safetyAndConsensusCaseStudies';
import { cloudSecurityAndLightweightFormalTopic } from './cloudSecurityAndLightweightFormal';

export const formalModule05ProdCaseStudies: Module = {
  id: 'formal-05-prod-cases',
  number: 8,
  title: 'Production Formal Methods: Consensus, Locks & Cloud Security Case Studies',
  subtitle:
    'End-to-end Staff and Principal verification case studies: Distributed Lock GC pauses with monotonic Fencing Tokens, Raft Leader Read Leases vs. bounded clock skew, Two-Phase Commit (2PC) coordinator-crash blocking in TLA+, Alloy IAM role cycles vs. AWS Zelkova SMT policy diffing, industry ROI (AWS CACM 2015, P, Ivy, Rust Stateright), and FormalProductionCaseLab.',
  prerequisites:
    'formal-04-logic-transitions (Ch 1), formal-01-temporal-tla (Ch 2), formal-02-alloy-mc (Ch 3), formal-08-abstract-interp-cbmc (Ch 4), formal-03-smt-z3 (Ch 5), formal-06-sep-logic-iris (Ch 6), and formal-07-itp-lean-rocq (Ch 7) — Logic & transition invariants, TLA+ & TLC, Alloy & IC3/PDR, Abstract Interpretation/CEGAR/Kani, SMT/Z3, Separation Logic/Iris, and Interactive Theorem Proving.',
  status: 'ready',
  topics: [safetyAndConsensusCaseStudiesTopic, cloudSecurityAndLightweightFormalTopic],
};
