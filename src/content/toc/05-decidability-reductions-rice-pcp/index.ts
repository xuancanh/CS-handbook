import type { Module } from '@/types/content';
import { decidabilityAndDiagonalizationTopic } from './decidabilityAndDiagonalization';
import { reductionsRicePcpTopic } from './reductionsRicePcp';

export const tocModule05DecidabilityRice: Module = {
  id: '05-decidability-reductions-rice-pcp',
  number: 5,
  title: 'Decidability, Reductions, Rice’s Theorem & PCP',
  subtitle:
    'Decidable (A_DFA, E_DFA, A_CFG) vs. Turing-recognizable (RE) vs. co-RE, Cantor diagonalization, A_TM and the Halting Problem, mapping reductions (<=_m), Rice’s Theorem and its syntactic boundaries, Post’s Correspondence Problem (PCP), and Linux eBPF / static-analyzer undecidability limits.',
  prerequisites:
    'Chapters 1–4 (Formal Languages, DFA/NFA, CFGs/PDAs, Turing Machines, and the Chomsky Hierarchy).',
  status: 'ready',
  topics: [
    decidabilityAndDiagonalizationTopic,
    reductionsRicePcpTopic,
  ],
};
