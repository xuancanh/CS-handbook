import type { Subject } from '@/types/content';
import { infoModule04ProbLogBasics } from './04-probability-log-bounds-discrete-basics';
import { infoModule01EntropyKlMutual } from './01-entropy-kl-mutual-information';
import { infoModule02SourceCodingAns } from './02-source-coding-huffman-ans';
import { infoModule03ChannelCapacityFec } from './03-channel-capacity-fec-ldpc';
import { infoModule05RateDistortionDiff } from './05-rate-distortion-lossy-differential';

export const informationTheorySubject: Subject = {
  id: 'information-theory',
  title: 'Information Theory',
  shortTitle: 'Info Theory',
  description:
    'Complete 5-chapter Information Theory course: Surprisal, Jensen’s Inequality, Joint Chain Rules & AEP Typical Sets Basics, Shannon Entropy, KL Divergence & Mutual Information, Kraft–McMillan, Huffman, Arithmetic & ANS/zstd FSE Source Coding, Shannon Channel Capacity, Reed–Solomon & LDPC FEC, and Differential Entropy, Gaussian AWGN, Rate–Distortion Reverse Water-Filling & LLM Quantization.',
  status: 'active',
  modules: [
    { ...infoModule04ProbLogBasics, number: 1 },
    { ...infoModule01EntropyKlMutual, number: 2 },
    { ...infoModule02SourceCodingAns, number: 3 },
    { ...infoModule03ChannelCapacityFec, number: 4 },
    { ...infoModule05RateDistortionDiff, number: 5 },
  ],
};
