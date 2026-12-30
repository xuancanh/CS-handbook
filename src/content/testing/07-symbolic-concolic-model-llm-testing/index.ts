import type { Module } from '@/types/content';
import { symbolicConcolicAndCfgDataFlowTopic } from './symbolicConcolicAndCfgDataFlow';
import { modelSnapshotLlmAndFlakeInfraTopic } from './modelSnapshotLlmAndFlakeInfra';

export const testingModule07SymbolicModelLlm: Module = {
  id: 'testing-07-symbolic-model-llm',
  number: 5,
  title: 'Symbolic / Concolic Execution, Model-Based, ML/LLM Testing & Flaky Infrastructure',
  subtitle:
    'Solve magic-constant guards via SMT path constraints, trace CFG Prime-Path and DU-pair (All-Defs / All-Uses) subsumption, compare classic KLEE vs. concolic DART/CUTE/SymCC and Rust Kani/MIRI, build Model-Based Testing (MBT) state machines and canonical golden snapshots, evaluate stochastic data pipelines & LLMs with calibrated rubric judges, control CI flake amplification with quarantine SLAs, and explore SymbolicModelTestingLab.',
  prerequisites:
    'testing-02-pbt-fuzzing (Property-Based Testing, Coverage-Guided Fuzzing & Sanitizers) and testing-01-pyramids (Structural Coverage & Mutation Testing).',
  status: 'ready',
  topics: [symbolicConcolicAndCfgDataFlowTopic, modelSnapshotLlmAndFlakeInfraTopic],
};
