import type { Module } from '@/types/content';
import { accessMatrixAndCapabilitiesTopic } from './accessMatrixAndCapabilities';
import { rbacAbacRebacAndPolicyTopic } from './rbacAbacRebacAndPolicy';
import { zanzibarLeopardAndZookiesTopic } from './zanzibarLeopardAndZookies';

export const secModule03AccessControl: Module = {
  id: 'sec-03-access-control',
  number: 3,
  title: 'Access Control, Capabilities & Google Zanzibar',
  subtitle:
    'From Lampson’s Access Matrix and ACL vs. Object Capability (O-cap) duality in FreeBSD Capsicum and WASI preopens, to RBAC/ABAC/ReBAC and OPA/Rego vs. SMT-verified AWS Cedar, through Google Zanzibar tuples, Leopard reachability, and Zookie consistency.',
  prerequisites:
    'Chapters 1–2 (sec-01-threat-modeling: Confused Deputy, Zero Trust; sec-02-identity-authentication: OAuth 2.1, OIDC, SPIFFE).',
  status: 'ready',
  topics: [
    accessMatrixAndCapabilitiesTopic,
    rbacAbacRebacAndPolicyTopic,
    zanzibarLeopardAndZookiesTopic,
  ],
};
