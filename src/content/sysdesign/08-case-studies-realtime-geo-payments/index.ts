import type { Module } from '@/types/content';
import { realtimeChatAndGeoRideTopic } from './realtimeChatAndGeoRide';
import { videoStreamingAndPaymentsLedgerTopic } from './videoStreamingAndPaymentsLedger';

export const sysdModule08RealtimeGeoPayments: Module = {
  id: 'sysd-08-realtime-geo-payments',
  number: 8,
  title: 'Flagship Case Studies II: Real-Time, Geospatial, Media & Payments',
  subtitle:
    'Worked Staff/Principal end-to-end blueprints with capacity math, storage schemas, sequence flows, and failure modes: Real-Time Chat & Presence (sticky WebSocket gateways, Redis Pub/Sub vs. Kafka fanout, per-conversation monotonic sequence IDs, heartbeat presence storm suppression, MLS E2EE), Geospatial Ride-Hailing (5s GPS writes, Geohash vs. Quadtree vs. Uber H3 hexagonal grid, ephemeral RAM driver index vs. persistent trip DB, atomic dispatch lock), Video Upload, Transcoding & Streaming CDN (pre-signed S3 multipart chunking, GOP-aligned parallel DAG encoding, CMAF HLS/DASH ABR segments at CDN edge), and Global Double-Entry Payments Ledger (immutable ΣDebits = ΣCredits invariant, idempotent PSP execution, K-bucket hot-account sharding & T+1 reconciliation).',
  prerequisites:
    'sysd-07-internet-cases, sysd-04-resilience-cells (Flagship Case Studies I: Internet-Scale Data & Feeds; Rate Limiting, Overload Protection & Cell-Based Shuffle Sharding).',
  status: 'ready',
  topics: [realtimeChatAndGeoRideTopic, videoStreamingAndPaymentsLedgerTopic],
};
