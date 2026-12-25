import type { Subject } from '@/types/content';
import { netModule01Foundations } from './01-foundations';
import { netModule02LinkLayer } from './02-link-layer-ethernet';
import { netModule03IpRoutingBgp } from './03-ip-routing-bgp';
import { netModule04UdpTcp } from './04-udp-tcp-reliability';
import { netModule05CongestionControl } from './05-congestion-control';
import { netModule06DnsHttpQuic } from './06-dns-http-quic';
import { netModule07DatacenterCloud } from './07-datacenter-cloud-networking';
import { netModule10SdnProgrammable } from './10-sdn-programmable-dataplanes';
import { netModule08SecurityObservability } from './08-network-security-observability';
import { netModule09RealtimeRpcEdgeSatellite } from './09-realtime-rpc-edge-satellite';

export const computerNetworksSubject: Subject = {
  id: 'computer-networks',
  title: 'Computer Networks',
  shortTitle: 'Networks',
  description:
    'Complete 10-chapter Graduate & Staff/Principal networking course: from packet switching and BDP through L1 Physics & Ethernet/ARP/VLAN/STP/Wi-Fi 7, IP/CIDR/OSPF/BGP/RPKI, UDP/TCP/SACK/RACK-TLP, AIMD/Bufferbloat/CUBIC/BBR/DCTCP, DNS/TLS 1.3 (ECH & PQ)/HTTP/2/QUIC, Clos/DSR/VXLAN-EVPN/AI RoCEv2 & UEC, Software-Defined Networking (OpenFlow, OVS/OVN, B4/SWAN, P4/INT & Formal Verification), eBPF/XDP DDoS & Outages, and gRPC/SBE, WebRTC/SFUs, CDN Edge & 5G/Starlink LEO/SRv6.',
  status: 'active',
  modules: [
    { ...netModule01Foundations, number: 1 },
    { ...netModule02LinkLayer, number: 2 },
    { ...netModule03IpRoutingBgp, number: 3 },
    { ...netModule04UdpTcp, number: 4 },
    { ...netModule05CongestionControl, number: 5 },
    { ...netModule06DnsHttpQuic, number: 6 },
    { ...netModule07DatacenterCloud, number: 7 },
    { ...netModule10SdnProgrammable, number: 8 },
    { ...netModule08SecurityObservability, number: 9 },
    { ...netModule09RealtimeRpcEdgeSatellite, number: 10 },
  ],
};
