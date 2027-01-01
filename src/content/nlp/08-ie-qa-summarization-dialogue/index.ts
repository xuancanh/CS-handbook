import type { Module } from '@/types/content';
import { ieRelationEventExtractionTopic } from './ieRelationEventExtraction';
import { qaKnowledgeGraphGroundingTopic } from './qaKnowledgeGraphGrounding';
import { summarizationFactualityNliTopic } from './summarizationFactualityNli';
import { dialogueStateGroundingTopic } from './dialogueStateGrounding';

export const nlpModule08IeQaDialogue: Module = {
  id: '08-ie-qa-summarization-dialogue',
  number: 8,
  title: 'IE, QA, Summarization Factuality & Dialogue Systems',
  subtitle:
    'Relation & event extraction, extractive span-prediction vs. abstractive QA, knowledge-graph grounding & schema linking, ROUGE vs. BERTScore vs. NLI-based entailment evaluators (SummaC, FActScore), and task-oriented dialogue state tracking (DST) & conversational grounding.',
  prerequisites:
    'Chapters 4, 5, and 7 (NER/Coreference, Seq2Seq Attention, and Constrained Decoding).',
  status: 'ready',
  topics: [
    ieRelationEventExtractionTopic,
    qaKnowledgeGraphGroundingTopic,
    summarizationFactualityNliTopic,
    dialogueStateGroundingTopic,
  ],
};
