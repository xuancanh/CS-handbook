import type { Module } from '@/types/content';
import { pakeAndHpkeProtocolsTopic } from './pakeAndHpkeProtocols';
import { metadataHidingAndFormalVerifyTopic } from './metadataHidingAndFormalVerify';

export const cryptoModule12PakeHpkeFormal: Module = {
  id: 'crypto-12-pake-hpke-metadata-formal-protocols',
  number: 7,
  title: 'PAKE (OPAQUE), HPKE, Metadata-Hiding Protocols & Formal Verification',
  subtitle:
    'From password auth & metadata leaks beyond TLS, Augmented PAKE (aPAKE), 2HashDH OPRF, and Dolev–Yao vs. Bellare–Rogaway/UC formal models, through OPAQUE (RFC 9807), HPKE (RFC 9180), Oblivious HTTP (RFC 9458), Onion routing vs. Sphinx mixnets, and ProVerif/Tamarin symbolic provers, to reflection/UKS audits and 2024–2026 MLS TreeKEM + PQ-HPKE compositions.',
  prerequisites:
    'Chapters 3–6 (crypto-02-hashes-aead, crypto-03-public-key-ecc, crypto-04-signatures-pki-transparency, crypto-05-protocols-tls-noise-messaging): HKDF, Argon2id, AEAD, Curve25519, Ed25519, TLS 1.3, and MLS TreeKEM.',
  status: 'ready',
  topics: [pakeAndHpkeProtocolsTopic, metadataHidingAndFormalVerifyTopic],
};
