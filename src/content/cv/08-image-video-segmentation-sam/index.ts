import type { Module } from '@/types/content';
import { segmentationParadigmsAndMaskArchsTopic } from './segmentationParadigmsAndMaskArchs';
import { samAndVideoMemoryPromptingTopic } from './samAndVideoMemoryPrompting';

export const cvModule08SegmentationSam: Module = {
  id: '08-image-video-segmentation-sam',
  number: 8,
  title: 'Image & Video Segmentation: U-Net, Mask2Former & SAM',
  subtitle:
    'Semantic vs. Instance vs. Panoptic segmentation + Dice/mIoU/PQ metrics, FCN & U-Net encoder–decoder skip connections, Mask2Former masked cross-attention, SAM & SAM 2 promptable decoders + streaming video memory banks, and open-vocabulary mask grounding.',
  prerequisites:
    'Chapters 5–7 (Motion tracking, ViT/Swin/Hiera backbones, and Hungarian set prediction).',
  status: 'ready',
  topics: [segmentationParadigmsAndMaskArchsTopic, samAndVideoMemoryPromptingTopic],
};
