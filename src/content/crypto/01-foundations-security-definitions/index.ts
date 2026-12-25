import type { Module } from '@/types/content';
import { secrecyAndSecurityGamesTopic } from './secrecyAndSecurityGames';
import { entropyAndRandomnessTopic } from './entropyAndRandomness';

export const cryptoModule01Foundations: Module = {
  id: 'crypto-01-foundations',
  number: 1,
  title: 'Foundations, Security Definitions & Entropy',
  subtitle:
    "Build modern cryptography from first principles: Kerckhoffs's principle, Shannon Perfect Secrecy and Two-Time Pad XOR collapse, IND-CPA and IND-CCA2 security games, PRG/PRF/PRP switching bounds, AES-128/256 (FIPS 197) + AES-NI, Linux getrandom(2), Dual_EC_DRBG, and Debian OpenSSL CVE-2008-0166.",
  prerequisites:
    'Modular arithmetic, elementary discrete probability, and bitwise XOR operations.',
  status: 'ready',
  topics: [secrecyAndSecurityGamesTopic, entropyAndRandomnessTopic],
};
