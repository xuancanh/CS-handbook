import type { Module } from '@/types/content';
import { epipolarGeometryAndEightPointTopic } from './epipolarGeometryAndEightPoint';
import { stereoDisparityAndSgmTopic } from './stereoDisparityAndSgm';
import { pnpBundleAdjustmentAnd3dFoundationsTopic } from './pnpBundleAdjustmentAnd3dFoundations';

export const cvModule04EpipolarSfm: Module = {
  id: '04-epipolar-geometry-stereo-sfm',
  number: 4,
  title: 'Epipolar Geometry, Stereo Vision & Structure from Motion',
  subtitle:
    'Two-view epipolar constraint x\'^T F x = 0, Essential (E = [t]_x R) vs. Fundamental (F) matrices, Hartley normalized 8-point algorithm, linear triangulation, rectified stereo disparity (Z = fB/d) & Semi-Global Matching (SGM), PnP, sparse Schur Bundle Adjustment, and COLMAP vs. DUSt3R / VGGT.',
  prerequisites:
    'Chapters 2–3 (RANSAC, SVD/DLT, intrinsic K, extrinsic [R|t], and camera projection P = K[R|t]).',
  status: 'ready',
  topics: [
    epipolarGeometryAndEightPointTopic,
    stereoDisparityAndSgmTopic,
    pnpBundleAdjustmentAnd3dFoundationsTopic,
  ],
};
