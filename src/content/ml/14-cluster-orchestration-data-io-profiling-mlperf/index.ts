import type { Module } from '@/types/content';
import { dataIoCheckpointingAndOrchestrationTopic } from './dataIoCheckpointingAndOrchestration';
import { stragglersProfilingAndMlperfTopic } from './stragglersProfilingAndMlperf';

export const mlModule14ClusterIoProfilingMlperf: Module = {
  id: '14-cluster-orchestration-data-io-profiling-mlperf',
  number: 8,
  title: 'AI Cluster Orchestration, Data/Checkpoint I/O, GPU Profiling & MLPerf Benchmarking',
  subtitle:
    'Storage-to-HBM I/O Roofline, gang-scheduling vs. elastic queuing, Young–Daly checkpoint-restart Markov math & MFU_effective Goodput, WebDataset/MDS/Lance compaction, DALI & Ray Data, fork()+CUDA deadlocks, GPUDirect Storage cuFile, PyTorch DCP sharded async saves & zero-copy safetensors mmap, Slurm vs. Kubernetes Kueue/Volcano topology-aware rack affinity, straggler amplification, XID/ECC row-remapping, PyTorch Kineto/nsys/ncu profiling, DCGM quarantine, MLPerf parity/gaming traps, and 1,000-GPU Lustre/NVMe sizing.',
  prerequisites:
    'ML Chapters 3–7 (Tensors, Autodiff, AdamW 16 B/param state, Transformers & KV-Cache Roofline, FlashAttention & CUDA/Triton kernels, FP8/FP4 quantization, 3D/4D Distributed Training, NCCL collectives, and async checkpointing intuition).',
  status: 'ready',
  topics: [
    dataIoCheckpointingAndOrchestrationTopic,
    stragglersProfilingAndMlperfTopic,
  ],
};
