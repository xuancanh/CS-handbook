import type { Module } from '@/types/content';
import { opticalFlowFoundationsTopic } from './opticalFlowFoundations';
import { deepFlowAndTrackingTopic } from './deepFlowAndTracking';

export const cvModule05OpticalFlowTracking: Module = {
  id: '05-motion-optical-flow-tracking',
  number: 5,
  title: 'Motion, Optical Flow & Object Tracking',
  subtitle:
    'Brightness constancy (I_x u + I_y v + I_t = 0) & aperture ambiguity, Lucas–Kanade local least squares vs. Horn–Schunck global smoothness, coarse-to-fine pyramid warping, RAFT 4D correlation volumes, SORT / ByteTrack Kalman + Hungarian MOT, and CoTracker dense video point tracking.',
  prerequisites:
    'Chapters 1–4 (Image gradients, spatial filtering, keypoints, and multi-view camera motion).',
  status: 'ready',
  topics: [opticalFlowFoundationsTopic, deepFlowAndTrackingTopic],
};
