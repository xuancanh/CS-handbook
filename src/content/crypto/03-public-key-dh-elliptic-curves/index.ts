import type { Module } from '@/types/content';
import { publicKeyRsaAndDhTopic } from './rsaAndDiffieHellman';
import { modernCurvesX25519Topic } from './modernCurvesAndX25519';

export const cryptoModule03PublicKeyEcc: Module = {
  id: 'crypto-03-public-key-ecc',
  number: 3,
  title: 'Public-Key Cryptography, Diffie–Hellman & Elliptic Curves',
  subtitle:
    'From trapdoor one-way functions, CRT-RSA and Bellcore fault attacks, Bleichenbacher padding oracles vs. RSA-OAEP (RFC 8017), through Diffie–Hellman CDH/DDH, small-subgroup confinement (RFC 7919), and Weierstrass/Jacobian geometry, to Curve25519/X25519 Montgomery ladders (RFC 7748), cofactor 8 clamping, quadratic twists, and Shor’s quantum threat.',
  prerequisites:
    'Chapters 1–2 (crypto-01-foundations, crypto-02-hashes-aead): computational security, modular arithmetic intuition, and HKDF.',
  status: 'ready',
  topics: [publicKeyRsaAndDhTopic, modernCurvesX25519Topic],
};
