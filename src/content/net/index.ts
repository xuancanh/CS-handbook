import type { Subject } from '@/types/content';
import { netModule01Foundations } from './01-foundations';
import { netModule02LinkLayer } from './02-link-layer-ethernet';
import { netModule03IpRoutingBgp } from './03-ip-routing-bgp';
import { netModule04UdpTcp } from './04-udp-tcp-reliability';
import { netModule05CongestionControl } from './05-congestion-control';
import { netModule06DnsHttpQuic } from './06-dns-http-quic';
import { netModule07DatacenterCloud } from './07-datacenter-cloud-networking';
import { netModule08SecurityObservability } from './08-network-security-observability';
import { netModule09RealtimeRpcEdgeSatellite } from './09-realtime-rpc-edge-satellite';

export const computerNetworksSubject: Subject = {
  id: 'computer-networks',
  title: 'Computer Networks',
  shortTitle: 'Networks',
  description:
    'Complete 9-chapter Graduate & Staff/Principal networking course: from packet switching and BDP through Ethernet/ARP/VLAN/STP/Wi-Fi, IP/CIDR/OSPF/BGP/RPKI, UDP/TCP/SACK/RACK-TLP, AIMD/Bufferbloat/CUBIC/BBR/DCTCP, DNS/TLS 1.3 (ECH & PQ X25519MLKEM768)/HTTP/2/QUIC, Clos/DSR/VXLAN-EVPN/AI RoCEv2 & UEC, eBPF/XDP DDoS, WireGuard & Internet Outage Forensics, and gRPC/Zero-Copy Wire Formats, WebRTC/SFUs, CDN Edge & 5G/Starlink LEO/SRv6.',
  status: 'active',
  modules: [
    netModule01Foundations,
    netModule02LinkLayer,
    netModule03IpRoutingBgp,
    netModule04UdpTcp,
    netModule05CongestionControl,
    netModule06DnsHttpQuic,
    netModule07DatacenterCloud,
    netModule08SecurityObservability,
    netModule09RealtimeRpcEdgeSatellite,
  ],
};
