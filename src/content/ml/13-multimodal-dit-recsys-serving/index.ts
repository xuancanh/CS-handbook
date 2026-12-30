import type { Module } from '@/types/content';
import { vlmServingAndMultimodalEpdTopic } from './vlmServingAndMultimodalEpd';
import { ditVideoRecsysAndProdServingTopic } from './ditVideoRecsysAndProdServing';

export const mlModule13MultimodalDitRecsysServing: Module = {
  id: '13-multimodal-dit-recsys-serving',
  number: 12,
  title: 'Multimodal (VLM EPD), Diffusion/Video (DiT) & RecSys/Embedding Serving',
  subtitle:
    'Workload Roofline taxonomy (Text Decode vs. VLM vs. DiT vs. DLRM), M/G/1 queueing interference bounds, AnyRes/NaViT token explosion, 3-Tier Encode–Prefill–Decode (EPD) disaggregation over RDMA, FlashAttention-3 varlen unpadding, Multimodal Radix mm_hash caching, DiT 2× CFG + Ulysses/Ring/DistriFusion SP + TeaCache/FBCache + 3D VAE tiling, DLRM All-to-All skew, and heterogeneous L40S→H100/B200 fleet sizing & NCCL forensics.',
  prerequisites:
    'ML Chapters 3–11 (Prefill vs. Decode Roofline, KV-Cache Math, FlashAttention-3, 3D/4D Collectives & Ring Attention, Cluster Profiling/Straggler Forensics, vLLM PagedAttention & Disaggregated Serving, RadixAttention Prefix Caching).',
  status: 'ready',
  topics: [vlmServingAndMultimodalEpdTopic, ditVideoRecsysAndProdServingTopic],
};
