import type { Module } from '@/types/content';
import { cellularRrcEnergyTopic } from './cellularRrcEnergy';
import { backgroundSchedulingPushTopic } from './backgroundSchedulingPush';

export const mobModule06BatteryRrcPush: Module = {
  id: '06-background-battery-cellular-rrc-push',
  number: 6,
  title: 'Background Work, Battery, Cellular RRC & Push',
  subtitle:
    'Cellular RRC state machines and tail-energy physics, Wi-Fi vs. LTE vs. 5G power profiles, C-DRX, Wi-Fi to 5G handoffs with QUIC, Android Doze and WorkManager vs. iOS BGTaskScheduler, APNs/FCM push budgets, and battery triage.',
  prerequisites:
    'Basic understanding of HTTP/TCP connections and Chapter 5 (Offline-First & Outbox Queues).',
  status: 'ready',
  topics: [cellularRrcEnergyTopic, backgroundSchedulingPushTopic],
};
