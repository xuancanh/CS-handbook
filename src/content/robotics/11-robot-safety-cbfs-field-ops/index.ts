import type { Module } from '@/types/content';
import { standardsCbfsAndHardwareSafetyTopic } from './standardsCbfsAndHardwareSafety';
import { telemetryClockSkewAndFieldOpsTopic } from './telemetryClockSkewAndFieldOps';

export const roboModule11SafetyCbfOps: Module = {
  id: '11-robot-safety-cbfs-field-ops',
  number: 11,
  title: 'Robot Safety, CBFs & Field Operations',
  subtitle:
    'ISO 10218/15066 force and speed limits, Control Barrier Functions (CBFs) as real-time QP safety filters, hardware E-stops & Safety PLCs/STO, MCAP/Foxglove telemetry, TF2/PTP clock-skew postmortems, and shadow validation.',
  prerequisites:
    'Basic kinematics, optimization/QP intuition (Chapters 8–9), and systems timing fundamentals.',
  status: 'ready',
  topics: [standardsCbfsAndHardwareSafetyTopic, telemetryClockSkewAndFieldOpsTopic],
};
