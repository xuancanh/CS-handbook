import type { Module } from '@/types/content';
import { iacAndGitOpsDeliveryTopic } from './iacAndGitOpsDelivery';
import { cloudIamSecretsAndObservabilityTopic } from './cloudIamSecretsAndObservability';

export const cloudModule08IacObs: Module = {
  id: 'cloud-08-iac-obs',
  number: 7,
  title: 'Infrastructure as Code, GitOps Delivery, Cloud IAM & Fleet Observability',
  subtitle:
    'Declarative vs. Imperative Infrastructure as Code (IaC), Immutable Packer Golden Images, Terraform dependency DAGs, S3/DynamoDB remote state locking & drift vs. Crossplane continuous Kubernetes reconciliation, Blue-Green vs. Canary & ArgoCD GitOps automated SLO rollback, Cloud IAM policy lattices, OIDC workload identity federation & SCP guardrails, KMS Envelope Encryption with DEK caching, Fleet OpenTelemetry high-cardinality bounds & tail-based sampling, and interactive IacDriftAndGitOpsLab.',
  prerequisites:
    'cloud-04-foundations (Regions, Availability Zones, Control-Plane vs. Data-Plane Static Stability, Shared Responsibility Model, and Compute Isolation Spectrum) and cloud-02-k8s-control-plane (Kubernetes level-triggered reconciliation, API Server resourceVersion, etcd Raft MVCC, and admission control).',
  status: 'ready',
  topics: [iacAndGitOpsDeliveryTopic, cloudIamSecretsAndObservabilityTopic],
};
