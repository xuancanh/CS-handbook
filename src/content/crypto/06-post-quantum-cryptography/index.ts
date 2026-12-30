import type { Module } from '@/types/content';
import { quantumThreatAndMlKemTopic } from './quantumThreatAndMlKem';
import { pqcSignaturesAndHybridRolloutTopic } from './pqcSignaturesAndHybridRollout';

export const cryptoModule06PostQuantum: Module = {
  id: 'crypto-06-post-quantum-cryptography',
  number: 8,
  title: 'Post-Quantum Cryptography (PQC) & Hybrid Migration',
  subtitle:
    'From Shor’s O((log N)³) break vs. Grover’s quadratic search and Harvest Now, Decrypt Later (HNDL), through Module-LWE, NTT arithmetic in Z₃₃₂₉[X]/(X²⁵⁶+1), the Fujisaki–Okamoto CCA2 transform, and KyberSlash division timing leaks in NIST FIPS 203 ML-KEM, to FIPS 204 ML-DSA, FIPS 205 SLH-DSA, and hybrid X25519MLKEM768 TLS 1.3 MTU/IW10 rollout budgets.',
  prerequisites:
    'Chapter 4 (crypto-03-public-key-ecc: KEMs, Diffie–Hellman, ECC), Chapter 6 (crypto-05-protocols-tls-noise-messaging: TLS 1.3 key schedule), and Chapter 7 (crypto-12-pake-hpke-metadata-formal-protocols: PQ-HPKE & MLS).',
  status: 'ready',
  topics: [quantumThreatAndMlKemTopic, pqcSignaturesAndHybridRolloutTopic],
};
