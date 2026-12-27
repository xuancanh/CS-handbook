import type { Module } from '@/types/content';
import { differentialEntropyAndAwgnTopic } from './differentialEntropyAndAwgn';
import { rateDistortionAndLossyCompressionTopic } from './rateDistortionAndLossyCompression';

export const infoModule05RateDistortionDiff: Module = {
  id: 'infotheory-05-ratedistortion-diff',
  number: 6,
  title: 'Lossy Compression, Rate–Distortion & Continuous Information Theory',
  subtitle:
    'Differential entropy h(X) traps (negative values & unit-rescaling h(aX) = h(X) + ln|a|), Gaussian maximum differential entropy ½ ln(2πeσ²) & continuous AWGN channel capacity, Shannon’s Rate–Distortion R(D) = ½ log₂(σ²/D), Reverse Water-Filling across sub-bands, DCT/MDCT perceptual codecs (JPEG/Opus/AAC), Information Bottleneck, 2024–2026 LLM Lattice VQ & KV-Cache quantization, plus RateDistortionWaterfillLab.',
  prerequisites:
    'Chapters 2, 3 & 4 (infotheory-01-entropy: Shannon Entropy, KL Divergence & Mutual Information; infotheory-02-source-coding: Source Coding Bounds, Huffman & Arithmetic/ANS; infotheory-06-entropy-rates-universal: Entropy Rates & Universal Compression).',
  status: 'ready',
  topics: [differentialEntropyAndAwgnTopic, rateDistortionAndLossyCompressionTopic],
};
