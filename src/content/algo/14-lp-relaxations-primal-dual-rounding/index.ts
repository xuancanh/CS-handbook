import type { Module } from '@/types/content';
import { lpRelaxationsDualityAndRoundingTopic } from './lpRelaxationsDualityAndRounding';
import { primalDualSdpHierarchiesAndProdTopic } from './primalDualSdpHierarchiesAndProd';

export const algoModule14LpRounding: Module = {
  id: 'algo-14-lp-rounding',
  number: 13,
  title: 'LP Relaxations, Primal-Dual & Randomized Rounding for Approximation',
  subtitle:
    'Integer programming hardness, fractional LP relaxations & integrality gaps (Vertex Cover 2× vs. Held–Karp Metric TSP), Weak/Strong LP Duality & Total Unimodularity (TUM exactness), deterministic half-integral 2-approx Vertex Cover, randomized rounding + Chernoff bounds (O(log n) Set Cover & Goemans–Williamson 3/4 MAX-SAT), Primal-Dual schema (Set Cover / Steiner Forest), Goemans–Williamson 0.878 SDP hyperplane rounding, Sherali–Adams / Sum-of-Squares hierarchies, Karlin–Klein–Oveis Gharan TSP & m^{1+o(1)} flows, and cloud VM bin-packing / placement / routing.',
  prerequisites:
    'Chapters 7, 9, and 12 (algo-06-network-flows, algo-08-randomized, algo-10-np-ann) — Max-Flow/Min-Cut duality, Chernoff tail bounds, and NP-Completeness / approximation ratios.',
  status: 'ready',
  topics: [lpRelaxationsDualityAndRoundingTopic, primalDualSdpHierarchiesAndProdTopic],
};
