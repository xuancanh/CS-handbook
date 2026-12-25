# Distributed Systems — Dependency-Ordered Course Blueprint

**Golden Rule (Strict Prerequisite Closure):** Chapter 1 starts cleanly from two computers talking over a network with zero unexplained jargon; every subsequent chapter solves the exact problem left open by the previous one, scaling smoothly to Graduate & Staff/Principal distributed systems engineering.

---

## Chapter 1: Foundations of Distributed Systems *(Zero-Jargon Mental Model)*
*Prerequisites: Basic programming and basic networking intuition (machines send packets).*

- **Topic 1.1: Why Distribute & The 8 Fallacies** — Scaling, fault tolerance, geo-latency, the 8 Fallacies of Distributed Computing, the End-to-End Principle, and why networks drop, delay, reorder, and duplicate packets.
- **Topic 1.2: Partial Failure, Models & FLP Intuition** — Crash-Stop, Crash-Recovery, Omission, Byzantine; synchronous vs. asynchronous vs. Partial Synchrony (GST); Two Generals Problem; why a crashed node is indistinguishable from a slow network or GC pause; FLP Impossibility.
- **Topic 1.3: RPCs, Retries & Idempotency** — At-Most-Once, At-Least-Once, and why "Exactly-Once" requires end-to-end idempotency keys + atomic deduplication (including interactive Fault & Idempotency Lab).

---

## Chapter 2: Time, Clocks, and Causality
*Prerequisites: Chapter 1.*

- **Topic 2.1: Physical Clocks, Drift, NTP, and Why Wall-Clock Ordering Fails** — Skew vs. drift, quartz oscillator drift, NTP asymmetric error, slew vs. step & leap seconds, `CLOCK_MONOTONIC` vs. `CLOCK_REALTIME`, and why Last-Write-Wins (LWW) with wall clocks silently loses data.
- **Topic 2.2: Logical Clocks, Vector Clocks, HLC, and TrueTime** — Happens-before (`→`), Lamport Timestamps (1978), Vector Clocks (Fidge/Mattern 1988) & Dotted Version Vectors, Hybrid Logical Clocks (HLC), Google TrueTime `[earliest, latest]` (`2ε` commit-wait), IEEE 1588 PTP hardware timestamping, and interactive Vector Clock & Conflict Lab.

---

## Chapter 3: Replication and Consistency Models
*Prerequisites: Chapters 1 & 2.*

- **Topic 3.1: Replication Topologies, Conflict Resolution & Quorum Protocols** — WAL & logical replication, single-leader failover hazards & LSN session guarantees, multi-leader, leaderless quorums (`R + W > N`), sloppy quorums/hinted handoff, read repair & anti-entropy Merkle trees, and the ABD linearizability protocol + interactive Quorum & Linearizability Lab.
- **Topic 3.2: Consistency Models, the CAP Theorem & PACELC** — Linearizability (Herlihy & Wing 1990) vs. Sequential vs. Causal+ (COPS/Eiger) vs. Eventual consistency, CAP (Gilbert & Lynch 2002), and PACELC (Abadi 2012).

---

## Chapter 4: Consensus — Raft, Paxos & Replicated State Machines
*Prerequisites: Chapters 1–3.*

- **Topic 4.1: Broadcast Hierarchy, Replicated State Machines & Fencing** — The 5-tier Broadcast Hierarchy (Best-Effort → Reliable → FIFO → Causal → Total-Order ≡ Consensus), Replicated State Machines, split-brain failure modes, and monotonic epochs/fencing tokens.
- **Topic 4.2: Raft Consensus: Elections, Replication & Safety Internals** — Ongaro & Ousterhout (ATC 2014): leader election, log replication, election restriction & Figure 8 safety rule, Joint Consensus membership changes, snapshots, and interactive 5-node Raft Cluster Simulator Lab.
- **Topic 4.3: Paxos, Flexible Quorums, Linearizable Reads & Production Ops** — Single-decree Paxos, Multi-Paxos, Flexible Paxos (`Q1 + Q2 > N`), ReadIndex vs. Leader Leases, and production etcd/ZooKeeper/Chubby internals.

---

## Chapter 5: Distributed Transactions and Atomic Commit
*Prerequisites: Chapters 1–4.*

- **Topic 5.1: Atomic Commit, Blocking Windows, Outbox CDC & Sagas** — Multi-shard ACID (2PC vs. 2PL & MVCC), 2PC prepare/commit protocol, coordinator-crash blocking window, Presumed Abort & 3PC/Paxos Commit, Transactional Outbox + Debezium CDC, Sagas, and interactive 2PC Blocking Lab.
- **Topic 5.2: Modern Distributed Transaction Engines: Spanner, Percolator & Calvin** — 2PC over Paxos/Raft, Spanner TrueTime commit-wait external consistency (OSDI 2012), Percolator/TiKV, CockroachDB HLC uncertainty restarts, isolation levels, and Calvin deterministic execution (SIGMOD 2012).

---

## Chapter 6: Partitioning, Sharding & Distributed Coordination
*Prerequisites: Chapters 1–5.*

- **Topic 6.1: Partitioning, Hot-Key Mitigation & Consistent Hashing** — Range vs. hash sharding, secondary indexes, hot-key splitting, Consistent Hashing with Virtual Nodes (Karger et al. 1997), Rendezvous (HRW), Jump Hash, Google Maglev, and interactive Consistent Hashing Lab.
- **Topic 6.2: Gossip Membership, Leases & Fencing Locks** — Epidemic gossip, SWIM/Lifeguard & Φ-Accrual failure detection, ZooKeeper/etcd leases, why distributed locks require storage-enforced fencing tokens (Kleppmann vs. Redlock).

---

## Chapter 7: Distributed Storage & Event-Log Architectures
*Prerequisites: Chapters 1–6.*

- **Topic 7.1: Distributed Commit Logs: Apache Kafka, KRaft & BookKeeper** — Append-only partitioned log segments & Consumer Groups, ISR durability & High Watermark truncation, KIP-101/KIP-320 Leader-Epoch truncation (with interactive lab), Producer Idempotence & EOS (KIP-98), KRaft replacing ZooKeeper (KIP-500/595), and coupled Kafka brokers vs. decoupled BookKeeper/Pulsar fenced striped ledgers.
- **Topic 7.2: Landmark Cloud Storage Systems & Deterministic Simulation Testing** — LSM vs. B-Tree foundations, Dynamo (SOSP 2007), Bigtable (OSDI 2006), Amazon S3 strong consistency, erasure coding & ShardStore lightweight formal methods (SOSP 2021), and FoundationDB unbundled ACID & Deterministic Simulation Testing (SIGMOD 2021).

---

## Chapter 8: Production Resilience, Tail Latency & Overload Control
*Prerequisites: Chapters 1–7.*

- **Topic 8.1: The Tail at Scale: Percentiles, Fan-Out & Tail-Tolerant Techniques** — Heavy-tailed percentiles & M/M/1 + Pollaczek–Khinchine queueing knees, Dean & Barroso (CACM 2013) fan-out amplification math (`1 - (1 - p)^N`), p95 hedged & tied requests, canary requests, micro-partitioning, and interactive Fan-Out Tail Latency Lab.
- **Topic 8.2: Metastable Failures, Overload Control & Blast-Radius Isolation** — Bronson et al. (HotOS 2021) metastable failures & hysteresis, interactive Retry Storm Defense Isolation Lab, exponential backoff with full jitter, token-bucket retry budgets, circuit breakers/bulkheads, LIFO + CoDel, Little's Law + TCP Vegas adaptive concurrency limits, and cell-based shuffle sharding.

---

## Chapter 9: Durable Execution, CRDTs & Byzantine Fault Tolerance
*Prerequisites: Chapters 1–8.*

- **Topic 9.1: Durable Execution & Workflow Engines (Temporal / Cadence)** — Event-sourced History Logs, deterministic replay vs. side-effecting Activities, `NonDeterministicError` & workflow versioning, Sticky Execution Caching, Continue-As-New, and interactive Durable Replay Lab.
- **Topic 9.2: CRDTs, CALM Theorem & Multi-Region Active-Active** — Strong Eventual Consistency (SEC), Join-Semilattice laws (`⊔`), CvRDT/CmRDT/Delta-State CRDTs, concrete CRDT zoo (G/PN-Counter, LWW-Element-Set, OR-Set + interactive OR-Set Merge Lab), the CALM Theorem, bounded escrow, and collaborative text (OT vs. Sequence CRDTs: RGA, Yjs, Automerge).
- **Topic 9.3: Byzantine Fault Tolerance (PBFT, HotStuff, DAG-BFT) & Leaderless Consensus** — Crash vs. Byzantine equivocation, `N ≥ 3f + 1` quorum-intersection proof, PBFT 3-phase protocol & `O(N³)` view-change wall, Tendermint/CometBFT, HotStuff linear `O(N)` threshold QCs & pipelined 3-chain commit, DAG-BFT (Narwhal & Tusk, Bullshark, Mysticeti at NDSS 2025), and Leaderless EPaxos.

---

## Chapter 10: Control Planes, Global Snapshots, Tracing & Production Postmortems
*Prerequisites: Chapters 1–9.*

- **Topic 10.1: Control Planes, Level-Triggered Reconciliation & Static Stability** — Control plane vs. data plane separation, edge- vs. level-triggered reconciliation, AWS static stability, gray failures (HotOS '17), Kubernetes Shared Informers & Watch Bookmarks, Envoy xDS (SotW vs. Delta, ACK/NACK), Knight Capital blast-radius guardrails, and interactive Control Plane & Reconciler Fault Lab.
- **Topic 10.2: Consistent Cuts (Chandy–Lamport), Distributed Tracing & Production Postmortems** — Chandy–Lamport global snapshot algorithm, Google Dapper / OpenTelemetry W3C `traceparent` & tail-based sampling, forensic dissections of AWS S3 (2017), GitHub MySQL (2018), AWS Kinesis (2020), Jepsen bug taxonomy (Knossos/Porcupine/Elle), and TLA+ + Deterministic Simulation Testing synthesis.
