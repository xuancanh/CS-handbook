import type { Module } from '@/types/content';
import { ephemeralIntegrationAndContractsTopic } from './ephemeralIntegrationAndContracts';
import { playwrightE2eAndFlakeTriageTopic } from './playwrightE2eAndFlakeTriage';

export const testingModule05IntegrationContractsE2e: Module = {
  id: 'testing-05-integration-e2e',
  number: 3,
  title: 'Ephemeral Integration Suites, Contract Gates & Resilient Browser E2E',
  subtitle:
    'Replace deceptive repository mocks with tmpfs Testcontainers, decouple microservices via Consumer-Driven Contract Testing (Pact Broker can-i-deploy, OpenAPI Bi-Directional gates & Protobuf buf checks), eliminate browser End-to-End (E2E) flakes with Playwright Actionability, isolated BrowserContexts, HAR replay & Trace Viewer forensics, and explore ContractAndE2eFlakeLab.',
  prerequisites:
    'testing-04-foundations-bva (Equivalence Partitioning, Boundary Value Analysis & Clean Unit Anatomy) and testing-01-pyramids (Hermetic Test Pyramid, Test Doubles & Mutation Testing).',
  status: 'ready',
  topics: [ephemeralIntegrationAndContractsTopic, playwrightE2eAndFlakeTriageTopic],
};
