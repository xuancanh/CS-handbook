import type { Module } from '@/types/content';
import { trustingTrustAndPackageEcosystemsTopic } from './trustingTrustAndPackageEcosystems';
import { slsaSigstoreSbomAndReproducibleTopic } from './slsaSigstoreSbomAndReproducible';
import { forensicsSolarwindsAndXzUtilsTopic } from './forensicsSolarwindsAndXzUtils';

export const secModule07SupplyChain: Module = {
  id: 'sec-07-supply-chain',
  number: 10,
  title: 'Software Supply Chain Security & Provenance',
  subtitle:
    'From Ken Thompson’s Trusting Trust (1984) and Diverse Double-Compiling (DDC) to Dependency Confusion, ephemeral CI/CD OIDC federation, SLSA v1.0 Build Levels 1–3, Sigstore keyless signing (Fulcio + Rekor), SBOMs (SPDX/CycloneDX), Reproducible Builds (SOURCE_DATE_EPOCH), SolarWinds SUNBURST, and XZ Utils (CVE-2024-3094).',
  prerequisites:
    'Chapters 1, 2 & 5 (sec-01-threat-modeling: trust boundaries, Trusted Computing Base; sec-02-identity-authentication: OIDC & JWTs; sec-04-memory-corruption: ELF dynamic linking, memory safety).',
  status: 'ready',
  topics: [
    trustingTrustAndPackageEcosystemsTopic,
    slsaSigstoreSbomAndReproducibleTopic,
    forensicsSolarwindsAndXzUtilsTopic,
  ],
};
