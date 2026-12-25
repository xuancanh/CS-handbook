import type { Module } from '@/types/content';
import { sdnArchitectureAndControllersTopic } from './sdnArchitectureAndControllers';
import { virtualSwitchingWanTeAndP4Topic } from './virtualSwitchingWanTeAndP4';

export const netModule10SdnProgrammable: Module = {
  id: 'net-10-sdn-programmable',
  number: 8,
  title: 'Software-Defined Networking (SDN) & Programmable Data Planes',
  subtitle:
    'Control-plane vs. data-plane decoupling, 3-layer SDN architecture (Northbound REST/gRPC vs. Southbound OpenFlow, P4Runtime, gNMI/NETCONF & OVSDB), multi-table TCAM Match–Action pipelines & reactive Packet-In limits, distributed Raft-replicated SDN controllers (ONOS, OpenDaylight, OVN) & headless survivability, Open vSwitch (OVS) Megaflow caches vs. OVS-DPDK & SmartNIC TC flower offload, Google B4 & Microsoft SWAN WAN Traffic Engineering, Andromeda & AWS Nitro Cloud VPCs, RMT/PISA/P4_16 programmable ASICs with In-Band Network Telemetry (INT), Formal Network Verification (HSA, VeriFlow, Batfish), and the interactive Step-0 POE pipeline & TE lab.',
  prerequisites:
    'net-03-ip-routing-bgp, net-07-datacenter-cloud (IP/CIDR/OSPF/BGP routing, Clos fabrics, ECMP, and VXLAN/EVPN overlays).',
  status: 'ready',
  topics: [sdnArchitectureAndControllersTopic, virtualSwitchingWanTeAndP4Topic],
};
