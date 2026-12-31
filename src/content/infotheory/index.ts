import type { Subject } from '@/types/content';
import { infoModule04ProbLogBasics } from './04-probability-log-bounds-discrete-basics';
import { infoModule01EntropyKlMutual } from './01-entropy-kl-mutual-information';
import { infoModule07TypesSanovGeometry } from './07-method-of-types-sanov-info-geometry';
import { infoModule02SourceCodingAns } from './02-source-coding-huffman-ans';
import { infoModule06EntropyRatesUniversal } from './06-entropy-rates-universal-lz-llm';
import { infoModule03ChannelCapacityFec } from './03-channel-capacity-fec-ldpc';
import { infoModule08PolarNetworkIt } from './08-polar-codes-network-info-theory';
import { infoModule05RateDistortionDiff } from './05-rate-distortion-lossy-differential';

export const informationTheorySubject: Subject = {
  id: 'information-theory',
  title: 'Information Theory',
  shortTitle: 'Info Theory',
  description:
    'Complete 8-chapter Information Theory course: Surprisal, Jensen’s Inequality, Joint Chain Rules & AEP Typical Sets Basics, Shannon Entropy, KL Divergence & Mutual Information, Method of Types, Sanov’s Theorem, Chernoff–Stein Hypothesis Testing, Fisher Information Geometry & Rényi DP, Kraft–McMillan, Huffman, Arithmetic & ANS/zstd FSE Source Coding, Entropy Rates, Markov Sources, Shannon–McMillan–Breiman AEP, Universal Lempel–Ziv (LZ77/LZ78/LZW), BWT+MTF, PPM/CTW & LLM Arithmetic Compression, Shannon Channel Capacity, Reed–Solomon & LDPC FEC, Arıkan Channel Polarization (Polar Codes / CA-SCL / 6G PACE) & Network Information Theory (Slepian–Wolf, Wyner–Ziv, MAC SIC, Cut-Set, Dirty-Paper Coding), and Differential Entropy, Gaussian AWGN, Rate–Distortion Reverse Water-Filling & LLM Quantization.',
  status: 'active',
  modules: [
    { ...infoModule04ProbLogBasics, number: 1 },
    { ...infoModule01EntropyKlMutual, number: 2 },
    { ...infoModule07TypesSanovGeometry, number: 3 },
    { ...infoModule02SourceCodingAns, number: 4 },
    { ...infoModule06EntropyRatesUniversal, number: 5 },
    { ...infoModule03ChannelCapacityFec, number: 6 },
    { ...infoModule08PolarNetworkIt, number: 7 },
    { ...infoModule05RateDistortionDiff, number: 8 },
  ],
};
