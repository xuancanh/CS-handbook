import type { Module } from '@/types/content';
import { hashesMacsAndAeadTopic } from './hashesMacsAndAead';
import { kdfsAndPasswordHashingTopic } from './kdfsAndPasswordHashing';

export const cryptoModule02HashesAead: Module = {
  id: 'crypto-02-hashes-aead',
  number: 3,
  title: 'Cryptographic Hashes, MACs, AEAD & KDFs',
  subtitle:
    'From collision bounds and Merkle–Damgård length-extension vs. SHA-3 sponges and BLAKE3, through HMAC, Poly1305, Encrypt-then-MAC, AES-GCM Forbidden Attacks, and ChaCha20-Poly1305, to HKDF and memory-hard Argon2id.',
  prerequisites:
    'Chapters 1–2 (crypto-01-foundations, crypto-11-block-modes-xts-misuse-aead: PRFs, PRPs, IND-CPA/IND-CCA security games, block modes, and nonce-misuse models).',
  status: 'ready',
  topics: [hashesMacsAndAeadTopic, kdfsAndPasswordHashingTopic],
};
