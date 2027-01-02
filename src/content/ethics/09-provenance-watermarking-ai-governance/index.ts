import type { Module } from '@/types/content';
import { cryptographicProvenanceWatermarkingTopic } from './cryptographicProvenanceAndWatermarking';
import { watermarkAttacksCalibrationTopic } from './watermarkAttacksAndCalibration';
import { frontierAiGovernanceTopic } from './frontierAiGovernanceAndEuAiAct';

export const ethicsModule09ProvenanceGovernance: Module = {
  id: '09-provenance-watermarking-ai-governance',
  number: 9,
  title: 'Media Provenance, Watermarking & Frontier AI Governance',
  subtitle:
    'Synthetic media attribution and dataset consent opt-outs, C2PA cryptographic manifests and Trust Lists, Kirchenbauer green/red-list and SynthID statistical watermarking, scrubbing/spoofing attacks, Bayes base-rate false-positive calibration, Responsible Scaling/Preparedness frameworks, model-weight security, and EU AI Act risk tiers (2024–2026).',
  prerequisites:
    'Chapters 1 & 8 (Dual-Use Threat Modeling, Explainability) and basic cryptographic signatures/hashes & probability.',
  status: 'ready',
  topics: [
    cryptographicProvenanceWatermarkingTopic,
    watermarkAttacksCalibrationTopic,
    frontierAiGovernanceTopic,
  ],
};
