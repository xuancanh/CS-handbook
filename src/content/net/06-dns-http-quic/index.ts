import type { Module } from '@/types/content';
import { dnsAndTls13Topic } from './dnsAndTls13';
import { http2AndQuicHttp3Topic } from './http2AndQuicHttp3';

export const netModule06DnsHttpQuic: Module = {
  id: '06-dns-http-quic',
  number: 6,
  title: 'DNS, TLS 1.3, HTTP/2 & QUIC (HTTP/3)',
  subtitle:
    'DNS namespace tree & 12-byte wire header, resolution chain, record types & apex CNAME rules, negative caching & Kubernetes ndots:5 outages, Anycast/Kaminsky/DNSSEC/DoH, cryptographic primitives & worked Diffie-Hellman Forward Secrecy, X.509 chains & mTLS, TLS 1.3 1-RTT & AEAD key schedule, production PKI (ACME, CT, OCSP Stapling vs. CRLite), 0-RTT replay hazards, ECH & Post-Quantum X25519MLKEM768, HTTP/2 binary frames, worked HPACK & Rapid Reset (CVE-2023-44487) vs. TCP HoL blocking, QUIC (RFC 9000) internals + interactive 3-stream HoL & Wi-Fi→5G migration lab, Linux UDP GSO/GRO, WebTransport, MASQUE, Multipath QUIC, RFC 9218 Priorities & RFC 9484 CONNECT-IP.',
  prerequisites:
    'Computer Networks Chapters 1–5 (IP/Anycast, UDP, TCP 3WHS, SACK, Head-of-Line Blocking, and Congestion Control CUBIC/BBR).',
  status: 'ready',
  topics: [dnsAndTls13Topic, http2AndQuicHttp3Topic],
};
