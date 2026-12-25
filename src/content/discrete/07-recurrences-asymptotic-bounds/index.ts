import type { Module } from '@/types/content';
import { asymptoticAnalysisAndLinearRecurrencesTopic } from './asymptoticAnalysisAndLinearRecurrences';
import { recursionTreesAndMasterTheoremTopic } from './recursionTreesAndMasterTheorem';

export const discreteModule07RecurrencesAsymptotics: Module = {
  id: 'discrete-07-recurrences',
  number: 7,
  title: 'Asymptotic Bounds, Linear Recurrences, Master Theorem & Akra–Bazzi',
  subtitle:
    'Big-O, Ω, Θ, o, and ω formal limits, Stirling’s factorial approximation & Ω(n log n) comparison-sorting lower bound, Characteristic-Polynomial Linear Homogeneous Recurrences (LHR) & O(log n) companion-matrix Fibonacci, Recursion-Tree unrolling & Substitution Inductive Hypothesis (IH) strengthening, Master Theorem (Cases 1–3, non-polynomial gaps & regularity), Akra–Bazzi integral intuition, plus RecurrenceTreeMasterLab.',
  prerequisites:
    'discrete-02-induction and discrete-04-combinatorics — Mathematical/Strong Induction, Geometric Summations, and Combinatorics / Generating Functions.',
  status: 'ready',
  topics: [
    asymptoticAnalysisAndLinearRecurrencesTopic,
    recursionTreesAndMasterTheoremTopic,
  ],
};
