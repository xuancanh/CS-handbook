import type { Module } from '@/types/content';
import { domCssomAndRenderTreeTopic } from './domCssomAndRenderTree';
import { layoutPaintCompositorAndSotaTopic } from './layoutPaintCompositorAndSota';

export const webdevModule01DomLayoutCompositor: Module = {
  id: 'webdev-01-pipeline',
  number: 2,
  title: 'Browser Rendering Pipeline: DOM, CSSOM, Layout, Paint & GPU Compositor',
  subtitle:
    'From raw network bytes to 60/120 Hz pixels: HTML tokenization and Document Object Model (DOM) construction, Cascading Style Sheets Object Model (CSSOM) cascade and specificity, Render Tree assembly, Layout/Reflow vs. Paint vs. GPU Compositing, Forced Synchronous Layout thrashing, and CSS Containment (contain: strict / content-visibility).',
  prerequisites:
    'Chapter 1 (webdev-05-html-css-dom): Semantic HTML5, CSS Cascade/@layer/Box Model, Flexbox/Grid, and DOM Event Delegation.',
  status: 'ready',
  topics: [domCssomAndRenderTreeTopic, layoutPaintCompositorAndSotaTopic],
};
