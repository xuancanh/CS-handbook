# Curriculum: Algorithms

> **Area:** 02 · Algorithms and Theory · **Track:** Foundational Sorting/Graphs, Correctness & Amortized Bounds, FFT & Selection, Dynamic Programming, Matroids, Shortest Paths & A*, Max-Flow/Matching, String Compression & ReDoS, Randomized Sketches, Online Algorithms & Learning-Augmented Bounds, External-Memory/Cache-Oblivious, NP-Hardness/Vector ANN, LP/Primal-Dual/SDP Rounding, Parameterized Complexity (FPT)/Treewidth/Combinatorial Games & Complexity Theory  
> **Audience:** Graduate students & Staff/Principal Engineers  
> **Format:** 15 Chapters · 15 Bespoke Interactive Labs · Slide Mode & Reference Mode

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
        │      └──► Ch 10 Online Algorithms, Competitive Analysis & Learning-Augmented Bounds
        └──► Ch 11 External-Memory & Cache-Oblivious Algorithms
Ch 4..11 ──► Ch 12 NP-Completeness, Approximation & Vector ANN (HNSW / DiskANN)
               └──► Ch 13 LP Relaxations, Primal-Dual & Randomized/SDP Rounding
                      └──► Ch 14 Parameterized Complexity (FPT), Kernelization, Treewidth & Games
                             └──► Ch 15 Complexity Theory: Hierarchies, Space, PH, IP, PCP & Fine-Grained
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
10. **`13-online-algorithms-competitive-analysis` (`algoModule13OnlineCompetitive`) [Ch 10]** — Competitive ratio $\rho$, Oblivious vs. Adaptive-Online vs. Adaptive-Offline adversaries, Yao’s Minimax Principle, Ski Rental (deterministic $2$ vs. Karlin randomized $e/(e-1)$), Online Paging (deterministic $k$ vs. Randomized Marking $2H_k$), Graham List Scheduling ($2 - 1/m$), Secretary ($1/e$), Prophet Inequalities ($1/2$), Online Primal-Dual / AdWords ($1 - 1/e$), 2024–2026 Learning-Augmented Algorithms (consistency vs. robustness Pareto frontiers), and cloud spot/load-shedding/CDN bounds. Lab: `OnlineCompetitiveLab`.
11. **`09-external-memory-cache-oblivious` (`algoModule09ExternalMemory`) [Ch 11]** — External-Memory ($M, B$) I/O model ($\log_{M/B}(N/B)$), $k$-way Replacement Selection & External Merge Sort, Cache-Oblivious Matrix Transpose ($O(n^2/B)$), Funnel Sort, and static van Emde Boas (`vEB`) tree layouts. Lab: `ExternalMemoryIoLab`.
12. **`10-np-completeness-approx-ann` (`algoModule10NpAndAnn`) [Ch 12]** — P, NP, Cook–Levin SAT, Karp reductions (`3-SAT -> CLIQUE/VERTEX-COVER/HAM-CYCLE`), Approximation (`2`-approx Vertex Cover, Christofides `1.5`-approx Metric TSP, FPTAS Knapsack), and High-Dimensional Vector ANN (**HNSW** navigable small worlds vs. **DiskANN / Vamana** SSD graphs). Lab: `HnswAndApproxLab`.
13. **`14-lp-relaxations-primal-dual-rounding` (`algoModule14LpRounding`) [Ch 13]** — ILP hardness & fractional LP relaxations, Integrality Gaps (Vertex Cover $2\times$ vs. Held–Karp TSP), Weak/Strong LP Duality & Total Unimodularity (`TUM`), Deterministic Half-Integral Rounding ($2$-approx Weighted Vertex Cover), Randomized Rounding + Chernoff ($O(\log n)$ Set Cover & GW $3/4$-approx MAX-SAT), Primal-Dual Schema (Set Cover / Steiner Forest), Goemans–Williamson $0.878$ SDP Hyperplane Rounding, Sherali–Adams / Sum-of-Squares (`SoS`) hierarchies, `Karlin–Klein–Oveis Gharan` TSP & $m^{1+o(1)}$ flows, and Cloud VM Config-LP packing / dependent placement / routing. Lab: `LpRoundingApproxLab`.
14. **`15-parameterized-fpt-treewidth-games` (`algoModule15FptTreewidthGames`) [Ch 14]** — Parameterized Complexity (`FPT`: $O(f(k)\cdot n^{O(1)})$ vs. `XP`), W-Hierarchy (`FPT ⊆ W[1] ⊆ W[2]`) & `ETH` $2^{o(k)} / n^{o(k)}$ bounds, Bounded Search Trees ($O(1.2738^k + kn)$ Vertex Cover), Polynomial Kernelization (Buss rules, Crown decomposition, Nemhauser–Trotter $2k$, Erdős–Rado Sunflower Lemma) vs. cross-composition (`coNP ⊆ NP/poly`) impossibility, Color Coding ($2^{O(k)}$ $k$-path + perfect hash derandomization), Iterative Compression (`3^k` OCT), Treewidth / Nice Tree Decompositions + Courcelle's $\mathrm{MSO}_2$ theorem vs. grid/expander cliffs, Impartial game `N`/`P` backward induction, Sprague–Grundy Theorem ($\mathcal{G}(G) = \operatorname{mex}\{\mathcal{G}(G')\}$, Nim XOR-sum) & Misère/Partizan/PSPACE-completeness limits, `PACE 2024–2026` solvers, Yannakakis / Worst-Case Optimal Joins (`WCOJ`, Shredded Yannakakis) & Thorup low-treewidth CFG register allocation. Lab: `FptTreewidthGamesLab`.
15. **`12-complexity-theory-hierarchies-pcp` (`algoModule12ComplexityTheory`) [Ch 15]** — Formal DTM/NTM `TIME`/`SPACE` classes, Ladner's Theorem, Time & Space Hierarchy Theorems, Savitch's Theorem (`PSPACE = NPSPACE`), `TQBF`, `L`/`NL`/`co-NL` (Immerman–Szelepcsényi), `BPP`/`RP`/`ZPP` (Sipser–Gács–Lautemann), Polynomial Hierarchy (`PH`), Proof Barriers (Relativization, Natural Proofs, Algebrization), `IP = PSPACE`, `PCP` Theorem & Approximation Hardness, `#P`, and Fine-Grained Complexity (`ETH`/`SETH`/`3SUM`/`APSP`). Lab: `ComplexityHierarchyAndPcpLab`.
