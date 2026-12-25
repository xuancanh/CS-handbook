import type { Module } from '@/types/content';
import { controlPlaneCoreTopic } from './apiServerEtcdAndReconciliation';
import { schedulingNetworkingStorageTopic } from './schedulerCniCsiAndLab';

export const cloudModule02K8sControlPlane: Module = {
  id: 'cloud-02-k8s-control-plane',
  number: 2,
  title: 'Kubernetes Control Plane Internals, etcd, Scheduler, CNI & CSI',
  subtitle:
    'Declarative level-triggered reconciliation (Spec vs. Status) & SharedInformers; kube-apiserver optimistic concurrency (resourceVersion / 409 Conflict), admission webhooks & Watch Bookmarks; etcd Raft quorum + BoltDB MVCC compaction & 8 GiB space quota; kube-scheduler filter/score queues; CNI iptables O(N) vs. Cilium eBPF O(1) hash maps; CSI attach/stage/publish lifecycle; and interactive K8sControlPlaneLab.',
  prerequisites:
    'cloud-01-nitro-vpc (AWS Nitro PCIe hardware offload, KVM/VFIO, SR-IOV, VPC VXLAN/Geneve overlays, and ENI routing).',
  status: 'ready',
  topics: [controlPlaneCoreTopic, schedulingNetworkingStorageTopic],
};
