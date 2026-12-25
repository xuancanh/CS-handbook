import type { Module } from '@/types/content';
import { hardwareVirtualizationAndNitroTopic } from './hardwareVirtualizationAndNitro';
import { vpcOverlaySdnAndDataplaneTopic } from './vpcOverlaySdnAndDataplane';

export const cloudModule01NitroVpc: Module = {
  id: 'cloud-01-nitro-vpc',
  number: 1,
  title: 'Hypervisors, AWS Nitro Offload & VPC Overlay Dataplanes',
  subtitle:
    'Hardware virtualization vs. cloud multi-tenancy, KVM/VFIO and SR-IOV Virtual Functions guarded by the IOMMU, AWS Nitro dedicated PCIe offload cards (VPC, EBS NVMe, Local SSD, Security Chip), VPC Overlay SDN (VXLAN/Geneve headers, IP Mapping Service, MTU overhead & PMTUD blackholes), and ENI / NAT / Transit Gateway hairpin traps.',
  prerequisites:
    'None — Chapter 1 starts from bare-metal x86/ARM server hardware, virtual memory, and TCP/IP packet fundamentals.',
  status: 'ready',
  topics: [hardwareVirtualizationAndNitroTopic, vpcOverlaySdnAndDataplaneTopic],
};
