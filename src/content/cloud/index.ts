import type { Subject } from '@/types/content';
import { cloudModule04Foundations } from './04-cloud-foundations-regions-compute';
import { cloudModule01NitroVpc } from './01-hypervisors-nitro-vpc-dataplane';
import { cloudModule05Storage } from './05-cloud-storage-block-object-file';
import { cloudModule06NetworkingMesh } from './06-cloud-networking-lb-cdn-mesh';
import { cloudModule07ServerlessGpu } from './07-serverless-faas-gpu-batch';
import { cloudModule02K8sControlPlane } from './02-kubernetes-control-plane-internals';
import { cloudModule08IacObs } from './08-iac-gitops-iam-observability';
import { cloudModule03AutoscalingFinops } from './03-autoscaling-finops-disaster-recovery';

export const cloudComputingSubject: Subject = {
  id: 'cloud-computing',
  title: 'Cloud Computing',
  shortTitle: 'Cloud Computing',
  description:
    'Complete 8-chapter course from Cloud Foundations (Regions, AZs, Control/Data Isolation & Bare-Metal/VM/Container Spectrum) through AWS Nitro & VPC SDN Dataplanes, Block/Object/POSIX Storage (EBS/S3/EFS), L4/L7 Load Balancers, Anycast CDNs & Service Mesh, Serverless FaaS/Isolates & GPU Batch Scheduling, Kubernetes Control Plane Internals, IaC/GitOps/IAM/OpenTelemetry, and Karpenter Autoscaling, FinOps & Multi-Region DR.',
  status: 'active',
  modules: [
    { ...cloudModule04Foundations, number: 1 },
    { ...cloudModule01NitroVpc, number: 2 },
    { ...cloudModule05Storage, number: 3 },
    { ...cloudModule06NetworkingMesh, number: 4 },
    { ...cloudModule07ServerlessGpu, number: 5 },
    { ...cloudModule02K8sControlPlane, number: 6 },
    { ...cloudModule08IacObs, number: 7 },
    { ...cloudModule03AutoscalingFinops, number: 8 },
  ],
};
