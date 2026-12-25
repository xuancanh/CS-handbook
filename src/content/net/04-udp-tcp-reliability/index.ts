import type { Module } from '@/types/content';
import { udpAndReliableArqTopic } from './udpAndReliableArq';
import { tcpStateAndLossRecoveryTopic } from './tcpStateAndLossRecovery';

export const netModule04UdpTcp: Module = {
  id: '04-udp-tcp-reliability',
  number: 4,
  title: 'Transport Layer — UDP, TCP State Machine & Reliable Delivery',
  subtitle:
    'Ports & 5-tuple demultiplexing, 8-byte UDP datagrams, Stop-and-Wait trace & utilization math, interactive Go-Back-N vs. Selective Repeat lab, byte-stream Seq/Ack math, 3-Way Handshake, SYN/Accept queues, 4-Way Teardown & TIME_WAIT/CLOSE_WAIT forensics, rwnd Window Scaling, Jacobson/Karels RTO, SACK, the 40 ms Nagle+Delayed ACK trap, POSIX socket tuning, SYN Cookies, and RACK-TLP (RFC 8985).',
  prerequisites:
    'Computer Networks Chapters 1–3 (5-Layer Stack, BDP & RTT, Ethernet, IP Best-Effort Delivery, MTU/PMTUD, and NAT).',
  status: 'ready',
  topics: [udpAndReliableArqTopic, tcpStateAndLossRecoveryTopic],
};
