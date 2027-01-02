import type { Module } from '@/types/content';
import { designTokenSystemsTopic } from './designTokenSystems';
import { multimodalTouchVuiXrTopic } from './multimodalTouchVuiXr';

export const hciModule07DesignTokensXr: Module = {
  id: '07-design-systems-tokens-multimodal-xr',
  number: 7,
  title: 'Design Systems, Tokens, Multimodal & Spatial XR',
  subtitle:
    'Primitive → semantic → component token hierarchies, W3C DTCG compilation, WCAG 2.1 luminance vs. APCA contrast, color-vision deficiency redundancy, touch thumb zones, VUI turn-taking & barge-in, and XR gaze+pinch angular ergonomics.',
  prerequisites:
    'Self-contained. Basic trigonometry (arctan) is explained inline beside the XR visual-angle derivation.',
  status: 'ready',
  topics: [designTokenSystemsTopic, multimodalTouchVuiXrTopic],
};
