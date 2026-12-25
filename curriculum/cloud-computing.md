# Curriculum: Cloud Computing (Expanded 8-Chapter Track)

> **Area:** 05 · Networks and Distribution · **Track:** Cloud Foundations & Compute, Nitro/VPC Offload, Storage, Load Balancing/CDNs/Mesh, Serverless & GPU Batch, Kubernetes Internals, IaC/GitOps/IAM/Observability, and Autoscaling/FinOps/DR  
> **Audience:** Graduate students & Staff/Principal Engineers  
> **Format:** 8 Chapters · 8 Bespoke Interactive Labs · Slide Mode & Reference Mode

---

## Chapters & Bespoke Step-0 POE Labs

1. **Ch 1 · Cloud Foundations, Regions/AZs & Compute Spectrum (`04-cloud-foundations-regions-compute` · `cloudModule04Foundations`)** — `IaaS`/`PaaS`/`SaaS`/`FaaS`, Regions vs Availability Zones vs Edge Zones, Control-Plane vs Data-Plane isolation, Shared Responsibility Model, Bare Metal vs VMs vs Containers vs MicroVMs. Lab: `CloudRegionsIsolationLab`.
2. **Ch 2 · Hypervisors, AWS Nitro Offload & VPC Overlay Dataplanes (`01-hypervisors-nitro-vpc-dataplane` · `cloudModule01NitroVpc`)** — AWS Nitro PCIe offload, KVM/VFIO SR-IOV, VPC `VXLAN`/`Geneve` SDN encapsulation, MTU overhead & ENI/NAT/TGW hairpins. Lab: `NitroVpcDataplaneLab`.
3. **Ch 3 · Cloud Storage: Block, Object & Distributed File Systems (`05-cloud-storage-block-object-file` · `cloudModule05Storage`)** — Block Storage (EBS NVMe replication, IOPS/throughput/burst credits, CoW snapshots), Object Storage (`S3` 11-nines Reed–Solomon erasure coding, strong read-after-write, multipart, Glacier), and Distributed POSIX File Systems (`EFS`/`FSx Lustre`). Lab: `CloudStorageTiersLab`.
4. **Ch 4 · Cloud Networking: L4/L7 Load Balancers, CDNs & Service Mesh (`06-cloud-networking-lb-cdn-mesh` · `cloudModule06NetworkingMesh`)** — L4 (NLB/Maglev DSR) vs L7 (ALB/Envoy), Anycast/GeoDNS/CDN Edge POPs & Origin Shielding, PrivateLink/VPC Peering vs TGW, and Service Mesh (Envoy `xDS`, mTLS, Sidecar vs eBPF Ambient Mesh). Lab: `CloudLbMeshRoutingLab`.
5. **Ch 5 · Serverless, FaaS, Edge Isolates & GPU Batch Fleets (`07-serverless-faas-gpu-batch` · `cloudModule07ServerlessGpu`)** — FaaS event-driven scaling, Cold Starts (`SnapStart`/Firecracker VM memory snapshots), V8 Isolates/Wasm edge (`Workers`), EventBridge/SQS concurrency cliffs, and Batch/GPU scheduling (`Kueue`/`Slurm`/Ray topology awareness). Lab: `ServerlessColdStartGpuLab`.
6. **Ch 6 · Kubernetes Control Plane Internals (`etcd`/Scheduler/CNI/CSI) (`02-kubernetes-control-plane-internals` · `cloudModule02K8sControlPlane`)** — Level-triggered reconciliation, API Server watch cache & `etcd` Raft MVCC (`8 GiB` quota), `kube-scheduler` plugins, `iptables` vs Cilium eBPF CNI, and CSI lifecycle. Lab: `K8sControlPlaneLab`.
7. **Ch 7 · IaC, GitOps, Cloud IAM & Fleet Observability (`08-iac-gitops-iam-observability` · `cloudModule08IacObs`)** — Declarative vs Imperative IaC (Terraform state locking/DAG/drift, Crossplane reconciliation), Immutable Packer Golden Images, Canary/Blue-Green ArgoCD GitOps, Cloud IAM/Federation/KMS, and OpenTelemetry logs/metrics/traces pipelines. Lab: `IacDriftAndGitOpsLab`.
8. **Ch 8 · Autoscaling, FinOps Economics & Multi-Region DR (`03-autoscaling-finops-disaster-recovery` · `cloudModule03AutoscalingFinops`)** — HPA/VPA/KEDA, Karpenter JIT bin-packing, Spot 2-min drains, Cloud FinOps/cross-AZ egress, and Multi-Region DR (`RPO`/`RTO`, Pilot Light/Warm Standby/Active-Active & Game Days). Lab: `AutoscalingFinopsDrLab`.
