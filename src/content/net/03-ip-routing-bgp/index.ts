import type { Module } from '@/types/content';
import { ipCidrAndNatTopic } from './ipCidrAndNat';
import { routingOspfAndBgpTopic } from './routingOspfAndBgp';

export const netModule03IpRoutingBgp: Module = {
  id: '03-ip-routing-bgp',
  number: 3,
  title: 'IP, CIDR Subnetting, Intra-Domain Routing & BGP',
  subtitle:
    'From flat MAC limits to hierarchical IPv4/IPv6 addressing, CIDR prefix aggregation, L2→L3 forwarding, Longest Prefix Match, PMTUD, NAT/DHCP/SLAAC/NAT64, OSPF Dijkstra SPF, BGP-4 policy/communities, and RPKI/ASPA security.',
  prerequisites:
    'Chapters 1–2 (packet switching, 5-layer stack, Ethernet frames, MAC addresses, ARP, L2 switches, VLANs).',
  status: 'ready',
  topics: [ipCidrAndNatTopic, routingOspfAndBgpTopic],
};
