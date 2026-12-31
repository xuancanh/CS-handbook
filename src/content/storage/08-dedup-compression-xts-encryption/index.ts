import type { Module } from '@/types/content';
import { cdcAndDedupIndexTopic } from './cdcAndDedupIndex';
import { compressionAndXtsCryptoTopic } from './compressionAndXtsCrypto';
import { dataReductionForensicsAndLabTopic } from './dataReductionForensicsAndLab';

export const storageModule08DedupCrypto: Module = {
  id: '08-dedup-compression-xts-encryption',
  number: 8,
  title: 'Data Reduction & Storage Security — Deduplication, Compression & Encryption-at-Rest',
  subtitle:
    'Fixed-block shift collapse vs. Rabin–Karp and FastCDC normalized Gear chunking, the multi-GiB/TiB index RAM bottleneck solved by DDFS Bloom filters, sparse hooks & container locality, inline vs. post-process tradeoffs, LZ4 vs. Zstd + dictionaries, AES-XTS sector tweaks without ciphertext expansion, Envelope KMS (KEK/DEK), and cryptographic erasure.',
  prerequisites:
    'Chapters 3 & 7 (NAND FTL/wear-leveling, CoW block pointers, and checksum/Merkle verification).',
  status: 'ready',
  topics: [
    cdcAndDedupIndexTopic,
    compressionAndXtsCryptoTopic,
    dataReductionForensicsAndLabTopic,
  ],
};
