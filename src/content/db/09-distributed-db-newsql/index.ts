import type { Module } from '@/types/content';
import { shardingAndDisaggregatedSqlTopic } from './shardingAndDisaggregatedSql';
import { newsqlArchitecturesTopic } from './newsqlArchitectures';

export const dbModule09DistributedNewSql: Module = {
  id: '09-distributed-db-newsql',
  number: 10,
  title: 'Distributed Databases & NewSQL Architectures',
  subtitle:
    'Scaling relational ACID past a single machine: Read Replicas vs. Shared-Nothing Sharding vs. Disaggregated Cloud Storage (Aurora, AlloyDB, Neon), Range vs. Hash partitioning & Consistent Hashing, self-contained primers on Multi-Raft/Paxos Consensus and 2PC blocking, Patroni/etcd HA fencing & K8s operators, Neon CoW & Dolt Prolly-Tree branching, co-located/broadcast/shuffle joins, Geo-Partitioning & Closed-Timestamp Follower Reads, Google Spanner (TrueTime 2ε External Consistency), CockroachDB (HLC + Write Intents + Parallel Commits), TiDB/TiKV/TiFlash (TSO + Percolator + HTAP), FoundationDB (unbundled OCC + DST/Jepsen), Calvin/SLOG deterministic sequencing, Amazon Aurora DSQL & F1 Online Schema Changes, and an interactive 4-engine Commit Simulator.',
  prerequisites:
    'Chapters 1–9 (SQL schemas & constraints, storage pages, B+Trees, LSM-Trees, MVCC/2PL/SSI, WAL/ARIES, cloud-native storage intro, relational join algorithms, and query optimization). Self-contained consensus & 2PC primers included.',
  status: 'ready',
  topics: [shardingAndDisaggregatedSqlTopic, newsqlArchitecturesTopic],
};
