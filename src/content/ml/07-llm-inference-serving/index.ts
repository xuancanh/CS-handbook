import type { Module } from '@/types/content';
import { continuousBatchingAndPagedAttentionTopic } from './continuousBatchingAndPagedAttention';
import { chunkedPrefillAndDisaggregationTopic } from './chunkedPrefillAndDisaggregation';

export const mlModule07LlmInferenceServing: Module = {
  id: '07-llm-inference-serving',
  number: 10,
  title: 'LLM Inference Engines — vLLM, PagedAttention & Disaggregated Serving',
  subtitle:
    'Static batching GPU bubbles, Orca iteration-level continuous batching, KV-cache fragmentation, vLLM PagedAttention (logical→physical block tables, Copy-on-Write sharing, Swap vs. Recompute preemption, gather-on-the-fly CUDA kernels), Sarathi-Serve Chunked Prefill, SLO Goodput, and 2024–2026 Disaggregated Prefill/Decode Serving over RDMA (DistServe, Splitwise, Mooncake, NVIDIA Dynamo).',
  prerequisites:
    'ML Chapters 3–9 (Transformers, Prefill GEMM vs. Decode GEMV, KV-cache memory formula, TTFT vs. TPOT/ITL, FlashAttention, Quantization, Cluster I/O/MLPerf SLOs, MoE & DeepSeek MLA). Every inference scheduling, PagedAttention, and disaggregation concept is defined from first principles.',
  status: 'ready',
  topics: [continuousBatchingAndPagedAttentionTopic, chunkedPrefillAndDisaggregationTopic],
};
