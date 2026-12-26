import type { Module } from '@/types/content';
import { maxFlowMinCutAndDinicTopic } from './maxFlowMinCutAndDinic';
import { pushRelabelMatchingAndMinCostTopic } from './pushRelabelMatchingAndMinCost';

export const algoModule06NetworkFlows: Module = {
  id: 'algo-06-network-flows',
  number: 7,
  title: 'Network Flows, Bipartite Matching & Min-Cut Duality',
  subtitle:
    'Kirchhoff flow conservation and residual back-edges, Ford–Fulkerson Max-Flow Min-Cut strong duality, Edmonds–Karp O(V E^2), Dinic level graphs and blocking flows (O(V^2 E) general and O(E sqrt(V)) unit networks), Push–Relabel preflows and Highest-Label Preflow-Push (HLPP), Hopcroft–Karp bipartite matching, Min-Cost Max-Flow (MCMF) with Johnson potentials, and O(E^(1+o(1))) almost-linear Interior-Point Methods.',
  prerequisites:
    'Chapter 6 (algo-05-shortest-paths) — Breadth-First Search (BFS), Dijkstra shortest paths, Bellman–Ford negative-cycle detection, and Johnson reweighting potentials.',
  status: 'ready',
  topics: [maxFlowMinCutAndDinicTopic, pushRelabelMatchingAndMinCostTopic],
};
