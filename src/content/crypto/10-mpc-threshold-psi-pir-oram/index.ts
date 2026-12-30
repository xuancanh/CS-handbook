import type { Module } from '@/types/content';
import { mpcSecretSharingEnginesTopic } from './mpcSecretSharingEngines';
import { mpcPsiPirOramThresholdTopic } from './mpcPsiPirOramThreshold';

export const cryptoModule10MpcThresholdPsiPirOram: Module = {
  id: 'crypto-10-mpc-threshold-psi-pir-oram',
  number: 10,
  title: 'Multi-Party Computation, Threshold Cryptography, PSI & Private Retrieval (PIR/ORAM)',
  subtitle:
    'From additive two-party sharing and Shamir (t, n) Lagrange interpolation through Feldman/Pedersen VSS, dealerless DKG, Semi-Honest vs. Malicious (UC) security, Yao Garbled Circuits (Point-and-Permute, Free-XOR, Half-Gates), IKNP/Silent OT, Beaver Triples, and SPDZ α-MACs, to OPRF-PSI, single-server RLWE PIR (FrodoPIR/Spiral), Path ORAM, FROST (RFC 9591), CGGMP21 threshold ECDSA, and WAN production sizing.',
  prerequisites:
    'Chapters 1–5 (IND-CPA/UC intuition, OTs/PRFs, ECC & Schnorr/ECDSA), 7 (OPRF & UC formal models), 8 (RLWE for single-server PIR), and 9 (ZKP range proofs & Pedersen commitments).',
  status: 'ready',
  topics: [mpcSecretSharingEnginesTopic, mpcPsiPirOramThresholdTopic],
};
