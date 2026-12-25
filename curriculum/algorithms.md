# Curriculum: Algorithms

> **Area:** 02 · Algorithms and Theory · **Track:** Foundational Sorting/Graphs, Correctness & Amortized Bounds, FFT & Selection, Dynamic Programming, Matroids, Shortest Paths & A*, Max-Flow/Matching, String Compression & ReDoS, Randomized Sketches, External-Memory/Cache-Oblivious, NP-Hardness/Vector ANN & Complexity Theory  
> **Audience:** Graduate students & Staff/Principal Engineers  
> **Format:** 12 Chapters · 12 Bespoke Interactive Labs · Slide Mode & Reference Mode

---

## Prerequisite DAG

```
Ch 1 Foundational Sorting, Binary Search & Graph Traversals
  └──► Ch 2 Correctness & Amortized Analysis
        ├──► Ch 3 Divide & Conquer, FFT & Selection
        ├──► Ch 4 Dynamic Programming & State Optimization
        ├──► Ch 5 Greedy, Matroids & Scheduling
        ├──► Ch 6 Shortest Paths, A* & Contraction Hierarchies
        │      └──► Ch 7 Network Flows, Matching & Min-Cost Flow
        ├──► Ch 8 String Matching, Suffix Arrays, zstd & ReDoS
        ├──► Ch 9 Randomized Algorithms & Streaming Sketches
        └──► Ch 10 External-Memory & Cache-Oblivious Algorithms
Ch 4..10 ──► Ch 11 NP-Completeness, Approximation & Vector ANN (HNSW / DiskANN)
               └──► Ch 12 Complexity Theory: Hierarchies, Space, PH, IP, PCP & Fine-Grained
```

---

## Chapters & Bespoke Step-0 POE Labs

1. **`11-sorting-binary-search-graph-basics` (`algoModule11SortingGraphBasics`) [Ch 1]** — Asymptotic classes ($O/\Omega/\Theta/o/\omega$), RAM model, Comparison Sorting (Insertion, MergeSort, Quicksort Lomuto/Hoare/3-way, Heapsort, Timsort/`pdqsort`), $\Omega(n \log n)$ decision-tree lower bound, Linear Sorting (Counting, LSD/MSD Radix, Bucket), Binary/Parametric Search, BFS/DFS edge classification, Topological Sort, Tarjan/Kosaraju SCCs, Bridges & Articulation Points. Lab: `SortingAndGraphTraversalLab`.
2. **`01-correctness-amortized-potential` (`algoModule01Amortized`) [Ch 2]** — Loop invariants, Master Theorem & Akra–Bazzi, Aggregate/Accounting/Potential method ($\Phi$), Union–Find (`α(n)` inverse Ackermann rank + path compression). Lab: `AmortizedPotentialLab`.
3. **`02-divide-conquer-fft-selection` (`algoModule02DivideConquer`) [Ch 3]** — Karatsuba & Strassen, Cooley–Tukey Fast Fourier Transform (FFT) polynomial multiplication ($O(n \log n)$), Deterministic Median-of-Medians ($O(n)$) vs. Introselect. Lab: `FftAndDivideConquerLab`.
4. **`03-dynamic-programming-state-opt` (`algoModule03DynamicProg`) [Ch 4]** — Optimal substructure & DAG longest paths, Knapsack/LCS/Edit Distance, Bitmask DP, Divide-and-Conquer DP, Monotone-Queue / Convex Hull Trick (CHT) slopes. Lab: `DpTableAndDagLab`.
5. **`04-greedy-matroids-scheduling` (`algoModule04GreedyMatroids`) [Ch 5]** — Exchange arguments, Huffman coding & interval scheduling, Matroids ($I$ hereditary & exchange properties), Kruskal/Prim MST correctness & Borůvka parallelism. Lab: `GreedyMatroidLab`.
6. **`05-shortest-paths-astar-routing` (`algoModule05ShortestPaths`) [Ch 6]** — BFS / 0–1 BFS, Dijkstra binary vs $d$-ary heap, Bellman–Ford / SPFA negative cycles, Johnson's all-pairs reweighting, A* admissible/consistent heuristics & Contraction Hierarchies. Lab: `ShortestPathAstarLab`.
7. **`06-network-flows-matching-cuts` (`algoModule06NetworkFlows`) [Ch 7]** — Residual networks & Max-Flow Min-Cut theorem, Edmonds–Karp, Dinic's blocking flows ($O(E \sqrt{V})$ unit graphs), Push-Relabel FIFO/highest-label, Hopcroft–Karp bipartite matching & Min-Cost Max-Flow potentials. Lab: `DinicMaxFlowLab`.
8. **`07-string-algorithms-compression-redos` (`algoModule07StringsComp`) [Ch 8]** — KMP failure function & Z-algorithm, Aho–Corasick multi-pattern automata, Suffix Arrays (`SA-IS`) + Kasai LCP, Finite-State Transducers (`FST`), LZ77/FSE/`zstd` internals, NFA exponential ReDoS vs Thompson DFA linear scan (`RE2`). Lab: `StringMatchAndRedosLab`.
9. **`08-randomized-streaming-sketches` (`algoModule08Randomized`) [Ch 9]** — Las Vegas vs. Monte Carlo, Randomized Quickselect & Karger's contraction Min-Cut, Reservoir Sampling (`Algorithm R`/`L`), MinHash & Locality-Sensitive Hashing (`LSH`), Misra–Gries heavy hitters. Lab: `RandomizedSketchLab`.
10. **`09-external-memory-cache-oblivious` (`algoModule09ExternalMemory`) [Ch 10]** — External-Memory ($M, B$) I/O model ($\log_{M/B}(N/B)$), $k$-way Replacement Selection & External Merge Sort, Cache-Oblivious Matrix Transpose ($O(n^2/B)$), Funnel Sort, and static van Emde Boas (`vEB`) tree layouts. Lab: `ExternalMemoryIoLab`.
11. **`10-np-completeness-approx-ann` (`algoModule10NpAndAnn`) [Ch 11]** — P, NP, Cook–Levin SAT, Karp reductions (`3-SAT -> CLIQUE/VERTEX-COVER/HAM-CYCLE`), Approximation (`2`-approx Vertex Cover, Christofides `1.5`-approx Metric TSP, FPTAS Knapsack), and High-Dimensional Vector ANN (**HNSW** navigable small worlds vs. **DiskANN / Vamana** SSD graphs). Lab: `HnswAndApproxLab`.
12. **`12-complexity-theory-hierarchies-pcp` (`algoModule12ComplexityTheory`) [Ch 12]** — Formal DTM/NTM `TIME`/`SPACE` classes, Ladner's Theorem, Time & Space Hierarchy Theorems, Savitch's Theorem (`PSPACE = NPSPACE`), `TQBF`, `L`/`NL`/`co-NL` (Immerman–Szelepcsényi), `BPP`/`RP`/`ZPP` (Sipser–Gács–Lautemann), Polynomial Hierarchy (`PH`), Proof Barriers (Relativization, Natural Proofs, Algebrization), `IP = PSPACE`, `PCP` Theorem & Approximation Hardness, `#P`, and Fine-Grained Complexity (`ETH`/`SETH`/`3SUM`/`APSP`). Lab: `ComplexityHierarchyAndPcpLab`.
