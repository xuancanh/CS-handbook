import type { Module } from '@/types/content';
import { quasiIdentifiersLinkageTopic } from './quasiIdentifiersLinkage';
import { equivalenceClassesCollapseTopic } from './equivalenceClassesCollapse';

export const ethicsModule02LinkageKAnon: Module = {
  id: '02-linkage-attacks-k-anonymity-reconstruction',
  number: 2,
  title: 'Linkage Attacks, k-Anonymity & Information Reconstruction',
  subtitle:
    'Quasi-identifiers and why PII stripping fails, Sweeney linkage and Netflix Prize de-anonymization, Dinur–Nissim Fundamental Law of Information Reconstruction, equivalence classes (k-anonymity, l-diversity, Earth Mover t-closeness), and high-dimensional collapse.',
  prerequisites:
    'Chapter 1 (Computing Ethics & Threat Modeling); basic comfort with SQL joins, percentages, and linear equations.',
  status: 'ready',
  topics: [
    quasiIdentifiersLinkageTopic,
    equivalenceClassesCollapseTopic,
  ],
};
