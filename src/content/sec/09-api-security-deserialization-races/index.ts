import type { Module } from '@/types/content';
import { apiAuthorizationAndTaintTheoryTopic } from './apiAuthorizationAndTaintTheory';
import { deserializationSstiAndPathTrapsTopic } from './deserializationSstiAndPathTraps';
import { racesStaticTaintAndProductionApiSecTopic } from './racesStaticTaintAndProductionApiSec';

export const secModule09ApiDeserRaces: Module = {
  id: 'sec-09-api-deser-races',
  number: 7,
  title: 'API Security, Deserialization, Races & Static Taint Auditing',
  subtitle:
    'Parser & state-machine trust boundaries beyond browser SOP, formal source-to-sink taint lattices, OWASP API flaws (BOLA, BFLA, Mass Assignment, GraphQL cost amplification), Java/Python/YAML deserialization & JS Prototype Pollution gadgets, SSTI & Zip Slip, polyglot parser differentials, HTTP/2 single-packet TOCTOU races, and Semgrep/CodeQL CI taint gates.',
  prerequisites:
    'Chapters 1–6 (sec-01-threat-modeling: Confused Deputy; sec-02-identity-authentication: JWT/OAuth; sec-03-access-control: RBAC/ReBAC/OPA; sec-11-formal-models-mac-ifc: Denning taint lattices; sec-05-web-app-sec: SOP, SQLi ASTs, Request Smuggling).',
  status: 'ready',
  topics: [
    apiAuthorizationAndTaintTheoryTopic,
    deserializationSstiAndPathTrapsTopic,
    racesStaticTaintAndProductionApiSecTopic,
  ],
};
