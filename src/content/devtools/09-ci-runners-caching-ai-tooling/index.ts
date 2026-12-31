import type { Module } from '@/types/content';
import { ephemeralCiAndCacheEconomicsTopic } from './ephemeralCiAndCacheEconomics';
import { aiCodingAgentsAndMcpTopic } from './aiCodingAgentsAndMcp';
import { productionCiAiOpsLabTopic } from './productionCiAiOpsLab';

export const devtoolsModule09CiAiTooling: Module = {
  id: '09-ci-runners-caching-ai-tooling',
  number: 9,
  title: 'CI Runner Orchestration, Binary Caching & 2024–2026 AI Developer Tooling',
  subtitle:
    'Ephemeral Firecracker microVMs vs. DinD containers, Little’s Law warm-pool sizing & cold-start math, distributed build-cache latency/egress breakeven, immutable OIDC/artifact provenance handoff, AST+PageRank repo-maps, MCP tool sandboxing, speculative/diff edit formats, and deterministic compiler/test verification loops.',
  prerequisites:
    'Chapters 1–8 (Monorepo Scaling, Remote Build Caching, Tree-sitter/LSPs, and OCI/CoW Dev Environments).',
  status: 'ready',
  topics: [
    ephemeralCiAndCacheEconomicsTopic,
    aiCodingAgentsAndMcpTopic,
    productionCiAiOpsLabTopic,
  ],
};
