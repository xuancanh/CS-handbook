import type { Module } from '@/types/content';
import { contextualIntegrityClassificationPetsTopic } from './contextualIntegrityClassificationPets';
import { dsarCascadesAdtechLinddunTopic } from './dsarCascadesAdtechLinddun';

export const ethicsModule06PrivacyEngPets: Module = {
  id: '06-privacy-engineering-gdpr-pets-architecture',
  number: 6,
  title: 'Privacy Engineering, GDPR Cascades & PETs Architecture',
  subtitle:
    'Nissenbaum Contextual Integrity and Privacy-by-Design, data classification and KMS crypto-shredding, selecting across DP, MPC/PSI, FHE, TEEs, and clean rooms, GDPR/CCPA DSAR deletion cascades across Kafka, Apache Iceberg, and WORM backups, OHTTP/IPA ad-tech telemetry, and LINDDUN threat modeling with PII lineage CI gates.',
  prerequisites:
    'Chapters 2–4 (Classical Anonymization Failures and Production Differential Privacy Architectures).',
  status: 'ready',
  topics: [contextualIntegrityClassificationPetsTopic, dsarCascadesAdtechLinddunTopic],
};
