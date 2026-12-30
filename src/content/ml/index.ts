import type { Subject } from '@/types/content';
import { mlModule11ClassicalMl } from './11-classical-ml-linear-trees-ensembles';
import { mlModule12StatLearningMlops } from './12-statistical-learning-generalization-mlops';
import { mlModule01AutodiffOptimization } from './01-autodiff-optimization';
import { mlModule02TransformersKvCache } from './02-transformers-kv-cache';
import { mlModule03FlashAttentionKernels } from './03-flashattention-kernels';
import { mlModule04QuantizationNumerics } from './04-quantization-numerics';
import { mlModule05DistributedTraining } from './05-distributed-training';
import { mlModule14ClusterIoProfilingMlperf } from './14-cluster-orchestration-data-io-profiling-mlperf';
import { mlModule06MoeFrontier } from './06-moe-frontier-architectures';
import { mlModule07LlmInferenceServing } from './07-llm-inference-serving';
import { mlModule08SpeculativeCaching } from './08-speculative-decoding-caching';
import { mlModule13MultimodalDitRecsysServing } from './13-multimodal-dit-recsys-serving';
import { mlModule09PostTrainingReasoning } from './09-post-training-reasoning';
import { mlModule10AgenticInfraEvals } from './10-agentic-infra-evals';

export const mlSystemsForAiSubject: Subject = {
  id: 'ml-systems-for-ai',
  title: 'Machine Learning & Systems for AI',
  shortTitle: 'AI Systems',
  description:
    'Complete 14-chapter Graduate & Staff/Principal ML & AI Systems course: from Classical ML (Regression, Regularization, Bias–Variance, Trees/Random Forests, XGBoost/LightGBM, SVMs, k-Means/PCA) & Statistical Learning Theory/MLOps (PAC/VC/Double Descent, PR-AUC/Calibration, ASOF Feature Stores, Drift) through Autodiff/AdamW, Transformer/GQA/KV-cache Roofline, FlashAttention-3 & Triton, FP8/FP4/AWQ, 3D/4D Training, Cluster Orchestration (Storage-to-HBM I/O, Young–Daly Goodput, DCP/safetensors, Slurm/Kueue, Kineto/nsys/ncu, DCGM/XID & MLPerf), MoE & DeepSeek MLA, vLLM PagedAttention & Disaggregated Serving, Speculative Decoding (EAGLE), Multimodal (VLM EPD) / DiT Video (TeaCache/xDiT) & Sparse RecSys (DLRM), RLHF/GRPO, and Agentic Infra/MCP/Evals.',
  status: 'active',
  modules: [
    { ...mlModule11ClassicalMl, number: 1 },
    { ...mlModule12StatLearningMlops, number: 2 },
    { ...mlModule01AutodiffOptimization, number: 3 },
    { ...mlModule02TransformersKvCache, number: 4 },
    { ...mlModule03FlashAttentionKernels, number: 5 },
    { ...mlModule04QuantizationNumerics, number: 6 },
    { ...mlModule05DistributedTraining, number: 7 },
    { ...mlModule14ClusterIoProfilingMlperf, number: 8 },
    { ...mlModule06MoeFrontier, number: 9 },
    { ...mlModule07LlmInferenceServing, number: 10 },
    { ...mlModule08SpeculativeCaching, number: 11 },
    { ...mlModule13MultimodalDitRecsysServing, number: 12 },
    { ...mlModule09PostTrainingReasoning, number: 13 },
    { ...mlModule10AgenticInfraEvals, number: 14 },
  ],
};
