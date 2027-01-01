import type { Module } from '@/types/content';
import { greedyBeamAndDegenerationTopic } from './greedyBeamAndDegeneration';
import { stochasticSamplingAndWatermarkingTopic } from './stochasticSamplingAndWatermarking';
import { constrainedCfgFsmDecodingTopic } from './constrainedCfgFsmDecoding';

export const nlpModule07DecodingConstrained: Module = {
  id: '07-decoding-sampling-constrained-gen',
  number: 7,
  title: 'Decoding, Sampling, Watermarking & Constrained Generation',
  subtitle:
    'Greedy vs. Beam Search with length penalty, Holtzman neural degeneration repetition loops, Temperature, Top-k, Nucleus (Top-p), Min-p, Typical & Mirostat sampling, Contrastive Decoding, Kirchenbauer green/red watermarking, and Outlines/xgrammar CFG & Regex FSM logit masking.',
  prerequisites:
    'Chapters 5–6 (Autoregressive Neural LMs, Logit Distributions, and Positional / Long-Context Attention).',
  status: 'ready',
  topics: [
    greedyBeamAndDegenerationTopic,
    stochasticSamplingAndWatermarkingTopic,
    constrainedCfgFsmDecodingTopic,
  ],
};
