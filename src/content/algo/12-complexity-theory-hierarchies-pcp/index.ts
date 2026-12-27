import type { Module } from '@/types/content';
import { turingMachinesHierarchiesAndSpaceTopic } from './turingMachinesHierarchiesAndSpace';
import { polynomialHierarchyBarriersPcpAndFineGrainedTopic } from './polynomialHierarchyBarriersPcpAndFineGrained';

export const algoModule12ComplexityTheory: Module = {
  id: 'algo-12-complexity-theory',
  number: 14,
  title: 'Complexity Theory: Hierarchies, Space Bounds, PH, IP/PCP & Fine-Grained Lower Bounds',
  subtitle:
    'Deterministic and Nondeterministic Turing Machines (DTM/NTM), TIME/SPACE inclusion chains, Time & Space Hierarchy diagonalization, Ladner’s NP-Intermediate theorem, Savitch’s Theorem (PSPACE = NPSPACE), TQBF completeness, Immerman–Szelepcsényi (NL = co-NL), Polynomial Hierarchy (PH) & Karp–Lipton, BPP & Sipser–Gács–Lautemann, the 3 Barriers (Relativization, Natural Proofs, Algebrization), Shamir’s IP = PSPACE, PCP Theorem & 7/8 MAX-3SAT hardness, #P & Toda’s Theorem, and Fine-Grained Complexity (ETH/SETH/3SUM/APSP).',
  prerequisites:
    'Chapter 12 (algo-10-np-ann) & Chapter 13 (algo-14-lp-rounding) — Polynomial Time (P), Nondeterministic Polynomial Time (NP), Cook–Levin Boolean Satisfiability (SAT), polynomial-time Karp reductions, and LP/SDP approximation algorithms.',
  status: 'ready',
  topics: [
    turingMachinesHierarchiesAndSpaceTopic,
    polynomialHierarchyBarriersPcpAndFineGrainedTopic,
  ],
};
