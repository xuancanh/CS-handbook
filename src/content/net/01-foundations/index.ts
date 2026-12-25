import type { Module } from '@/types/content';
import { packetSwitchingAndLayeringTopic } from './packetSwitchingAndLayering';
import { delayAndBdpTopic } from './delayAndBdp';

export const netModule01Foundations: Module = {
  id: '01-foundations',
  number: 1,
  title: 'Network Foundations, Packet Switching & Layering',
  subtitle:
    'Start from bits and wires: why packet switching and statistical multiplexing beat dedicated circuits, how the 5-layer Internet stack encapsulates messages, the End-to-End Principle, nodal delay anatomy, queueing blowup, and Bandwidth–Delay Product.',
  prerequisites:
    'Basic programming and binary/bytes intuition (1 byte = 8 bits). Zero networking jargon assumed.',
  status: 'ready',
  topics: [packetSwitchingAndLayeringTopic, delayAndBdpTopic],
};
