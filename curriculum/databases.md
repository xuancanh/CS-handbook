# Databases & Storage Engines — Graduate & Staff/Principal Curriculum Blueprint

> **Design Bar:** Built from first principles for rusty Staff/Principal engineers and graduate CS students. Every chapter enforces **strict prerequisite closure** (zero undefined forward jargon), **4–6 slide foundational concept ramps** with worked small examples before deep internals, interactive GSAP/React labs, and explicit bridges to **PostgreSQL, MySQL/InnoDB, RocksDB, SQLite, DuckDB, ClickHouse, Amazon Aurora, and Neon**.

---

## Causal Dependency Map

```
Ch 1: Foundations & Data Models (Why flat files fail → DBMS 4-layer architecture)
  └─▶ Ch 2: Relational Modeling, SQL Mastery, Windows & Temporal Schemas (ER/EER, TRC/DRC, 4NF/5NF, WindowAgg, WITH RECURSIVE, SQL:2011/2023)
        └─▶ Ch 3: Disk Pages, Slotted Layouts & Buffer Pool (How bytes live on disk & RAM)
              ├─▶ Ch 4: B+Trees, Hash Indexes & Latch Crabbing (In-place read-optimized indexing)
              └─▶ Ch 5: LSM-Trees, Compaction & Columnar Engines (Append-only write/analytics engines)
                    └─▶ Ch 6: Transactions, Isolation & Concurrency Control (2PL, MVCC, SSI)
                          └─▶ Ch 7: Write-Ahead Logging, Crash Recovery & ARIES (Durability & cloud storage)
                                └─▶ Ch 8: Relational Algebra & Query Execution Engines (Joins, Vectorized, JIT)
                                      └─▶ Ch 9: Query Optimization, Cost Models & Production Tuning (EXPLAIN, AQE)
                                            ├─▶ Ch 10: Distributed Databases & NewSQL (Spanner, CockroachDB, TiDB, FDB, Calvin)
                                            ├─▶ Ch 11: Data Warehouses, Lakehouses, Big Data & Vector Storage (Snowflake, BigQuery, Iceberg, Spark, Flink, HNSW/DiskANN)
                                            └─▶ Ch 12: Specialized Database Engines (TSDB/Gorilla/Chimp, Graph/Neo4j/Kùzu/GQL, Spatial/PostGIS/S2/H3, SQLite WAL & Redis/Valkey)
```

---

## Chapter 1: Database Foundations & Data Models (`src/content/db/01-foundations`)
- **Prerequisites:** Basic programming (structs, arrays, hash maps, files on disk). Zero DB jargon assumed.
- **Topic 1.1 — Why Databases Exist (`Concept`):** Flat files vs. crash safety, concurrent writers, and $O(N)$ scans; the 4 core DBMS responsibilities; **Interactive Lab: `FlatFileFailureLab`**.
- **Topic 1.2 — Data Models & Workloads (`Concept` → `Mechanism`):** Relational tables, keys, foreign keys, normalization (1NF–BCNF, Armstrong's Axioms, Heath's Theorem) vs. denormalization; Bag Algebra & Kleene $K_3$; Document/KV/Wide-Column/Graph trade-offs; OLTP vs. OLAP access patterns; single-node DBMS query-lifecycle map across all 12 chapters.

## Chapter 2: Relational Modeling, SQL Mastery, Analytical Windows & Temporal Schemas (`src/content/db/11-relational-modeling-sql-windows-temporal`)
- **Prerequisites:** Chapter 1 (Relational model, PK/FK, 1NF–BCNF, Armstrong's Axioms, Heath's Theorem, Bag Algebra & Kleene $K_3$, declarative SQL).
- **Topic 2.1 — Relational Schema Design, Calculi & Higher Normal Forms (`Concept` → `Mechanism`):**
  - *Section 2.1.1 (`Concept`):* ER/EER-to-Relational mapping (weak entities, supertype/subtype STI vs. CTI vs. TPC with composite `(id, kind)` FKs), DDL integrity rules & `DEFERRABLE INITIALLY DEFERRED` constraints.
  - *Section 2.1.2 (`Mechanism`):* Tuple & Domain Relational Calculus (`TRC`/`DRC`), universal quantification & relational division, Safe formulas & **Codd's Completeness Theorem** vs. Aho–Ullman FO limits; worked BCNF vs. Bernstein 3NF dependency preservation; **4NF (Multivalued Dependencies `A ↠ B`) & 5NF (Join Dependencies)**.
- **Topic 2.2 — SQL Joins, Analytical Windows, Recursion & Temporal Schemas (`Mechanism` → `Internals` → `SOTA`):**
  - *Section 2.2.1 (`Mechanism`):* Inner/Outer/Semi (`EXISTS`/`IN`)/Anti (`NOT EXISTS` vs. `NOT IN` `NULL` trap)/`LATERAL` correlated joins, `GROUPING SETS`/`ROLLUP`/`CUBE` + `GROUPING()` bitmasks, Views vs. Materialized Views vs. Incremental View Maintenance (`pg_ivm`, algebraic $\Delta(R \bowtie S)$), PostgreSQL `EXCLUDE USING gist` interval non-overlap, and `AFTER ... REFERENCING` statement-level triggers.
  - *Section 2.2.2 (`Internals`):* Window Functions (`OVER (PARTITION BY ... ORDER BY ... ROWS/RANGE/GROUPS BETWEEN ... EXCLUDE ...)`), `WindowAgg` `Tuplestore` ring buffers & **Segment Tree $O(N \log N)$** internals vs. quadratic $O(N^2)$ `RANGE` traps, `WITH RECURSIVE` / Datalog semi-naive fixpoint evaluation & cycle guards; **Interactive Lab: `SqlWindowsAndTemporalLab`**.
  - *Section 2.2.3 (`SOTA` & Staff Prod):* `SQL:2011` Bitemporal modeling (`APPLICATION_TIME` + `SYSTEM_TIME` & **PostgreSQL 18** native `WITHOUT OVERLAPS` / `PERIOD` temporal PK/FKs), `SQL:2023` Property Graph Queries (`SQL/PGQ` `GRAPH_TABLE`/`MATCH`) & `JSON_TABLE`, DuckDB/ClickHouse/Snowflake `ASOF JOIN`, `MERGE INTO` race conditions under `READ COMMITTED` vs. `INSERT ... ON CONFLICT`, immutable double-entry ledger schema, keyset `(created_at, id)` vs. `OFFSET` pagination, N+1/non-SARGable implicit-cast killers, and Postgres CTE `MATERIALIZED` vs. inline fences.

## Chapter 3: Disk Pages, Slotted Layouts & Buffer Pool (`src/content/db/02-storage-buffer-pool`)
- **Prerequisites:** Chapters 1–2 (tables, rows, relational schemas, OLTP vs. OLAP, RAM vs. disk latency gap).
- **Topic 3.1 — Pages, Heap Files & Slotted-Page Layout (`Concept` → `Mechanism`):** Fixed-size 4–16 KiB pages, RID `(page_id, slot_num)`, slotted-page compaction, tuple headers/NULL bitmaps/alignment, TOAST/overflow pages, Row (NSM) vs. Column (DSM) vs. PAX; **Interactive Lab: `SlottedPageBufferLab`**.
- **Topic 3.2 — Buffer Pool Manager & OS Storage Bypass (`Mechanism` → `Internals` → `SOTA`):** Frames, page table, pin count, dirty bit; Clock, LRU-K, 2Q, PostgreSQL Clock-Sweep ring buffer; why `mmap` breaks DBMSs (Crotty et al. CIDR 2022); `O_DIRECT`, `io_uring`, and LeanStore/Umbra pointer swizzling.

## Chapter 4: B+Trees, Hash Indexes & Latch Crabbing (`src/content/db/03-btrees-hash-indexes`)
- **Prerequisites:** Chapters 1–3 (pages, RIDs, buffer pool frames, disk I/O cost).
- **Topic 4.1 — B+Tree Fundamentals & Worked Operations (`Concept` → `Mechanism`):** From binary search trees to high-fanout $B^+$-trees (fanout math: 3–4 levels for 100M+ rows); worked small-order search, leaf split, internal split, delete/merge; clustered (InnoDB) vs. secondary heap indexes (PostgreSQL TID & HOT); covering indexes; **Interactive Lab: `BPlusTreeLab`**.
- **Topic 4.2 — Hash Indexes & Concurrent Index Latches (`Mechanism` → `Internals` → `SOTA`):** Static, Extendible, and Linear Hashing; locks vs. latches; pessimistic & optimistic latch crabbing; Lehman–Yao B-Link Trees (high keys, PostgreSQL `nbtree`); prefix compression, Adaptive Radix Trees (ART), and Bw-Tree / Learned Indexes.

## Chapter 5: LSM-Trees, Compaction & Columnar Storage (`src/content/db/04-lsm-trees-modern-storage`)
- **Prerequisites:** Chapters 1–4 (pages, B+Trees, random vs. sequential I/O).
- **Topic 5.1 — LSM-Tree Architecture & Bloom Filters (`Concept` → `Mechanism`):** Append-only writes, MemTable, immutable SSTables, point-lookup path, Bloom filter math ($p \approx (1 - e^{-kn/m})^k$) & prefix Bloom filters; **Interactive Lab: `LsmCompactionLab`**.
- **Topic 5.2 — Compaction, RUM Conjecture & Columnar Analytics (`Mechanism` → `Internals` → `SOTA`):** Read/Write/Space Amplification; Size-Tiered vs. Leveled Compaction (RocksDB L0–L6), write stalls, tombstones & range-delete traps; WiscKey key-value separation; Parquet/ClickHouse MergeTree, RLE/Dictionary/Delta/FSST compression, zone maps & late materialization.

## Chapter 6: Transactions, Isolation & Concurrency Control (`src/content/db/05-transactions-isolation`)
- **Prerequisites:** Chapters 1–5 (pages, tuples, constraints, B+Trees/LSMs, concurrent access).
- **Topic 6.1 — ACID, Serializability & Isolation Anomalies (`Concept` → `Mechanism`):** Unpacking ACID; schedules, conflict serializability & precedence graphs; Dirty Read, Non-Repeatable Read, Phantom, Lost Update, and Write Skew; ANSI SQL levels vs. Berenson et al. (1995) & Snapshot Isolation; **Interactive Lab: `MvccIsolationLab`**.
- **Topic 6.2 — 2PL, OCC, MVCC & Serializable Snapshot Isolation (`Mechanism` → `Internals` → `SOTA`):** Strict 2PL, wait-for deadlock detection vs. Wait-Die/Wound-Wait, intent & InnoDB next-key gap locks; OCC & Silo; MVCC (PostgreSQL `xmin`/`xmax`/VACUUM, XID wraparound & `MultiXact` `pg_multixact/offsets` + `members` $2^{31}$ wraparound vs. InnoDB Undo Logs); PostgreSQL SSI (`SIREAD` rw-antidependency cycles).

## Chapter 7: Write-Ahead Logging, Crash Recovery & ARIES (`src/content/db/06-logging-crash-recovery`)
- **Prerequisites:** Chapters 1–6 (buffer pool dirty pages, transactions, commit/abort).
- **Topic 7.1 — Crash Durability, Steal/No-Force & WAL (`Concept` → `Mechanism`):** Steal/No-Steal & Force/No-Force 2×2 matrix; Write-Ahead Logging rules, LSNs (`pageLSN`, `flushedLSN`, `prevLSN`), fuzzy checkpoints, group commit.
- **Topic 7.2 — ARIES Recovery & Cloud-Native Storage (`Internals` → `SOTA`):** Dirty Page Table, Active Transaction Table, CLRs & `undoNextLSN`, 3-phase Analysis → Redo (Repeating History) → Undo; **Interactive Lab: `AriesRecoveryLab`**; torn pages (`full_page_writes` vs. InnoDB Doublewrite Buffer), NVMe `fsync`/FUA, Amazon Aurora & Neon Log-is-the-Database architectures.

## Chapter 8: Relational Algebra & Query Execution Engines (`src/content/db/07-query-execution-operators`)
- **Prerequisites:** Chapters 1–7 (SQL operators, storage pages, indexes, buffer pool memory budget).
- **Topic 8.1 — Relational Algebra & Execution Models (`Concept` → `Mechanism`):** Core relational algebra ($\sigma, \pi, \bowtie, \gamma, \tau$) with worked examples; Volcano/Iterator pull model, Materialization model, Vectorized SIMD batch execution (MonetDB/X100, DuckDB, Velox), and LLVM JIT data-centric codegen (HyPer/Umbra).
- **Topic 8.2 — External Sort, Join Algorithms & Parallelism (`Mechanism` → `Internals` → `SOTA`):** External $k$-way merge sort; Block Nested Loop, Index Nested Loop, Grace Hash Join (partitioning & skew), Sort-Merge Join; **Interactive Lab: `JoinExecutionLab`**; hash aggregation & Morsel-Driven Parallelism (Leis et al., SIGMOD 2014).

## Chapter 9: Query Optimization, Cost Models & Production Tuning (`src/content/db/08-query-optimization-production`)
- **Prerequisites:** Chapters 1–8 (SQL CTEs/windows, full storage, index, concurrency, recovery, and execution stack).
- **Topic 9.1 — Logical Rewrites, Statistics & Plan Search (`Concept` → `Mechanism` → `Internals`):** Heuristic rewrites (predicate/projection pushdown, decorrelation); histograms, MCVs, NDV, independence assumption traps; System R DP (Selinger 1979) vs. Cascades top-down memoization (Graefe 1995); **Interactive Lab: `QueryOptimizerLab`**.
- **Topic 9.2 — Production EXPLAIN, Adaptive Execution & DB Security (`Internals` → `SOTA`):** Reading PostgreSQL `EXPLAIN (ANALYZE, BUFFERS)` like a Principal Engineer; nested-loop misestimate catastrophes, parameter sniffing, Adaptive Query Execution (AQE); PgBouncer connection pooling & RAM sizing; zero-downtime online DDL & lock-queue poisoning (`lock_timeout` retry traps, `gh-ost`/`pt-osc`/`pgroll`, `CREATE INDEX CONCURRENTLY`, `pg_repack`); SQL injection prevention, Row-Level Security (RLS), and envelope KMS encryption.

## Chapter 10: Distributed Databases & NewSQL Architectures (`src/content/db/09-distributed-db-newsql`)
- **Prerequisites:** Chapters 1–9 (full single-node SQL, storage, MVCC, WAL/ARIES, joins, optimization). Self-contained primers on replication/consensus/2PC so the chapter stands cleanly on its own.
- **Topic 10.1 — Shared-Nothing, Disaggregated Storage & Distributed SQL (`Concept` → `Mechanism`):** Vertical scaling walls; Shared-Nothing (Vitess, Citus) vs. Shared-Storage / Disaggregated Cloud Databases (Aurora, AlloyDB, Neon); Range vs. Hash Sharding, Scatter-Gather vs. Co-located Joins, Geo-Partitioning & Follower Reads.
- **Topic 10.2 — NewSQL Internals: Spanner, CockroachDB, TiDB, FoundationDB & Calvin (`Internals` → `SOTA`):** Google Spanner (Multi-Paxos + TrueTime `2ε` External Consistency); CockroachDB (Multi-Raft + HLC + Write Intents + Parallel Commits); TiDB/TiKV (Central TSO + Percolator + TiFlash HTAP); FoundationDB (decoupled Sequencer/Resolvers + DST) & Calvin (deterministic ordered execution); **Interactive Lab: `NewSqlTransactionLab`**.

## Chapter 11: Data Warehouses, Lakehouses, Big Data & Vector Storage (`src/content/db/10-data-warehouses-lakehouse-bigdata`)
- **Prerequisites:** Chapters 1–10 (analytical SQL/windows from Ch 2, columnar Parquet/zone maps from Ch 5, vectorized/parallel joins from Ch 8, distributed sharding from Ch 10).
- **Topic 11.1 — Cloud Data Warehouses & Open Lakehouse Formats (`Concept` → `Mechanism` → `Internals`):** Decoupled Compute & Object Storage: Snowflake (micro-partitions, Virtual Warehouses, SSD consistent-hash cache, Zero-Copy Cloning), BigQuery/Dremel (columnar shredding, Shuffle-as-a-Service), Real-Time OLAP (ClickHouse MergeTree, StarRocks/Pinot); Why raw S3 Data Lakes failed → **Apache Iceberg** (metadata tree, CoW vs. MoR deletes, Hidden Partitioning, Time Travel) vs. **Delta Lake** & **Apache Hudi**; **Interactive Lab: `LakehouseIcebergLab`**.
- **Topic 11.2 — Big Data Compute, Stream Processing & AI Vector Indexes (`Mechanism` → `SOTA`):** MapReduce → Apache Spark (Catalyst/Tungsten/Shuffle/AQE) → Trino/Presto MPP; Stateful Streaming (**Apache Flink** event-time watermarks, Chandy–Lamport Asynchronous Barrier Snapshotting, exactly-once) & Streaming SQL (RisingWave / Materialize Differential Dataflow); Modern **Vector Databases & Hybrid Search** (`pgvector`, HNSW graphs, IVF-PQ quantization, DiskANN Vamana on NVMe, pre- vs. post-filtering).

## Chapter 12: Specialized Database Engines: Time-Series, Graph, Spatial, Embedded & In-Memory Stores (`src/content/db/12-specialized-engines-tsdb-graph-sqlite-redis`)
- **Prerequisites:** Chapters 1–11 (B+Trees & GiST previews from Ch. 3–4; LSM-Trees & Gorilla preview from Ch. 5; MVCC & WAL durability from Ch. 6–7; vectorized joins & `WITH RECURSIVE` from Ch. 2 & 8; distributed consensus from Ch. 10; Parquet/Lakehouses & HNSW vector graphs from Ch. 11).
- **Topic 12.1 — Time-Series, Graph & Spatial Engines (`Concept` → `Internals` → `SOTA`):**
  - *Section 12.1.1 (`Concept`):* Why general 1D B+Trees fracture on append-only telemetry, multi-hop graph traversals, and 2D spatial polygons; time-series monotonicity & Cartesian label cardinality bounds; Property Graph vs. RDF semantics & $O(1)$ adjacency; 2D/3D MBR overlap invariants & Filter-and-Refine.
  - *Section 12.1.2 (`Internals`):* TSDB inverted roaring-bitmap label indexes + `TSM`/2h blocks + **Gorilla/Chimp128 XOR** float & delta-of-delta timestamp compression; Graph **Index-Free Adjacency** (`Neo4j`) vs. **CSR** & **ISO `GQL`**/`Cypher`; Spatial **`PostGIS` GiST R-Tree**, **Google `S2`**, & **Uber `H3`**; TSDB cardinality explosions & graph supernode skew.
  - *Section 12.1.3 (`SOTA` & Staff Ops):* **Kùzu** embedded columnar CSR + WCOJ/factorized graph engine, **object-first Parquet TSDBs** (`InfluxDB 3` / `VictoriaMetrics`), Prometheus/TimescaleDB hypertable chunk sizing math, and Neo4j vs. Kùzu ops.
- **Topic 12.2 — Embedded ACID (SQLite), In-Memory Stores (Redis/Valkey) & Capstone (`Mechanism` → `Internals` → `SOTA`):**
  - *Section 12.2.1 (`Mechanism`):* Zero-hop in-process `SQLite` vs. sub-millisecond RAM `Redis`/`Valkey`; `SQLite` single-file B-Tree + 100-byte header + legacy `DELETE` rollback locking vs. **`WAL`/`-shm`** `wal-index` snapshots; `Redis`/`Valkey` single-threaded `epoll` loop, `RDB` `fork()` Copy-on-Write, & `AOF` `appendfsync` policies.
  - *Section 12.2.2 (`Internals` → `SOTA`):* `SQLITE_BUSY` (`BEGIN DEFERRED` upgrade trap vs. `BEGIN IMMEDIATE`), long-reader WAL checkpoint starvation, & **Litestream / `libSQL` / Turso** edge replication & virtual VFS; Redis **`BGSAVE` Copy-on-Write 2× RAM OOM cliffs** (plus 2 MiB THP amplification) & **Valkey 8.0** async multi-threaded I/O.
  - *Section 12.2.3 (`SOTA` & Interactive Lab):* Production `SQLite` pragmas (`journal_mode=WAL`, `synchronous=NORMAL`, `busy_timeout`, `cache_size`, `BEGIN IMMEDIATE`), Redis COW OOM postmortems (`INFO persistence` `rdb_last_cow_size`, `THP=never`, `vm.overcommit_memory=1`), and **Interactive Lab: `SpecializedEnginesLab`** (TSDB Gorilla & cardinality, SQLite WAL & `SQLITE_BUSY`, Redis `BGSAVE` COW).
