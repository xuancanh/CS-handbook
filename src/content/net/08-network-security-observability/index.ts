import type { Module } from '@/types/content';
import { networkSecurityAndDdosTopic } from './networkSecurityAndDdos';
import { productionForensicsPlaybookTopic } from './productionForensicsPlaybook';

export const netModule08SecurityObservability: Module = {
  id: '08-network-security-observability',
  number: 9,
  title: 'Network Security, DDoS Defense & Production Forensics',
  subtitle:
    'Network threat models, L3–L7 DDoS taxonomy (UDP amplification, BCP 38/uRPF, RTBH & BGP FlowSpec, SYN floods, HTTP/2 Rapid Reset & CONTINUATION Flood), Linux packet RX (NAPI/ksoftirqd) & 100 Gbps eBPF/XDP scrubbing, nf_conntrack exhaustion, SPIFFE/SPIRE Zero-Trust mTLS, WireGuard Noise_IKpsk2, Staff forensics toolkit (ss -ti, TCP dual-queue listen model, tcpdump, mtr, ethtool -S, kfree_skb/pwru/Hubble), 4-incident triage lab, BDP/sysctl tuning, HFT kernel bypass, and PTP precision clock sync.',
  prerequisites:
    'Computer Networks Chapters 1–8 (Full L2–L7 stack, IP/BGP, TCP/UDP, CUBIC/BBR, DNS/TLS 1.3/QUIC, Clos/VXLAN/eBPF, SDN & P4).',
  status: 'ready',
  topics: [networkSecurityAndDdosTopic, productionForensicsPlaybookTopic],
};
