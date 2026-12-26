import type { Module } from '@/types/content';
import { controlPlaneCoreTopic } from './apiServerEtcdAndReconciliation';
import { schedulingNetworkingStorageTopic } from './schedulerCniCsiAndLab';

export const cloudModule02K8sControlPlane: Module = {
  id: 'cloud-02-k8s-control-plane',
  number: 6,
  title: 'Kubernetes Control Plane Internals, etcd, Scheduler, CNI & CSI',
  subtitle:
    'Declarative level-triggered reconciliation (Spec vs. Status) & SharedInformers; kube-apiserver optimistic concurrency (resourceVersion / 409 Conflict), admission webhooks & Watch Bookmarks; etcd Raft quorum + BoltDB MVCC compaction & 8 GiB space quota; kube-scheduler filter/score queues; CNI iptables O(N) vs. Cilium eBPF O(1) hash maps; CSI attach/stage/publish lifecycle; and interactive K8sControlPlaneLab.',
  prerequisites:
    'cloud-04-foundations (Control vs. Data Plane & Compute Isolation), cloud-01-nitro-vpc (AWS Nitro PCIe offload, VPC overlays & eBPF host bypass), cloud-05-storage (Block Storage & EBS/CSI foundations), and cloud-06-networking-mesh (L4/L7 Load Balancers & Service Mesh).',
  status: 'ready',
  topics: [controlPlaneCoreTopic, schedulingNetworkingStorageTopic],
};
