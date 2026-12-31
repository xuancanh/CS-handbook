import type { Module } from '@/types/content';
import { orgScalingAndTeamTopologiesTopic } from './orgScalingAndTeamTopologies';
import { cognitiveLoadPavedRoadsStaffTopic } from './cognitiveLoadPavedRoadsStaff';
import { orgScalingStaffLabTopic } from './orgScalingStaffLabTopic';

export const sweModule08OrgScalingStaff: Module = {
  id: '08-org-scaling-team-topologies-staff',
  number: 8,
  title: 'Socio-Technical Org Scaling, Team Topologies & Staff Leadership',
  subtitle:
    'Quadratic communication walls & Dunbar limits (10 → 1,000+ engineers), Team Topologies (Stream-Aligned, Platform, Enabling, Complicated-Subsystem) + explicit interaction modes (Collaboration, X-as-a-Service, Facilitating), protecting Cognitive Load (Intrinsic vs. Extraneous/Germane), Golden Paths vs. ivory-tower mandates, and Staff+ leadership archetypes without formal authority.',
  prerequisites:
    'Chapters 2 & 7 (Conway’s Law, Modular Monoliths, Production Readiness Reviews, and Error Budget Governance).',
  status: 'ready',
  topics: [
    orgScalingAndTeamTopologiesTopic,
    cognitiveLoadPavedRoadsStaffTopic,
    orgScalingStaffLabTopic,
  ],
};
