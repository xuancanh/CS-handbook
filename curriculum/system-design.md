# Curriculum: System Design

> **Area:** 05 · Networks and Distribution · **Track:** Back-of-the-Envelope Capacity & Tail Latency, API Contracts & Idempotency, Multi-Region Data Planes, and Cell-Based Resilience & Load Shedding  
> **Audience:** Graduate students & Staff/Principal Engineers  
> **Format:** 4 Chapters · 4 Bespoke Interactive Labs · Slide Mode (progressive 4-altitude reveal) & Reference Mode

---

## Pedagogical Arc & Prerequisite DAG

```
Ch 1 Requirements, Capacity Planning & Tail-Latency Math
  └──► Ch 2 Service Boundaries, API Contracts & Idempotent Workflows
         ├──► Ch 3 Caching, Sharding & Multi-Region Active-Active
         └──► Ch 4 Resilience, Rate Limiting, Load Shedding & Cell Architectures
```

---

## Chapter Breakdown & Interactive Labs

### Ch 1 · Requirements, Capacity Planning & Tail Latency (`01-requirements-capacity-back-of-envelope`)
- **Prerequisites:** Computer Networks (TCP/TLS RTT, BDP) & Distributed Systems foundations
- **Topics & Depth:**
  - Functional vs. non-functional requirements (**SLI, SLO, SLA**, error budgets & burn-rate alerting).
  - **Back-of-the-Envelope (BOE) Engineering**: QPS/RPS peak-to-average multipliers (`3×–5×`), payload bandwidth, storage retention + replication amplification (`3×`), RAM working-set sizing, and **USE / RED** bottleneck identification.
  - **Queueing & Tail Latency**: **Little’s Law** ($L = \lambda W$), $M/M/1$ saturation cliff at $\rho \to 1$, **Fan-Out Amplification** ($1 - (1-p)^k$), and **Hedged Requests / Tied Requests** (`Dean & Barroso`, *Tail at Scale* 2013).
- **Lab:** `CapacityAndTailLatencyLab` — Step-0 POE Little's Law queueing cliff, Fan-Out $P_{99}$ amplification, and Hedged Request tail-trimming budget simulator.

### Ch 2 · Service Boundaries, API Contracts & Idempotency (`02-api-contracts-schemas-idempotency`)
- **Prerequisites:** Ch 1 (`sysd-01-capacity`)
- **Topics & Depth:**
  - **Domain Boundaries & Bounded Contexts**: Avoid distributed monoliths; synchronous RPC (**gRPC / HTTP/2 / Protobuf**) vs. GraphQL/REST vs. asynchronous event backbones; Cursor vs. Offset pagination cliffs at deep pages.
  - **Zero-Downtime Schema Evolution**: Protobuf/Avro field numbers, **Forward, Backward & Full Compatibility** rules, and the **Expand–Contract** zero-downtime database DDL migration pattern.
  - **Idempotency & At-Least-Once Workflows**: Stripe-style `Idempotency-Key` state machines + unique constraint leases, **Transactional Outbox + Debezium CDC**, and webhook delivery with HMAC signatures + exponential backoff + DLQs.
- **Lab:** `SchemaEvolutionIdempotencyLab` — Step-0 POE Expand–Contract migration safety validator & Duplicate Retry `Idempotency-Key` + Transactional Outbox race simulator.

### Ch 3 · Caching, Sharding & Multi-Region Active-Active (`03-caching-sharding-multi-region`)
- **Prerequisites:** Ch 1–2 (`sysd-01`, `sysd-02`)
- **Topics & Depth:**
  - **Caching Topologies**: Look-aside vs. Read-Through vs. Write-Behind, **Cache Stampede / Thundering Herd** (`Singleflight` request coalescing + jitter + probabilistic early expiration XFetch), **Facebook Memcache (`NSDI 2013`)** leases + regional pools + cold-cluster warmup.
  - **Sharding & Hot Keys**: Range vs. Consistent Hashing with virtual nodes, compound shard keys, **Scatter–Gather**, write-sharding (`userId#0..N`) and read-through local caches for Taylor-Swift/celebrity hot partitions.
  - **Multi-Region Geo-Distribution**: Follow-the-sun read replicas vs. Active-Active multi-writer (conflict resolution via **LWW vs. CRDTs vs. Spanner regional pinning**), GDPR/data-residency pinning, and safe **DNS/Anycast failover** without overwhelming cold standby capacity.
- **Lab:** `MultiRegionFailoverLab` — Step-0 POE Cache Stampede `Singleflight` + Lease defense & Multi-Region Active-Active Failover capacity-surge simulator.

### Ch 4 · Resilience, Rate Limiting, Load Shedding & Cells (`04-resilience-rate-limiting-cells`)
- **Prerequisites:** Ch 1–3 (`sysd-01`..`sysd-03`)
- **Topics & Depth:**
  - **Rate Limiting Algorithms**: Token Bucket, Leaky Bucket, Fixed Window boundary bursts (`2×`), Sliding Window Log vs. **Sliding Window Counter**, Redis Lua atomic counters vs. Envoy Global Ratelimit fallback.
  - **Overload Protection & Backpressure**: Retry storms & **Metastable Failure loops**, **Exponential Backoff + Full Jitter**, **Circuit Breakers** vs. **Adaptive Concurrency Limits (AIMD / Vegas / CoDel)** + **Priority-Based Load Shedding** (Google SRE critical-plus → sheddable).
  - **Bulkheads & Cell-Based Architecture (AWS Shuffle Sharding)**: Why shared global control planes create catastrophic blast radius; deterministic tenant-to-cell **Shuffle Sharding** (`C(N, K)`) isolating noisy neighbors & poison pills; Game Days & Chaos verification.
- **Lab:** `CellBlastRadiusLoadShedLab` — Step-0 POE Metastable Retry Storm + Adaptive Load Shedding & AWS Shuffle-Sharding Blast-Radius simulator.
