import type { Module } from '@/types/content';
import { hardwareVirtualizationAndNitroTopic } from './hardwareVirtualizationAndNitro';
import { vpcOverlaySdnAndDataplaneTopic } from './vpcOverlaySdnAndDataplane';

export const cloudModule01NitroVpc: Module = {
  id: 'cloud-01-nitro-vpc',
  number: 2,
  title: 'Hypervisors, AWS Nitro Offload & VPC Overlay Dataplanes',
  subtitle:
    'Hardware virtualization vs. cloud multi-tenancy, KVM/VFIO and SR-IOV Virtual Functions guarded by the IOMMU, AWS Nitro dedicated PCIe offload cards (VPC, EBS NVMe, Local SSD, Security Chip), VPC Overlay SDN (VXLAN/Geneve headers, IP Mapping Service, MTU overhead & PMTUD blackholes), and ENI / NAT / Transit Gateway hairpin traps.',
  prerequisites:
    'cloud-04-foundations (Regions, Availability Zones, Control/Data Isolation & Compute Spectrum: Bare Metal, VMs, Containers, MicroVMs).',
  status: 'ready',
  topics: [hardwareVirtualizationAndNitroTopic, vpcOverlaySdnAndDataplaneTopic],
};
