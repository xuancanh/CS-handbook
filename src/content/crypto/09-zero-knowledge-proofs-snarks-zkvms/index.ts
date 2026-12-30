import type { Module } from '@/types/content';
import { zkpFoundationsPairingsTopic } from './zkpFoundationsPairings';
import { zkpFoldingZkvmsProductionTopic } from './zkpFoldingZkvmsProduction';

export const cryptoModule09ZkpSnarksZkvms: Module = {
  id: 'crypto-09-zero-knowledge-proofs-snarks-zkvms',
  number: 9,
  title: 'Zero-Knowledge Proofs: Pairings, Arithmetization, SNARKs, STARKs & zkVMs',
  subtitle:
    'From interactive proofs (IP), Knowledge Soundness extractors, Zero-Knowledge simulators, Schnorr sigma + Fiat–Shamir, and BLS12-381 bilinear pairings (closing the Ch 4 gap), through R1CS/QAP, Plonkish custom gates & LogUp/Lasso lookups, AIR, Sumcheck/GKR, and KZG vs. IPA vs. FRI, to Nova/HyperNova folding, Frozen Heart & under-constrained Circom bugs, RISC-V zkVMs (SP1, RISC Zero, Jolt), zkTLS/zkEmail, and GPU/L1 production sizing.',
  prerequisites:
    'Chapters 3 (crypto-02-hashes-aead: hashes & ROM), 4 (crypto-03-public-key-ecc: modular arithmetic & ECC), 5 (crypto-04-signatures-pki-transparency: Schnorr & Merkle trees), and 8 (crypto-06-post-quantum-cryptography: NTT intuition).',
  status: 'ready',
  topics: [zkpFoundationsPairingsTopic, zkpFoldingZkvmsProductionTopic],
};
