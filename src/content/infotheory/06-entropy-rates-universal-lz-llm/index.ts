import type { Module } from '@/types/content';
import { entropyRatesAndUniversalTheoremTopic } from './entropyRatesAndUniversalTheorem';
import { universalAlgorithmsAndLlmCompressionTopic } from './universalAlgorithmsAndLlmCompression';

export const infoModule06EntropyRatesUniversal: Module = {
  id: 'infotheory-06-entropy-rates-universal',
  number: 5,
  title: 'Entropy Rates, Markov Sources & Universal Source Coding',
  subtitle:
    'Stationary & Markov Entropy Rate H(𝒳), Shannon–McMillan–Breiman AEP for ergodic streams, Ziv–Lempel Universality Theorem via the LZ78 parsing lemma, LZ77 vs. LZ78/LZW, Burrows–Wheeler Transform (BWT) + Move-to-Front (MTF), PPM & Context-Tree Weighting (CTW), O(1/log n) finite-window & memory cliffs, 2024–2026 LLM Arithmetic Compression (Delétang et al. ICLR 2024, ts_zip/LLMZip), empirical telemetry entropy & zstd --train dictionary ROI, plus EntropyRateUniversalLzLab.',
  prerequisites:
    'Chapters 1, 2 & 4 (Typical Sets AEP [infotheory-04-prob-log-basics]; Shannon Entropy, Joint/Conditional Chain Rules & KL Divergence [infotheory-01-entropy]; Huffman, Arithmetic Coding & ANS [infotheory-02-source-coding]).',
  status: 'ready',
  topics: [entropyRatesAndUniversalTheoremTopic, universalAlgorithmsAndLlmCompressionTopic],
};
