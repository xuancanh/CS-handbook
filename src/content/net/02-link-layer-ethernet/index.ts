import type { Module } from '@/types/content';
import { physicalLayerFoundationsTopic } from './physicalLayerFoundations';
import { framingEthernetArpTopic } from './framingEthernetArp';
import { switchingVlansWifiTopic } from './switchingVlansWifi';

export const netModule02LinkLayer: Module = {
  id: '02-link-layer-ethernet',
  number: 2,
  title: 'Physical & Link Layers: Signals, Ethernet, Switching & Wi-Fi',
  subtitle:
    'Layer 1 signals to Layer 2 frames: line coding (NRZ, Manchester, 64B/66B), PAM4 & QAM/OFDM modulation, Nyquist & Shannon–Hartley capacity, DWDM fiber & L1 FEC, framing, CRC-32, 48-bit MAC addresses, Ethernet II, ARP & GARP, self-learning L2 switches, STP, LACP/MLAG, 802.1Q VLANs, and Wi-Fi CSMA/CA, WPA3 & OFDMA/MLO.',
  prerequisites:
    'Chapter 1 (packet switching, 5-layer stack, encapsulation, transmission & propagation delay, BDP).',
  status: 'ready',
  topics: [
    physicalLayerFoundationsTopic,
    framingEthernetArpTopic,
    switchingVlansWifiTopic,
  ],
};
