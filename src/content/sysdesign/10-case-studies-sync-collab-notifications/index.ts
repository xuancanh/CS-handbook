import type { Module } from '@/types/content';
import { cloudFileSyncAndCollaborativeEditingTopic } from './cloudFileSyncAndCollaborativeEditing';
import { notificationEngineAndCapstoneLabTopic } from './notificationEngineAndCapstoneLab';

export const sysdModule10SyncCollabNotifications: Module = {
  id: 'sysd-10-sync-collab-notifications',
  number: 10,
  title: 'Flagship Case Studies III: Cloud File Sync, Collaborative Workspaces & Real-Time Notifications',
  subtitle:
    'Worked Staff/Principal capstone blueprints with capacity/bandwidth math, protocols, failure modes, and 2024–2026 SOTA: Cloud File Sync (Dropbox split SQL metadata vs. S3 SHA-256 content-addressed block store, FastCDC / Rabin boundary-shift immunity, delta sync, conflict copies), Collaborative Workspaces (Google Docs / Figma OT TP1 vs. Sequence CRDTs, tombstone snapshot compaction, ephemeral presence, and local-first engines Zero, ElectricSQL, and Yjs), and 100M-DAU Notification Engine (isolated P0_OTP / P1 / P2 priority lanes, idempotent dedup, frequency caps, provider circuit breakers, APNs/FCM HTTP/2 backpressure, 410 token pruning, and TTL shedding).',
  prerequisites:
    'sysd-08-realtime-geo-payments, sysd-04-resilience-cells, sysd-09-multitenant-gateways-metering (Flagship Case Studies II, Resilience & Shuffle-Sharded Cells, Multi-Tenant Gateways & Metering).',
  status: 'ready',
  topics: [cloudFileSyncAndCollaborativeEditingTopic, notificationEngineAndCapstoneLabTopic],
};
