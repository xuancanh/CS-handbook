import type { Module } from '@/types/content';
import { psychophysicsAndPreattentiveTopic } from './psychophysicsAndPreattentive';
import { bertinAndClevelandMcGillTopic } from './bertinAndClevelandMcGill';
import { perceptualColorAndCvdTopic } from './perceptualColorAndCvd';
import { grammarOfGraphicsTopic } from './grammarOfGraphics';

export const vizModule01PerceptionGrammar: Module = {
  id: '01-perception-color-grammar-of-graphics',
  number: 1,
  title: 'Visual Perception, Color & Grammar of Graphics',
  subtitle:
    'Preattentive processing, Weber–Fechner and Stevens’ psychophysical laws, Bertin visual variables, Cleveland–McGill channel accuracy ranking, CIELAB/OKLCH perceptual color & CVD-safe palettes, and Wilkinson’s Grammar of Graphics.',
  prerequisites: 'None (self-contained foundational chapter; basic algebra helpful for psychophysical scaling).',
  status: 'ready',
  topics: [
    psychophysicsAndPreattentiveTopic,
    bertinAndClevelandMcGillTopic,
    perceptualColorAndCvdTopic,
    grammarOfGraphicsTopic,
  ],
};
