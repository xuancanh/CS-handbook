import type { Module } from '@/types/content';
import { loadBalancersAndGlobalTrafficTopic } from './loadBalancersAndGlobalTraffic';
import { privateVpcAndServiceMeshTopic } from './privateVpcAndServiceMesh';

export const cloudModule06NetworkingMesh: Module = {
  id: 'cloud-06-networking-mesh',
  number: 4,
  title: 'Cloud Networking: L4/L7 Load Balancers, CDNs & Service Mesh',
  subtitle:
    'Layer 4 Load Balancers (NLB / Maglev ECMP consistent hashing + Direct Server Return GRE/Geneve encapsulation) vs. Layer 7 Load Balancers (ALB / Envoy TLS termination, HTTP/2 & gRPC stream demultiplexing, warm connection pools), Global Traffic Management (BGP Anycast vs. GeoDNS TTLs, CDN Edge POPs, cache-key normalization, Request Collapsing & Origin Shielding), Private VPC Connectivity (VPC Peering non-transitivity vs. Transit Gateway hub routing vs. PrivateLink asymmetric Hyperplane endpoints), Service Mesh (Envoy xDS control plane, SPIFFE SVID mTLS, sidecar 4× TCP tax vs. Cilium eBPF sockops & Istio Ambient ztunnel/Waypoint), and interactive CloudLbMeshRoutingLab.',
  prerequisites:
    'cloud-04-foundations (Regions, Availability Zones & static stability) and cloud-01-nitro-vpc (AWS Nitro PCIe offload, VPC Geneve overlays, ENIs & MTU fundamentals).',
  status: 'ready',
  topics: [loadBalancersAndGlobalTrafficTopic, privateVpcAndServiceMeshTopic],
};
