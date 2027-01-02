import type { Module } from '@/types/content';
import { mappingAndScanMatchingTopic } from './mappingAndScanMatching';
import { factorGraphsAndSotaSlamTopic } from './factorGraphsAndSotaSlam';

export const roboModule06FactorGraphSlam: Module = {
  id: '06-vio-pose-graph-factor-graph-slam',
  number: 6,
  title: 'VIO, Pose-Graph Optimization & Factor-Graph SLAM',
  subtitle:
    'Log-odds occupancy grids, point-to-point vs. point-to-plane ICP & NDT scan matching, MSCKF vs. optimization VIO, sparse Pose-Graph optimization (GN/LM/Schur), GTSAM/iSAM2 factor graphs, Huber/Cauchy/GNC loop closure, FAST-LIO2, and 3DGS SLAM.',
  prerequisites:
    'Chapters 1, 4 & 5 (SE(3) manifolds, LiDAR deskewing, ESKF/IEKF, and IMU preintegration).',
  status: 'ready',
  topics: [mappingAndScanMatchingTopic, factorGraphsAndSotaSlamTopic],
};
