import type { Subject } from '@/types/content';
import { infoModule01EntropyKlMutual } from './01-entropy-kl-mutual-information';
import { infoModule02SourceCodingAns } from './02-source-coding-huffman-ans';
import { infoModule03ChannelCapacityFec } from './03-channel-capacity-fec-ldpc';

export const informationTheorySubject: Subject = {
  id: 'information-theory',
  title: 'Information Theory',
  shortTitle: 'Info Theory',
  description:
    'Shannon Entropy, KL Divergence, Cross-Entropy & Mutual Information, Kraft–McMillan, Huffman, Arithmetic & Asymmetric Numeral Systems (ANS/zstd) Source Coding, and Shannon Channel Capacity, Reed–Solomon Erasure Coding & LDPC Forward Error Correction.',
  status: 'active',
  modules: [
    infoModule01EntropyKlMutual,
    infoModule02SourceCodingAns,
    infoModule03ChannelCapacityFec,
  ],
};
