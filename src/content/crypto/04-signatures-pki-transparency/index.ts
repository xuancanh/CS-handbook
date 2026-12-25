import type { Module } from '@/types/content';
import { signaturesSchnorrEcdsaTopic } from './signaturesSchnorrEcdsa';
import { pkiAndCertificateTransparencyTopic } from './pkiAndCertificateTransparency';

export const cryptoModule04SignaturesPki: Module = {
  id: 'crypto-04-signatures-pki-transparency',
  number: 4,
  title: 'Digital Signatures, PKI & Certificate Transparency',
  subtitle:
    'From EUF-CMA unforgeability, Schnorr sigma protocols, and Ed25519 (RFC 8032 / ZIP-215), through ECDSA catastrophic nonce reuse (Sony PS3, Android SecureRandom) and RFC 6979 deterministic nonces, to X.509 trust chains, OCSP Stapling, DigiNotar, and Certificate Transparency Merkle logs (RFC 6962 / 9162).',
  prerequisites:
    'Chapter 2 (crypto-02-hashes-aead: cryptographic hashes, HMAC) and Chapter 3 (crypto-03-public-key-ecc: modular arithmetic, discrete log, and elliptic curves).',
  status: 'ready',
  topics: [signaturesSchnorrEcdsaTopic, pkiAndCertificateTransparencyTopic],
};
