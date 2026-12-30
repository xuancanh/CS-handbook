import type { Module } from '@/types/content';
import { sideChannelsAndConstantTimeTopic } from './sideChannelsAndConstantTime';
import { keyManagementAndCryptoAgilityTopic } from './keyManagementAndCryptoAgility';

export const cryptoModule08SideChannelsKms: Module = {
  id: 'crypto-08-implementation-side-channels-kms',
  number: 12,
  title: 'Implementation Security, Side Channels & Production KMS/HSM',
  subtitle:
    'From constant-time bitmasks, AES T-table Flush+Reload cache timing, KyberSlash variable-latency division, and Clang/LLVM cmov/PHI compiler traps, through Lucky 13, Heartbleed (CVE-2014-0160), Bleichenbacher/Manger padding oracles, RSA-CRT fault injection & dudect Welch t-test verification, to KMS envelope encryption, FIPS 140-3 Level 3 HSMs, explicit_bzero/ZeroizeOnDrop, and crypto agility.',
  prerequisites:
    'crypto-01-foundations, crypto-11-block-modes-xts-misuse-aead, crypto-02-hashes-aead, crypto-03-public-key-ecc, crypto-04-signatures-pki-transparency, crypto-05-protocols-tls-noise-messaging, crypto-12-pake-hpke-metadata-formal-protocols, crypto-06-post-quantum-cryptography, crypto-09-zero-knowledge-proofs-snarks-zkvms, crypto-10-mpc-threshold-psi-pir-oram, crypto-07-zero-knowledge-mpc-fhe.',
  status: 'ready',
  topics: [sideChannelsAndConstantTimeTopic, keyManagementAndCryptoAgilityTopic],
};
