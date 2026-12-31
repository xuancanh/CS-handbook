import type { Module } from '@/types/content';
import { arrowIpcFlightAdbcTopic } from './arrowIpcFlightAdbc';
import { multimodalAiPipelinesTopic } from './multimodalAiPipelines';
import { asofFeatureOpsAndRagTopic } from './asofFeatureOpsAndRag';

export const dataengModule08ArrowMultimodalAi: Module = {
  id: '08-arrow-multimodal-ai-feature-ops',
  number: 8,
  title: 'Zero-Copy Arrow Stack, Multimodal AI Pipelines & Feature Ops',
  subtitle:
    'Eliminating the O(N) JDBC/Pickle serialization copy tax with 64-byte-aligned Apache Arrow IPC buffers, C Data Interface FFI, Arrow Flight parallel gRPC streams & ADBC, heterogeneous CPU+GPU streaming pipelines in Ray Data & Daft, Point-in-Time ASOF feature joins preventing leakage & training-serving skew, and content-hashed incremental RAG refresh DAGs.',
  prerequisites:
    'Chapters 2, 4, 5, and 7 (Parquet Internals, Vectorized Compute, Streaming Watermarks, Orchestration).',
  status: 'ready',
  topics: [
    arrowIpcFlightAdbcTopic,
    multimodalAiPipelinesTopic,
    asofFeatureOpsAndRagTopic,
  ],
};
