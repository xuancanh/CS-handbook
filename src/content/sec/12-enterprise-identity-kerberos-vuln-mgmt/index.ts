import type { Module } from '@/types/content';
import { kerberosAndActiveDirectoryPathsTopic } from './kerberosAndActiveDirectoryPaths';
import { secretsLifecycleAndWorkloadFederationTopic } from './secretsLifecycleAndWorkloadFederation';
import { vulnMgmtAtScaleBloodHoundAndArchReviewTopic } from './vulnMgmtAtScaleBloodHoundAndArchReview';

export const secModule12EnterpriseIdentityVulnMgmt: Module = {
  id: 'sec-12-enterprise-identity-vuln-mgmt',
  number: 9,
  title: 'Enterprise Identity, Kerberos, Lateral Movement, Secrets Lifecycle & Vulnerability Management',
  subtitle:
    'Fleet identity vs. static secrets, Kerberos 5 ticket cryptography (AS/TGS/AP), Pass-the-Ticket, Kerberoasting, Golden/Silver Tickets, AD CS ESC1/ESC8 & AD Tiering, Vault/KMS dynamic short-lived leases & OIDC/SPIFFE/Passkeys federation, BloodHound attack-path audits, and EPSS + CISA KEV + reachability vulnerability triage.',
  prerequisites:
    'Chapters 2, 3 & 8 (sec-02-identity-authentication: OAuth 2.1, OIDC, WebAuthn & SPIFFE; sec-03-access-control: RBAC & policy graphs; sec-06-cloud-k8s-sec: Cloud IAM & workload boundaries).',
  status: 'ready',
  topics: [
    kerberosAndActiveDirectoryPathsTopic,
    secretsLifecycleAndWorkloadFederationTopic,
    vulnMgmtAtScaleBloodHoundAndArchReviewTopic,
  ],
};
