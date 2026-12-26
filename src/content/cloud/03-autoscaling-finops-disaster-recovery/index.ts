import type { Module } from '@/types/content';
import { autoscalingAndNodeProvisioningTopic } from './autoscalingAndSpotProvisioning';
import { finopsAndDisasterRecoveryTopic } from './finopsDisasterRecoveryAndLab';

export const cloudModule03AutoscalingFinops: Module = {
  id: 'cloud-03-autoscaling-finops',
  number: 8,
  title: 'Cloud Autoscaling, FinOps Economics & Multi-Region Disaster Recovery',
  subtitle:
    'Horizontal Pod Autoscaler (HPA) scrape lag & cold-start hysteresis, Vertical Pod Autoscaler (VPA) In-Place Resize, event-driven KEDA queue scaling, Karpenter JIT bin-packing vs. Cluster Autoscaler, EC2 Spot 2-minute graceful drains & PodDisruptionBudgets, Cloud FinOps commitment amortization & $0.02/GB cross-AZ egress traps, Multi-Region DR (RPO/RTO) tiers & Game Days, and interactive AutoscalingFinopsDrLab.',
  prerequisites:
    'Chapters 1–7: cloud-04-foundations (Regions/AZs & Static Stability), cloud-01-nitro-vpc (Nitro & VPC cross-AZ routing), cloud-05-storage (Block/Object DR), cloud-06-networking-mesh (Anycast/GeoDNS & LBs), cloud-07-serverless-gpu (Cold starts & Batch), cloud-02-k8s-control-plane (kube-scheduler, EndpointSlices & PDBs), and cloud-08-iac-obs (IaC, GitOps & OpenTelemetry).',
  status: 'ready',
  topics: [autoscalingAndNodeProvisioningTopic, finopsAndDisasterRecoveryTopic],
};
