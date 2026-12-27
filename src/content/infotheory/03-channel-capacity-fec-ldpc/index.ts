import type { Module } from '@/types/content';
import { noisyChannelsAndShannonLimitTopic } from './noisyChannelsAndShannonLimit';
import { errorCorrectionAndModernFecTopic } from './errorCorrectionAndModernFec';

export const infoModule03ChannelCapacityFec: Module = {
  id: 'infotheory-03-channel-fec',
  number: 5,
  title: 'Channel Capacity, Shannon–Hartley & Forward Error Correction',
  subtitle:
    'Discrete Memoryless Channels (BSC & BEC), Shannon’s Noisy-Channel Coding Theorem (R < C), Nyquist Inter-Symbol Interference (ISI) & Shannon–Hartley capacity C = B log₂(1 + SNR), Hamming (7,4) syndromes & SECDED DRAM ECC, Reed–Solomon polynomial MDS erasure coding over GF(2⁸) (S3/Ceph), Low-Density Parity-Check (LDPC) sparse Tanner graph Belief Propagation (Wi-Fi 7 / 5G NR / NVMe), plus ChannelCapacityFecLab.',
  prerequisites:
    'Chapters 2, 3 & 4 (Shannon Entropy, KL Divergence & Mutual Information [infotheory-01-entropy]; Prefix-Free Codes, Huffman & ANS [infotheory-02-source-coding]; Entropy Rates & Universal Source Coding [infotheory-06-entropy-rates-universal]).',
  status: 'ready',
  topics: [noisyChannelsAndShannonLimitTopic, errorCorrectionAndModernFecTopic],
};
