import type { Module } from '@/types/content';
import { aimdAndClassicTcpTopic } from './aimdAndClassicTcp';
import { bufferbloatCubicBbrDatacenterTopic } from './bufferbloatCubicBbrDatacenter';

export const netModule05CongestionControl: Module = {
  id: '05-congestion-control',
  number: 5,
  title: 'TCP Congestion Control — AIMD, CUBIC, BBR & ECN',
  subtitle:
    'From the 1986 Internet congestion collapse and Chiu–Jain’s AIMD proof to Slow Start, Fast Recovery, the Mathis 10 Gbps limit, Bufferbloat, router buffer sizing, CoDel/FQ-CoDel, ECN, Linux CUBIC, Google BBRv1–v3, datacenter DCTCP/TIMELY/Swift, and Internet L4S + AccECN.',
  prerequisites:
    'Chapters 1–4 (packet switching, BDP, RTT, queueing delay, IP best-effort drops, UDP, TCP 3WHS, rwnd flow control, sliding windows, Fast Retransmit, SACK, RTO).',
  status: 'ready',
  topics: [aimdAndClassicTcpTopic, bufferbloatCubicBbrDatacenterTopic],
};
