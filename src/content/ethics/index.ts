import type { Subject } from '@/types/content';
import { ethicsModule01DualUseHarm } from './01-computing-ethics-dual-use-harm';
import { ethicsModule02LinkageKAnon } from './02-linkage-attacks-k-anonymity-reconstruction';
import { ethicsModule03DpFoundations } from './03-differential-privacy-foundations';
import { ethicsModule04ProductionDpAttacks } from './04-production-dp-sql-ldp-attacks';
import { ethicsModule05PrivateMlDpsgd } from './05-private-ml-dpsgd-pate-unlearning-fl';
import { ethicsModule06PrivacyEngPets } from './06-privacy-engineering-gdpr-pets-architecture';
import { ethicsModule07FairnessImpossibility } from './07-algorithmic-fairness-impossibility-causal';
import { ethicsModule08ExplainabilityRecourse } from './08-explainability-interpretability-recourse';
import { ethicsModule09ProvenanceGovernance } from './09-provenance-watermarking-ai-governance';
import { ethicsModule10SustainabilityImpact } from './10-sustainability-labor-socioeconomic-impact';

export const ethicsAndPrivacySubject: Subject = {
  id: 'ethics-and-privacy',
  title: 'Ethics and Privacy',
  shortTitle: 'Ethics & Privacy',
  description:
    'Complete 10-chapter Ethics and Privacy course: Computing Ethics, Dual-Use & Safety Culture (ethical frameworks, AI bio/cyber dual-use evals, Therac-25/MCAS/Dieselgate), Linkage Attacks, k-Anonymity & Reconstruction (Sweeney, Netflix Prize, Dinur-Nissim, l-diversity & t-closeness), Differential Privacy Foundations (Warner randomized response, epsilon-DP, RDP/zCDP, Laplace/Gaussian/Exponential mechanisms & composition), Production DP, DP-SQL & Implementation Attacks (LDP, shuffle amplification, Tumult/Chorus thresholding, Mironov LSB attacks & Prio/DAP), Private ML (DP-SGD, PATE, federated learning, SISA & LLM unlearning), Privacy Engineering, GDPR Cascades & PETs Architecture (Contextual Integrity, crypto-shredding, LINDDUN, IPA/OHTTP & DSAR cascades), Algorithmic Fairness & Impossibility Theorems (Chouldechova/Kleinberg-Mullainathan-Raghavan, causal fairness & Fairlearn), Explainability & Algorithmic Recourse (SHAP, Integrated Gradients, Rashomon multiplicity, SAEs & FCRA/EU AI Act), Media Provenance, Watermarking & AI Governance (C2PA, Kirchenbauer/SynthID & EU AI Act), and Sustainability, Labor Ethics & Socio-Economic Impact (PUE/WUE, Scope 2/3 carbon, Wh/query & GreenOps SLOs).',
  status: 'active',
  modules: [
    { ...ethicsModule01DualUseHarm, number: 1 },
    { ...ethicsModule02LinkageKAnon, number: 2 },
    { ...ethicsModule03DpFoundations, number: 3 },
    { ...ethicsModule04ProductionDpAttacks, number: 4 },
    { ...ethicsModule05PrivateMlDpsgd, number: 5 },
    { ...ethicsModule06PrivacyEngPets, number: 6 },
    { ...ethicsModule07FairnessImpossibility, number: 7 },
    { ...ethicsModule08ExplainabilityRecourse, number: 8 },
    { ...ethicsModule09ProvenanceGovernance, number: 9 },
    { ...ethicsModule10SustainabilityImpact, number: 10 },
  ],
};
