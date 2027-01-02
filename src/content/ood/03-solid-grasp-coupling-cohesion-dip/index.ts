import type { Module } from '@/types/content';
import { solidAndGraspPrinciplesTopic } from './solidAndGraspPrinciples';
import { connascenceAndAcyclicGraphsTopic } from './connascenceAndAcyclicGraphs';

export const oodModule03SolidConnascence: Module = {
  id: '03-solid-grasp-coupling-cohesion-dip',
  number: 3,
  title: 'SOLID, GRASP, Coupling, Cohesion & DIP',
  subtitle:
    'SRP as axis of change, OCP/ISP/DIP plugin boundaries, GRASP heuristics, Law of Demeter, the Connascence strength taxonomy, Acyclic Dependencies (ADP/SDP/SAP), and CI fitness functions.',
  prerequisites:
    'Chapters 1–2 (Encapsulation, Interfaces/Traits, Composition, and LSP).',
  status: 'ready',
  topics: [
    solidAndGraspPrinciplesTopic,
    connascenceAndAcyclicGraphsTopic,
  ],
};
