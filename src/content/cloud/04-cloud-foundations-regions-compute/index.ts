import type { Module } from '@/types/content';
import { economicsServicesAndTopologyTopic } from './economicsServicesAndTopology';
import { controlDataPlaneSecurityAndComputeTopic } from './controlDataPlaneSecurityAndCompute';

export const cloudModule04Foundations: Module = {
  id: 'cloud-04-foundations',
  number: 1,
  title: 'Cloud Foundations, Regions/AZs & Compute Isolation Spectrum',
  subtitle:
    'On-Premise CapEx vs. Cloud OpEx & Spot excess capacity, Service Ownership Spectrum (IaaS, PaaS, FaaS, SaaS), Global Topology (Regions, Availability Zones with independent power/cooling/fiber, physical az-id mapping, and Edge POPs), Control-Plane vs. Data-Plane isolation & Static Stability N/(N−1) sizing, Shared Responsibility Security Model (IAM/IMDSv2), Compute Spectrum (Bare Metal, VMs, Containers, Firecracker MicroVMs), and interactive CloudRegionsIsolationLab.',
  prerequisites:
    'None — Chapter 1 starts from first principles (single-server racks, OS processes, and TCP/IP networking).',
  status: 'ready',
  topics: [economicsServicesAndTopologyTopic, controlDataPlaneSecurityAndComputeTopic],
};
