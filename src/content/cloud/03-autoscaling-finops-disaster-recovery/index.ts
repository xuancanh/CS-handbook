import type { Module } from '@/types/content';
import { autoscalingAndNodeProvisioningTopic } from './autoscalingAndSpotProvisioning';
import { finopsAndDisasterRecoveryTopic } from './finopsDisasterRecoveryAndLab';

export const cloudModule03AutoscalingFinops: Module = {
  id: 'cloud-03-autoscaling-finops',
  number: 3,
  title: 'Cloud Autoscaling, FinOps Economics & Multi-Region Disaster Recovery',
  subtitle:
    'Horizontal Pod Autoscaler (HPA) scrape lag & cold-start hysteresis, Vertical Pod Autoscaler (VPA) In-Place Resize, event-driven KEDA queue scaling, Karpenter JIT bin-packing vs. Cluster Autoscaler, EC2 Spot 2-minute graceful drains & PodDisruptionBudgets, Cloud FinOps commitment amortization & $0.02/GB cross-AZ egress traps, Multi-Region DR (RPO/RTO) tiers & Game Days, and interactive AutoscalingFinopsDrLab.',
  prerequisites:
    'cloud-01-nitro-vpc (AWS Nitro offload & VPC cross-AZ networking) and cloud-02-k8s-control-plane (kube-apiserver, etcd, kube-scheduler & EndpointSlices).',
  status: 'ready',
  topics: [autoscalingAndNodeProvisioningTopic, finopsAndDisasterRecoveryTopic],
};
