import type { Module } from '@/types/content';
import { cloudIamAlgebraAndEscalationTopic } from './cloudIamAlgebraAndEscalation';
import { containerIsolationAndBreakoutsTopic } from './containerIsolationAndBreakouts';
import { k8sRbacPodSecurityAndMicroVmsTopic } from './k8sRbacPodSecurityAndMicroVms';

export const secModule06CloudK8sSec: Module = {
  id: 'sec-06-cloud-k8s-sec',
  number: 8,
  title: 'Cloud IAM, Containers & Kubernetes Security',
  subtitle:
    'From Cloud Identity and Access Management (IAM) policy intersection algebra (Explicit Deny > SCP > Permissions Boundary > Session > Identity/Resource), iam:PassRole escalation, and sts:ExternalId Confused Deputy defenses to Linux namespaces, cgroups v2, capabilities, seccomp-bpf, container breakouts, Kubernetes RBAC, Pod Security Standards, and Firecracker / gVisor / AWS Nitro Enclave isolation.',
  prerequisites:
    'Chapters 2–7 (sec-02-identity-authentication: OIDC & JWTs; sec-03-access-control: Confused Deputy & policy engines; sec-11-formal-models-mac-ifc: MAC/SELinux & IFC; sec-04-memory-corruption: OS kernel exploits & Dirty Pipe; sec-05-web-app-sec: SSRF & IMDSv2; sec-09-api-deser-races: API authz & deserialization).',
  status: 'ready',
  topics: [
    cloudIamAlgebraAndEscalationTopic,
    containerIsolationAndBreakoutsTopic,
    k8sRbacPodSecurityAndMicroVmsTopic,
  ],
};
