import type { Module } from '@/types/content';
import { tls13AndNoiseTopic } from './tlsAndNoiseProtocols';
import { asyncE2eeAndMlsTopic } from './asyncE2eeAndMls';

export const cryptoModule05ProtocolsMessaging: Module = {
  id: 'crypto-05-protocols-tls-noise-messaging',
  number: 5,
  title: 'Cryptographic Protocols: TLS 1.3, Noise & Signal Double Ratchet',
  subtitle:
    'From Authenticated Key Exchange (Forward Secrecy vs. Post-Compromise Security), TLS 1.3 (RFC 8446) 1-RTT handshakes, 3-stage HKDF schedules, and 0-RTT replay hazards, through Noise patterns (XX, IK, NK) and WireGuard (Noise_IKpsk2) DoS cookies, to asynchronous X3DH, Signal Double Ratchet, and O(log n) MLS TreeKEM (RFC 9420).',
  prerequisites:
    'Chapters 2–4 (crypto-02-hashes-aead, crypto-03-public-key-ecc, crypto-04-signatures-pki-transparency): AEAD, HKDF, X25519, Ed25519, and X.509 PKI.',
  status: 'ready',
  topics: [tls13AndNoiseTopic, asyncE2eeAndMlsTopic],
};
