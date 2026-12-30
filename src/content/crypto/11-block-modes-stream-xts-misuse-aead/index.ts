import type { Module } from '@/types/content';
import { blockModesAndSecurityBoundsTopic } from './blockModesAndSecurityBounds';
import { streamXtsAndMisuseAeadTopic } from './streamXtsAndMisuseAead';

export const cryptoModule11BlockModesXtsMisuseAead: Module = {
  id: 'crypto-11-block-modes-xts-misuse-aead',
  number: 2,
  title: 'Block Cipher Modes, Stream Ciphers, Storage Encryption (XTS) & Misuse-Resistant AEAD',
  subtitle:
    'From single-block PRPs and multi-block birthday bounds (Sweet32 64-bit vs. 128-bit AES) and Luby–Rackoff Feistel theorems, through ECB/CBC padding oracles, parallel CTR, ChaCha20 ARX vs. AES SPN, and IEEE 1619 AES-XTS disk malleability, to AES-GCM-SIV (RFC 8452), AEGIS-128L, Ascon (NIST SP 800-232), and Linux HCTR2.',
  prerequisites:
    'Chapter 1 (crypto-01-foundations: PRGs, PRFs, PRPs, AES FIPS 197, OTP two-time pad, and IND-CPA/IND-CCA2 games).',
  status: 'ready',
  topics: [blockModesAndSecurityBoundsTopic, streamXtsAndMisuseAeadTopic],
};
