import type { Module } from '@/types/content';
import { fheRlweSchemesTopic } from './fheRlweSchemes';
import { fheBootstrappingAcceleratorsTopic } from './fheBootstrappingAccelerators';

export const cryptoModule07ZkpMpcFhe: Module = {
  id: 'crypto-07-zero-knowledge-mpc-fhe',
  number: 9,
  title: 'Fully Homomorphic Encryption (FHE): RLWE, Programmable Bootstrapping & Accelerators',
  subtitle:
    'Bridging ZKP (Ch 7) and MPC (Ch 8) to zero-interaction blind computation: LWE/RLWE noise budgets, BFV MSB vs. BGV LSB encodings, circular security & CKKS IND-CPA^D noise flooding, RNS polynomial CRT & SIMD slot packing, gadget key-switching/relinearization, modulus switching & CKKS rescaling, TFHE CMUX Blind Rotation & Programmable Bootstrapping (PBS), OpenFHE/Concrete compilers, and 2024–2026 GPU/ASIC FHE accelerators.',
  prerequisites:
    'Chapters 6 (crypto-06-post-quantum-cryptography: LWE, Module-LWE & NTT), 7 (crypto-09-zero-knowledge-proofs-snarks-zkvms: Verifiable FHE), and 8 (crypto-10-mpc-threshold-psi-pir-oram: Threshold FHE).',
  status: 'ready',
  topics: [fheRlweSchemesTopic, fheBootstrappingAcceleratorsTopic],
};
