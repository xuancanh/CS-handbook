# Curriculum: Data Structures

> **Area:** 02 · Algorithms and Theory · **Track:** Hardware-Sympathetic Layout, SIMD Hashing & Filters, In-RAM Search Trees, Range Engines, Persistent/Prolly Trees & Succinct Sketches  
> **Audience:** Graduate students & Staff/Principal Engineers  
> **Format:** 6 Chapters · 6 Bespoke Interactive Labs · Slide Mode (progressive 4-altitude reveal) & Reference Mode

---

## Pedagogical Arc & Prerequisite DAG

```
Ch 1 Memory Layout, Arrays, Rings & Bitmaps
  ├──► Ch 2 Hashing, SwissTable & Probabilistic Filters
  ├──► Ch 3 Search Trees, B-Trees & ART in RAM
  │      └──► Ch 5 Persistent Structures, HAMTs & Prolly Trees
  └──► Ch 4 Priority Queues, Fenwick Trees & Segment Trees
Ch 1 + Ch 2 + Ch 3 ──► Ch 6 Succinct Data Structures, Graphs & Streaming Sketches
```

---

## Chapter Breakdown & Interactive Labs

### Ch 1 · Memory Layout, Arrays, Ring Buffers & Bitmaps (`01-memory-layout-arrays-bitmaps`)
- **Prerequisites:** Basic arrays, pointers, CPU L1/L2/L3 cache lines (`64 B`)
- **Topics & Depth:**
  - Pointer-chasing vs. contiguous cache lines (`64 B`), Spatial & Temporal Locality, **AoS vs. SoA vs. AoSoA** SIMD struct layouts, small-buffer/short-string optimization (**SBO / SSO**), amortized dynamic-array growth factor ($\phi$ vs $2\times$ memory reuse).
  - Power-of-two ring buffers with bitmask wrapping, false sharing & `alignas(64)` cache-line padding, intrusive linked structures (`container_of`) vs. slab/arena chunking.
  - Compressed bitsets: **Roaring Bitmaps** (hybrid sorted array / `65,536`-bit container / RLE runs), hardware `POPCNT`/`TZCNT` bit-parallel intersections, and `perf stat` L1D/LLC miss diagnostics.
- **Lab:** `CacheLineAndBitsetLab` — Interactive Step-0 POE AoS-vs-SoA cache-line fetch & Roaring Bitmap container selection simulator.

### Ch 2 · Hashing, SwissTable & Probabilistic Filters (`02-hashing-swisstable-filters`)
- **Prerequisites:** Ch 1 (`ds-01-memory-layout`)
- **Topics & Depth:**
  - Universal hashing, **HashDoS** collision floods & keyed **SipHash-2-4**; Separate Chaining vs. Open Addressing, Robin Hood backward-shift deletion, Load Factor vs. probe length curves.
  - **SwissTable (`absl::flat_hash_map` / Rust `hashbrown`)**: `H1` (57-bit index) vs. `H2` (7-bit control tag), `16 B` SSE2 `_mm_cmpeq_epi8` / NEON group parallel probe + tombstone semantics.
  - Space-efficient set membership: **Bloom Filters** ($m/n$ vs $k$ false-positive optimization), **Cuckoo Filters** (deletion support), **XOR Filters & Ribbon Filters** (Graf & Lemire; RocksDB static SST filter savings).
- **Lab:** `SwissTableAndFilterLab` — Step-0 POE 16-slot SIMD `H2` control-byte probe & Bloom vs. Cuckoo vs. Ribbon bits-per-key simulator.

### Ch 3 · Search Trees, Cache-Aware B-Trees & Adaptive Radix Tries (`03-trees-btrees-art-in-ram`)
- **Prerequisites:** Ch 1 (`ds-01-memory-layout`), Ch 2 (`ds-02-hashing-filters`)
- **Topics & Depth:**
  - Pointer-based BSTs (Red-Black, AVL) and **AVL vs. Red-Black** rotation frequency vs. read depth; why binary nodes waste 90%+ of a cache line & defeat hardware prefetching.
  - **In-Memory B-Trees (`BTreeMap`)** & **Eytzinger / Cache-Oblivious** vEB layouts eliminating branch mispredictions (`cmov` binary search, node fanout matching cache lines).
  - **Adaptive Radix Tree (ART)** (Leis et al., ICDE 2013): `Node4`, `Node16` (SIMD compare), `Node48`, `Node256`, path compression & lazy expansion beating hash tables on ordered prefix scans.
- **Lab:** `ArtAndInRamBtreeLab` — Step-0 POE ART dynamic node promotion (`Node4 → Node16 → Node48 → Node256`) & Red-Black vs. Cache-Line B-Tree cache-miss trace.

### Ch 4 · Priority Queues, Fenwick Trees & Segment Trees (`04-heaps-ranges-fenwick-segment`)
- **Prerequisites:** Ch 1 (`ds-01-memory-layout`), Ch 3 (`ds-03-trees-art`)
- **Topics & Depth:**
  - Cache-friendly **$d$-ary heaps** ($d = 4$ or $8$), **Pairing & Fibonacci heaps** (`O(1)` decrease-key theory vs. pointer-chasing reality), **Hierarchical Timing Wheels** ($O(1)$ timer expiration in Linux/Netty/Kafka).
  - **Fenwick (Binary Indexed) Trees**: `i & -i` LSB decomposition for `O(log n)` prefix sums and cache-compact 1D arrays.
  - **Iterative & Lazy-Propagation Segment Trees**, **Sparse Tables (`O(1)` RMQ)**, and **2D Range / Interval / KD-Trees** bounding overlap queries.
- **Lab:** `SegmentAndFenwickLab` — Step-0 POE Fenwick `LSB` bitwalk & Lazy Segment Tree deferred range-update trace.

### Ch 5 · Persistent Data Structures, HAMTs & Prolly Trees (`05-persistent-prolly-rope-structures`)
- **Prerequisites:** Ch 1–3 (`ds-01`..`ds-03`)
- **Topics & Depth:**
  - Immutability & **Path Copying / Structural Sharing** (O(log n) persistent lists & trees for lock-free MVCC snapshots & compilers).
  - **Bitmapped Vector Tries & HAMTs** (Bagwell 2001): 32-way (`5-bit`) branching + `popcnt` bitmap compression (Clojure, Scala, immutable Rust crates) — `O(1)` effective height (`depth <= 7`).
  - **Ropes & Piece Tables** for large text editors (VS Code / Zed) & **Prolly (Probabilistic B-) Trees** (content-defined rolling-hash chunk boundaries enabling history-independent O(diff) Git/Dolt sync).
- **Lab:** `PersistentHamtProllyLab` — Step-0 POE HAMT 32-bit popcount sparse array update & Prolly tree history-independent structural diff trace.

### Ch 6 · Succinct Data Structures, Graphs & Streaming Sketches (`06-succinct-graphs-sketches`)
- **Prerequisites:** Ch 1–3 (`ds-01`..`ds-03`)
- **Topics & Depth:**
  - Information-theoretic lower bounds: **Jacobson Rank/Select (`o(n)` overhead)** (`select` / `rank` in O(1) via 2-level lookup + `popcnt`) & **Wavelet Trees** for range-quantile / FM-index queries.
  - High-performance graph representations: **CSR (Compressed Sparse Row)** vs. Adjacency Lists vs. **PCSRs / Aspen** dynamic parallel batch-update graphs.
  - Sublinear Streaming Sketches: **Count-Min Sketch** ($\epsilon, \delta$ frequency bounds), **HyperLogLog++** (harmonic mean + sparse bias correction, Redis/BigQuery), and **DDSketch / KLL** quantiles.
- **Lab:** `SuccinctRankSelectLab` — Step-0 POE Rank/Select `o(n)` superblock/subblock query & HyperLogLog++ leading-zero register cardinality simulator.
