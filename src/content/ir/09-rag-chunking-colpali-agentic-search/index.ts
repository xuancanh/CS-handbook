import type { Module } from '@/types/content';
import { ragChunkingAndLearnedSparseTopic } from './ragChunkingAndLearnedSparse';
import { multimodalColpaliAgenticAndEvalTopic } from './multimodalColpaliAgenticAndEval';

export const irModule09RagAgentic: Module = {
  id: 'ir-09-rag-agentic',
  number: 9,
  title: 'RAG Architectures, Chunking, Multimodal Retrieval & Agentic Search (2024–2026)',
  subtitle:
    'Diagnose why single-shot top-k search fails complex LLM grounding (recall deficits vs. Lost-in-the-Middle dilution), enforce faithfulness & citation-grounding invariants, master Late Chunking and Anthropic Contextual Retrieval, scale learned sparse (SPLADE++, BGE-M3) and multi-vector late interaction (PLAID, MUVERA, MRL + binary rescoring), index charts OCR-free with ColPali VLM patches, orchestrate bounded IRCoT/FLARE agentic loops with PoisonedRAG/prompt-injection defenses, and size end-to-end cascades via RAGAS.',
  prerequisites:
    'ir-08-corpus-stats-ql and ir-03-hybrid-eval (Statistical Language Models & RM3, Hybrid BM25+HNSW RRF, ColBERT MaxSim, Cross-Encoders & Ranking Evaluation).',
  status: 'ready',
  topics: [ragChunkingAndLearnedSparseTopic, multimodalColpaliAgenticAndEvalTopic],
};
