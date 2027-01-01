import type { Module } from '@/types/content';
import { zeroCopyDecodeAndTensorrtInt8Topic } from './zeroCopyDecodeAndTensorrtInt8';
import { batchingTailLatencyAndDomainShiftTopic } from './batchingTailLatencyAndDomainShift';

export const cvModule11EdgeCvProduction: Module = {
  id: '11-production-edge-cv-systems',
  number: 11,
  title: 'Production & Edge Computer Vision Systems',
  subtitle:
    'Why CPU cv2.imread stalls GPUs vs. zero-copy NVDEC, GStreamer NVMM & NVIDIA DALI; TensorRT INT8 PTQ calibration sensitivity on tiny boxes and keypoints; dynamic-resolution batching & O(N²) NMS worst-case tail latency; and lighting/weather domain-shift monitoring, synthetic sim-to-real validation & multi-camera fleet observability.',
  prerequisites:
    'Object Detection (YOLO, DETR), Spatial Backbones, and GPU Memory Hierarchy.',
  status: 'ready',
  topics: [zeroCopyDecodeAndTensorrtInt8Topic, batchingTailLatencyAndDomainShiftTopic],
};
