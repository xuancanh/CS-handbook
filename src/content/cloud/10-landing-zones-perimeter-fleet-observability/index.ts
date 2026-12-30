import type { Module } from '@/types/content';
import { landingZonesScpsAndCloudPerimeterTopic } from './landingZonesScpsAndCloudPerimeter';
import { fleetObservabilitySovereignKmsAndLabTopic } from './fleetObservabilitySovereignKmsAndLab';

export const cloudModule10LandingZoneObs: Module = {
  id: 'cloud-10-landing-zones-obs',
  number: 9,
  title: 'Multi-Account Landing Zones, Cloud Security Perimeter & Fleet Observability',
  subtitle:
    'Single-account blast radius vs. account-per-workload AWS Organizations / GCP Folders landing zones & the four telemetry signals (metrics, logs, traces, continuous profiles), organizational SCP policy-intersection bounds & trace tail-sampling variance/buffer math, Cloud Perimeter inspection (WAF, GWLB GENEVE UDP 6081, VPC Flow Logs, CloudTrail WORM, bastionless SSM), OTel Collector trace_id fan-in, tail-sampling routers & TSDB cardinality RAM bounds, cross-account PrivateLink governance, BYOK vs. HYOK (XKS) sovereign KMS boundaries, 2024–2026 SOTA (OTel eBPF continuous profiler, CNAPP posture graphs, Landing Zone as Code), lateral-movement & bill-runaway postmortems, and interactive LandingZoneObservabilityLab.',
  prerequisites:
    'cloud-04-foundations (Ch 1: Regions, AZs & Shared Responsibility), cloud-01-nitro-vpc (Ch 2: Nitro & VPC Geneve overlays), cloud-06-networking-mesh (Ch 5: L4/L7 LBs & PrivateLink), and cloud-08-iac-obs (Ch 8: IaC, IAM/KMS Envelope Encryption & OpenTelemetry Basics).',
  status: 'ready',
  topics: [landingZonesScpsAndCloudPerimeterTopic, fleetObservabilitySovereignKmsAndLabTopic],
};
