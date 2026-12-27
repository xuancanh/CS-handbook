import type { Module } from '@/types/content';
import { acidAndAnomaliesTopic } from './acidAndAnomalies';
import { concurrencyControlProtocolsTopic } from './concurrencyControlProtocols';

export const dbModule05TransactionsIsolation: Module = {
  id: '05-transactions-isolation',
  number: 6,
  title: 'Transactions, ACID & Concurrency Control',
  subtitle:
    'Unpack ACID honestly, prove conflict serializability via precedence graphs, dissect Dirty Reads through Write Skew, compare 2PL/OCC/MVCC (PostgreSQL vs. InnoDB), and master Serializable Snapshot Isolation (SSI).',
  prerequisites:
    'Chapters 1–5 (tables, tuples, relational constraints, slotted pages, buffer pool, B+Trees, LSM-Trees, and locks vs. latches).',
  status: 'ready',
  topics: [acidAndAnomaliesTopic, concurrencyControlProtocolsTopic],
};
