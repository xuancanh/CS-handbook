import type { Module } from '@/types/content';
import { zkpProofSystemsTopic } from './zkpProofSystems';
import { mpcAndFheTopic } from './mpcAndFhe';

export const cryptoModule07ZkpMpcFhe: Module = {
  id: 'crypto-07-zero-knowledge-mpc-fhe',
  number: 7,
  title: 'Zero-Knowledge Proofs, MPC & Fully Homomorphic Encryption',
  subtitle:
    'From Completeness, Knowledge Soundness (extractor), and Zero-Knowledge (simulator), Schnorr sigma protocols, Fiat–Shamir and the Frozen Heart bug, R1CS/Plonkish arithmetization, KZG vs FRI STARKs, through Shamir (t, n), Yao Garbled Circuits + OT, SPDZ and threshold ECDSA/EdDSA, to LWE ciphertext noise, Gentry bootstrapping, BFV/CKKS/TFHE, and a multi-domain interactive POE lab.',
  prerequisites:
    'Chapters 2 (crypto-02-hashes-aead: hashes), 3 (crypto-03-public-key-ecc: ECC), 4 (crypto-04-signatures-pki-transparency: Merkle trees), and 6 (crypto-06-post-quantum-cryptography: LWE).',
  status: 'ready',
  topics: [zkpProofSystemsTopic, mpcAndFheTopic],
};
