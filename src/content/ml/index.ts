import type { Subject } from '@/types/content';
import { mlModule01AutodiffOptimization } from './01-autodiff-optimization';
import { mlModule02TransformersKvCache } from './02-transformers-kv-cache';
import { mlModule03FlashAttentionKernels } from './03-flashattention-kernels';
import { mlModule04QuantizationNumerics } from './04-quantization-numerics';
import { mlModule05DistributedTraining } from './05-distributed-training';
import { mlModule06MoeFrontier } from './06-moe-frontier-architectures';
import { mlModule07LlmInferenceServing } from './07-llm-inference-serving';
import { mlModule08SpeculativeCaching } from './08-speculative-decoding-caching';
import { mlModule09PostTrainingReasoning } from './09-post-training-reasoning';
import { mlModule10AgenticInfraEvals } from './10-agentic-infra-evals';

export const mlSystemsForAiSubject: Subject = {
  id: 'ml-systems-for-ai',
  title: 'Machine Learning & Systems for AI',
  shortTitle: 'AI Systems',
  description:
    'Complete 10-chapter Graduate & Staff/Principal AI systems course: from tensors, autodiff & AdamW memory math through Transformer/RoPE/GQA/KV-cache Roofline, FlashAttention-1/2/3 & Triton/CUDA Graphs, FP8/FP4/AWQ/GPTQ/QLoRA quantization, 3D/4D distributed training (ZeRO/FSDP/Megatron/Ring Attention), Sparse MoE & DeepSeek MLA/SSMs, vLLM PagedAttention & Disaggregated Prefill/Decode, Speculative Decoding (EAGLE) & RadixAttention, RLHF/DPO/GRPO & Test-Time Compute, and Agentic Infrastructure, MCP, AI Security & Production Evals.',
  status: 'active',
  modules: [
    mlModule01AutodiffOptimization,
    mlModule02TransformersKvCache,
    mlModule03FlashAttentionKernels,
    mlModule04QuantizationNumerics,
    mlModule05DistributedTraining,
    mlModule06MoeFrontier,
    mlModule07LlmInferenceServing,
    mlModule08SpeculativeCaching,
    mlModule09PostTrainingReasoning,
    mlModule10AgenticInfraEvals,
  ],
};
