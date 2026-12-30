import type { Module } from '@/types/content';
import { speculativeDecodingTopic } from './speculativeDecoding';
import { prefixCachingAndServingEconomicsTopic } from './prefixCachingAndServingEconomics';

export const mlModule08SpeculativeCaching: Module = {
  id: '08-speculative-decoding-caching',
  number: 11,
  title: 'Speculative Decoding, Prefix Caching & Serving Economics',
  subtitle:
    'Draft-Then-Verify speculative execution, exact Modified Rejection Sampling proof, expected speedup & batch-size Roofline crossover, SpecInfer tree attention masks, Medusa / EAGLE-1-2-3 / DeepSeek MTP / Prompt-Lookup, SGLang RadixAttention & tiered KV offloading, XGrammar <40 µs structured decoding, and Goodput $/1M-token serving economics.',
  prerequisites:
    'ML Chapters 3–10 (autoregressive decode, HBM bandwidth-bound GEMV vs. compute-bound GEMM, PagedAttention KV blocks, Continuous Batching, TTFT/TPOT/Goodput). Every speculative decoding, rejection sampling, RadixAttention, and FSM constrained decoding mechanism is built from first principles.',
  status: 'ready',
  topics: [speculativeDecodingTopic, prefixCachingAndServingEconomicsTopic],
};
