import type { Module } from '@/types/content';
import { prefixCodesAndHuffmanTopic } from './prefixCodesAndHuffman';
import { arithmeticCodingAndAnsTopic } from './arithmeticCodingAndAns';

export const infoModule02SourceCodingAns: Module = {
  id: 'infotheory-02-source-coding',
  number: 4,
  title: 'Source Coding: Prefix Trees, Huffman & Asymmetric Numeral Systems',
  subtitle:
    'Prefix-free instantaneous codes, Kraft–McMillan inequality (∑ 2^(−ℓᵢ) ≤ 1), Shannon Source Coding Bound (H(X) ≤ L̄ < H(X)+1), Optimal & Canonical Huffman Lookup Tables (LUTs), Arithmetic Range Coding, and Asymmetric Numeral Systems (rANS & tANS in zstd FSE), plus AnsHuffmanCodingLab.',
  prerequisites:
    'Surprisal (−log₂ p), Shannon Entropy H(X) = −Σ pᵢ log₂ pᵢ, and Kullback–Leibler (KL) Divergence D_KL(P ‖ Q) ≥ 0 (recapped inline on first use).',
  status: 'ready',
  topics: [prefixCodesAndHuffmanTopic, arithmeticCodingAndAnsTopic],
};
