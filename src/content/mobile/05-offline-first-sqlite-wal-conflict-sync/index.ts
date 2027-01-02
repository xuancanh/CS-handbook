import type { Module } from '@/types/content';
import { sqliteLocalStorageTopic } from './sqliteLocalStorage';
import { outboxDeltaCrdtSyncTopic } from './outboxDeltaCrdtSync';

export const mobModule05OfflineSqliteSync: Module = {
  id: '05-offline-first-sqlite-wal-conflict-sync',
  number: 5,
  title: 'Offline-First, SQLite WAL & Conflict Sync',
  subtitle:
    'Local-first architecture, SQLite WAL concurrency and crash recovery, FTS5 full-text search, SQLCipher page encryption, transactional outbox queues, delta sync cursors, and LWW / vector-clock / CRDT conflict resolution.',
  prerequisites:
    'Basic relational SQL tables/transactions and familiarity with HTTP REST APIs.',
  status: 'ready',
  topics: [sqliteLocalStorageTopic, outboxDeltaCrdtSyncTopic],
};
