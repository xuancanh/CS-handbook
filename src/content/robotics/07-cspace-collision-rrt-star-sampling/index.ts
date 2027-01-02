import type { Module } from '@/types/content';
import { cspaceAndCollisionTopic } from './cspaceAndCollision';
import { samplingPlannersAndSteeringTopic } from './samplingPlannersAndSteering';

export const roboModule07SamplingPlanning: Module = {
  id: '07-cspace-collision-rrt-star-sampling',
  number: 7,
  title: 'C-Space, Collision Checking & Sampling Planners',
  subtitle:
    'C_obs vs. C_free, Minkowski sums, joint-space torus topology, BVH broad phase & GJK/EPA narrow phase, PRM, RRT, RRT-Connect, RRT*/BIT* optimality, and Dubins–Reeds–Shepp steering.',
  prerequisites:
    'Basic 2D/3D vectors, dot products, forward kinematics, and graph search (BFS/A*).',
  status: 'ready',
  topics: [cspaceAndCollisionTopic, samplingPlannersAndSteeringTopic],
};
