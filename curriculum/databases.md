# Databases & Storage Engines — Graduate & Staff/Principal Curriculum Blueprint

> **Design Bar:** Built from first principles for rusty Staff/Principal engineers and graduate CS students. Every chapter enforces **strict prerequisite closure** (zero undefined forward jargon), **4–6 slide foundational concept ramps** with worked small examples before deep internals, interactive GSAP/React labs, and explicit bridges to **PostgreSQL, MySQL/InnoDB, RocksDB, SQLite, DuckDB, ClickHouse, Amazon Aurora, and Neon**.

---

## Causal Dependency Map

```
Ch 1: Foundations & Data Models (Why flat files fail → DBMS 4-layer architecture)
  └─▶ Ch 2: Disk Pages, Slotted Layouts & Buffer Pool (How bytes live on disk & RAM)
        ├─▶ Ch 3: B+Trees, Hash Indexes & Latch Crabbing (In-place read-optimized indexing)
        └─▶ Ch 4: LSM-Trees, Compaction & Columnar Engines (Append-only write/analytics engines)
              └─▶ Ch 5: Transactions, Isolation & Concurrency Control (2PL, MVCC, SSI)
                    └─▶ Ch 6: Write-Ahead Logging, Crash Recovery & ARIES (Durability & cloud storage)
                          └─▶ Ch 7: Relational Algebra & Query Execution Engines (Joins, Vectorized, JIT)
                                └─▶ Ch 8: Query Optimization, Cost Models & Production Tuning (EXPLAIN, AQE)
                                      ├─▶ Ch 9: Distributed Databases & NewSQL (Spanner, CockroachDB, TiDB, FDB, Calvin)
                                      └─▶ Ch 10: Data Warehouses, Lakehouses, Big Data & Vector Storage (Snowflake, BigQuery, Iceberg, Spark, Flink, HNSW/DiskANN)
```

---

## Chapter 1: Database Foundations & Data Models (`src/content/db/01-foundations`)
- **Prerequisites:** Basic programming (structs, arrays, hash maps, files on disk). Zero DB jargon assumed.
- **Topic 1.1 — Why Databases Exist (`Concept`):** Flat files vs. crash safety, concurrent writers, and $O(N)$ scans; the 4 core DBMS responsibilities; **Interactive Lab: `FlatFileFailureLab`**.
- **Topic 1.2 — Data Models & Workloads (`Concept` → `Mechanism`):** Relational tables, keys, foreign keys, normalization vs. denormalization; Document/KV/Wide-Column/Graph trade-offs; OLTP vs. OLAP access patterns; single-node DBMS query-lifecycle map.

## Chapter 2: Disk Pages, Slotted Layouts & Buffer Pool (`src/content/db/02-storage-buffer-pool`)
- **Prerequisites:** Chapter 1 (tables, rows, OLTP vs. OLAP, RAM vs. disk latency gap).
- **Topic 2.1 — Pages, Heap Files & Slotted-Page Layout (`Concept` → `Mechanism`):** Fixed-size 4–16 KiB pages, RID `(page_id, slot_num)`, slotted-page compaction, tuple headers/NULL bitmaps/alignment, TOAST/overflow pages, Row (NSM) vs. Column (DSM) vs. PAX; **Interactive Lab: `SlottedPageBufferLab`**.
- **Topic 2.2 — Buffer Pool Manager & OS Storage Bypass (`Mechanism` → `Internals` → `SOTA`):** Frames, page table, pin count, dirty bit; Clock, LRU-K, 2Q, PostgreSQL Clock-Sweep ring buffer; why `mmap` breaks DBMSs (Crotty et al. CIDR 2022); `O_DIRECT`, `io_uring`, and LeanStore/Umbra pointer swizzling.

## Chapter 3: B+Trees, Hash Indexes & Latch Crabbing (`src/content/db/03-btrees-hash-indexes`)
- **Prerequisites:** Chapters 1–2 (pages, RIDs, buffer pool frames, disk I/O cost).
- **Topic 3.1 — B+Tree Fundamentals & Worked Operations (`Concept` → `Mechanism`):** From binary search trees to high-fanout $B^+$-trees (fanout math: 3–4 levels for 100M+ rows); worked small-order search, leaf split, internal split, delete/merge; clustered (InnoDB) vs. secondary heap indexes (PostgreSQL TID & HOT); covering indexes; **Interactive Lab: `BPlusTreeLab`**.
- **Topic 3.2 — Hash Indexes & Concurrent Index Latches (`Mechanism` → `Internals` → `SOTA`):** Static, Extendible, and Linear Hashing; locks vs. latches; pessimistic & optimistic latch crabbing; Lehman–Yao B-Link Trees (high keys, PostgreSQL `nbtree`); prefix compression, Adaptive Radix Trees (ART), and Bw-Tree / Learned Indexes.

## Chapter 4: LSM-Trees, Compaction & Columnar Storage (`src/content/db/04-lsm-trees-modern-storage`)
- **Prerequisites:** Chapters 1–3 (pages, B+Trees, random vs. sequential I/O).
- **Topic 4.1 — LSM-Tree Architecture & Bloom Filters (`Concept` → `Mechanism`):** Append-only writes, MemTable, immutable SSTables, point-lookup path, Bloom filter math ($p \approx (1 - e^{-kn/m})^k$) & prefix Bloom filters; **Interactive Lab: `LsmCompactionLab`**.
- **Topic 4.2 — Compaction, RUM Conjecture & Columnar Analytics (`Mechanism` → `Internals` → `SOTA`):** Read/Write/Space Amplification; Size-Tiered vs. Leveled Compaction (RocksDB L0–L6), write stalls, tombstones & range-delete traps; WiscKey key-value separation; Parquet/ClickHouse MergeTree, RLE/Dictionary/Delta/FSST compression, zone maps & late materialization.

## Chapter 5: Transactions, Isolation & Concurrency Control (`src/content/db/05-transactions-isolation`)
- **Prerequisites:** Chapters 1–4 (pages, tuples, B+Trees/LSMs, concurrent access).
- **Topic 5.1 — ACID, Serializability & Isolation Anomalies (`Concept` → `Mechanism`):** Unpacking ACID; schedules, conflict serializability & precedence graphs; Dirty Read, Non-Repeatable Read, Phantom, Lost Update, and Write Skew; ANSI SQL levels vs. Berenson et al. (1995) & Snapshot Isolation; **Interactive Lab: `MvccIsolationLab`**.
- **Topic 5.2 — 2PL, OCC, MVCC & Serializable Snapshot Isolation (`Mechanism` → `Internals` → `SOTA`):** Strict 2PL, wait-for deadlock detection vs. Wait-Die/Wound-Wait, intent & InnoDB next-key gap locks; OCC & Silo; MVCC (PostgreSQL `xmin`/`xmax`/VACUUM & XID wraparound vs. InnoDB Undo Logs); PostgreSQL SSI (`SIREAD` rw-antidependency cycles).

## Chapter 6: Write-Ahead Logging, Crash Recovery & ARIES (`src/content/db/06-logging-crash-recovery`)
- **Prerequisites:** Chapters 1–5 (buffer pool dirty pages, transactions, commit/abort).
- **Topic 6.1 — Crash Durability, Steal/No-Force & WAL (`Concept` → `Mechanism`):** Steal/No-Steal & Force/No-Force 2×2 matrix; Write-Ahead Logging rules, LSNs (`pageLSN`, `flushedLSN`, `prevLSN`), fuzzy checkpoints, group commit.
- **Topic 6.2 — ARIES Recovery & Cloud-Native Storage (`Internals` → `SOTA`):** Dirty Page Table, Active Transaction Table, CLRs & `undoNextLSN`, 3-phase Analysis → Redo (Repeating History) → Undo; **Interactive Lab: `AriesRecoveryLab`**; torn pages (`full_page_writes` vs. InnoDB Doublewrite Buffer), NVMe `fsync`/FUA, Amazon Aurora & Neon Log-is-the-Database architectures.

## Chapter 7: Relational Algebra & Query Execution Engines (`src/content/db/07-query-execution-operators`)
- **Prerequisites:** Chapters 1–6 (storage pages, indexes, buffer pool memory budget).
- **Topic 7.1 — Relational Algebra & Execution Models (`Concept` → `Mechanism`):** Core relational algebra ($\sigma, \pi, \bowtie, \gamma, \tau$) with worked examples; Volcano/Iterator pull model, Materialization model, Vectorized SIMD batch execution (MonetDB/X100, DuckDB, Velox), and LLVM JIT data-centric codegen (HyPer/Umbra).
- **Topic 7.2 — External Sort, Join Algorithms & Parallelism (`Mechanism` → `Internals` → `SOTA`):** External $k$-way merge sort; Block Nested Loop, Index Nested Loop, Grace Hash Join (partitioning & skew), Sort-Merge Join; **Interactive Lab: `JoinExecutionLab`**; hash aggregation & Morsel-Driven Parallelism (Leis et al., SIGMOD 2014).

## Chapter 8: Query Optimization, Cost Models & Production Tuning (`src/content/db/08-query-optimization-production`)
- **Prerequisites:** Chapters 1–7 (full storage, index, concurrency, recovery, and execution stack).
- **Topic 8.1 — Logical Rewrites, Statistics & Plan Search (`Concept` → `Mechanism` → `Internals`):** Heuristic rewrites (predicate/projection pushdown, decorrelation); histograms, MCVs, NDV, independence assumption traps; System R DP (Selinger 1979) vs. Cascades top-down memoization (Graefe 1995); **Interactive Lab: `QueryOptimizerLab`**.
- **Topic 8.2 — Production EXPLAIN, Adaptive Execution & DB Security (`Internals` → `SOTA`):** Reading PostgreSQL `EXPLAIN (ANALYZE, BUFFERS)` like a Principal Engineer; nested-loop misestimate catastrophes, parameter sniffing, Adaptive Query Execution (AQE); PgBouncer connection pooling; SQL injection prevention, Row-Level Security (RLS), and envelope KMS encryption.

## Chapter 9: Distributed Databases & NewSQL Architectures (`src/content/db/09-distributed-db-newsql`)
- **Prerequisites:** Chapters 1–8 (full single-node storage, MVCC, WAL/ARIES, joins, optimization). Self-contained primers on replication/consensus/2PC so the chapter stands cleanly on its own.
- **Topic 9.1 — Shared-Nothing, Disaggregated Storage & Distributed SQL (`Concept` → `Mechanism`):** Vertical scaling walls; Shared-Nothing (Vitess, Citus) vs. Shared-Storage / Disaggregated Cloud Databases (Aurora, AlloyDB, Neon); Range vs. Hash Sharding, Scatter-Gather vs. Co-located Joins, Geo-Partitioning & Follower Reads.
- **Topic 9.2 — NewSQL Internals: Spanner, CockroachDB, TiDB, FoundationDB & Calvin (`Internals` → `SOTA`):** Google Spanner (Multi-Paxos + TrueTime `2ε` External Consistency); CockroachDB (Multi-Raft + HLC + Write Intents + Parallel Commits); TiDB/TiKV (Central TSO + Percolator + TiFlash HTAP); FoundationDB (decoupled Sequencer/Resolvers + DST) & Calvin (deterministic ordered execution); **Interactive Lab: `NewSqlTransactionLab`**.

## Chapter 10: Data Warehouses, Lakehouses, Big Data & Vector Storage (`src/content/db/10-data-warehouses-lakehouse-bigdata`)
- **Prerequisites:** Chapters 1–9 (columnar Parquet/zone maps from Ch 4, vectorized/parallel joins from Ch 7, distributed sharding from Ch 9).
- **Topic 10.1 — Cloud Data Warehouses & Open Lakehouse Formats (`Concept` → `Mechanism` → `Internals`):** Decoupled Compute & Object Storage: Snowflake (micro-partitions, Virtual Warehouses, SSD consistent-hash cache, Zero-Copy Cloning), BigQuery/Dremel (columnar shredding, Shuffle-as-a-Service), Real-Time OLAP (ClickHouse MergeTree, StarRocks/Pinot); Why raw S3 Data Lakes failed → **Apache Iceberg** (metadata tree, CoW vs. MoR deletes, Hidden Partitioning, Time Travel) vs. **Delta Lake** & **Apache Hudi**; **Interactive Lab: `LakehouseIcebergLab`**.
- **Topic 10.2 — Big Data Compute, Stream Processing & AI Vector Indexes (`Mechanism` → `SOTA`):** MapReduce → Apache Spark (Catalyst/Tungsten/Shuffle/AQE) → Trino/Presto MPP; Stateful Streaming (**Apache Flink** event-time watermarks, Chandy–Lamport Asynchronous Barrier Snapshotting, exactly-once) & Streaming SQL (RisingWave / Materialize Differential Dataflow); Modern **Vector Databases & Hybrid Search** (`pgvector`, HNSW graphs, IVF-PQ quantization, DiskANN Vamana on NVMe, pre- vs. post-filtering).
