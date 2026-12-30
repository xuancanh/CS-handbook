import type { Module } from '@/types/content';
import { ragContextAndAgentRuntimeTopic } from './ragContextAndAgentRuntime';
import { aiSecurityAndProductionEvalsTopic } from './aiSecurityAndProductionEvals';

export const mlModule10AgenticInfraEvals: Module = {
  id: '10-agentic-infra-evals',
  number: 14,
  title: 'Agentic Infrastructure, RAG, Guardrails & Production Evals',
  subtitle:
    'Hybrid RAG (AST chunking, HNSW + BM25 + RRF + Cross-Encoder reranking), Lost-in-the-Middle & O(T²) context engineering, durable ReAct loops, Model Context Protocol (MCP), Firecracker/gVisor/Wasm sandboxes, Indirect Prompt Injection & CaMeL dual-LLM security, 3-tier CI/CD evals, calibrated LLM-as-a-Judge & OpenTelemetry observability.',
  prerequisites:
    'Chapters 1–13 (Classical ML & Statistical Learning/MLOps, Autodiff, Transformers, Self-Attention, KV-Cache Physics, Cluster Orchestration & Profiling, RadixAttention Prefix Caching, Constrained FSM Decoding, Serving Economics & TTFT/TPOT SLOs, Multimodal VLM EPD / DiT / RecSys Serving, RLHF/GRPO Post-Training & Test-Time Compute).',
  status: 'ready',
  topics: [
    ragContextAndAgentRuntimeTopic,
    aiSecurityAndProductionEvalsTopic,
  ],
};
