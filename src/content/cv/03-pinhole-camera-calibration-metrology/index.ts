import type { Module } from '@/types/content';
import { pinholeAndHomogeneousGeometryTopic } from './pinholeAndHomogeneousGeometry';
import { intrinsicsExtrinsicsDistortionTopic } from './intrinsicsExtrinsicsDistortion';
import { zhangCalibrationAndMetrologyTopic } from './zhangCalibrationAndMetrology';

export const cvModule03PinholeCalibration: Module = {
  id: '03-pinhole-camera-calibration-metrology',
  number: 3,
  title: 'Pinhole Camera Model, Calibration & 3D Metrology',
  subtitle:
    'Perspective projection x ~ K[R|t]X, homogeneous coordinates & vanishing points, intrinsic matrix (fx, fy, cx, cy, s) vs. 6-DoF extrinsic pose, radial (k1, k2) & tangential distortion, Zhang checkerboard calibration, and single-view 3D metrology.',
  prerequisites:
    'Chapters 1–2 (2D coordinates, linear algebra / SVD, and planar DLT homography estimation).',
  status: 'ready',
  topics: [
    pinholeAndHomogeneousGeometryTopic,
    intrinsicsExtrinsicsDistortionTopic,
    zhangCalibrationAndMetrologyTopic,
  ],
};
