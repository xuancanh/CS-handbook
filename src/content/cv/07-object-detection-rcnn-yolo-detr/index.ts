import type { Module } from '@/types/content';
import { detectionMetricsAndTwoStageVsYoloTopic } from './detectionMetricsAndTwoStageVsYolo';
import { nmsToDetrAndOpenVocabTopic } from './nmsToDetrAndOpenVocab';

export const cvModule07ObjectDetection: Module = {
  id: '07-object-detection-rcnn-yolo-detr',
  number: 7,
  title: 'Object Detection: R-CNN, YOLO & DETR',
  subtitle:
    'Precision–recall, IoU / GIoU / CIoU losses, COCO mAP@0.5:0.95 evaluation, two-stage Faster R-CNN (RPN + RoIAlign) vs. single-stage anchor-free YOLO heads, NMS crowding failures, and set-prediction DETR / Grounding DINO via bipartite Hungarian matching.',
  prerequisites:
    'Chapters 5–6 (Visual backbones, FPN feature pyramids, and transformer attention).',
  status: 'ready',
  topics: [detectionMetricsAndTwoStageVsYoloTopic, nmsToDetrAndOpenVocabTopic],
};
