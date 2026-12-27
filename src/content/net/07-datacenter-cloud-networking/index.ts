import type { Module } from '@/types/content';
import { closAndLoadBalancingTopic } from './closAndLoadBalancing';
import { cloudOverlaysSdnAndAiFabricsTopic } from './cloudOverlaysSdnAndAiFabrics';

export const netModule07DatacenterCloud: Module = {
  id: '07-datacenter-cloud-networking',
  number: 7,
  title: 'Datacenter Fabrics, Load Balancing, Cloud VPCs & AI GPU Networks',
  subtitle:
    'Worked k=4 Fat-Tree & Clos full bisection bandwidth, 5-tuple ECMP polarization & elephant collisions, interactive Clos & L4 DSR vs. L7 Proxy lab, BGP Anycast + Maglev/Katran DSR vs. Envoy/gRPC xDS, VXLAN/Geneve 50-byte L3 MTU math, BGP EVPN vs. HFT IP Multicast, SmartNICs/DPUs, NVMe-oF storage & Cross-AZ physics, SDN architectural handoff (→ Ch 8), Linux eBPF & Cilium, and frontier AI GPU fabrics (GPUDirect RDMA, PFC deadlocks, Rail-Clos, NVLink/UALink, Spectrum-X, UEC, AWS EFA/SRD & Google Falcon).',
  prerequisites:
    'Computer Networks Chapters 1–6 (Ethernet/VLAN/STP, IP/BGP, UDP/TCP, CUBIC/BBR/DCTCP, DNS, TLS 1.3, HTTP/2 & QUIC).',
  status: 'ready',
  topics: [closAndLoadBalancingTopic, cloudOverlaysSdnAndAiFabricsTopic],
};
