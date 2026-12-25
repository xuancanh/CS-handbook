import type { Module } from '@/types/content';
import { foundationsAndPrinciplesTopic } from './foundationsAndPrinciples';
import { confusedDeputyAndZeroTrustTopic } from './confusedDeputyAndZeroTrust';

export const secModule01ThreatModeling: Module = {
  id: 'sec-01-threat-modeling',
  number: 1,
  title: 'Threat Modeling & Security Principles',
  subtitle:
    'Build security from first principles: Assets × Adversary Capabilities × Trust Boundaries, CIA & AAA, Saltzer & Schroeder (1975) design principles, Trusted Computing Base minimization, STRIDE, quantitative Attack Trees, Blast-Radius cells, Hardy’s Confused Deputy (1988), and BeyondCorp Zero Trust.',
  prerequisites:
    'Operating systems basics (processes, privilege levels, file descriptors) and elementary cryptography intuition (hashes, Transport Layer Security).',
  status: 'ready',
  topics: [foundationsAndPrinciplesTopic, confusedDeputyAndZeroTrustTopic],
};
