import type { Module } from '@/types/content';
import { ltiPropertiesImpulseTopic } from './ltiPropertiesImpulse';
import { convolutionEigenfunctionsTopic } from './convolutionEigenfunctions';

export const dspModule02LtiConvolution: Module = {
  id: '02-lti-systems-convolution-stability',
  number: 2,
  title: 'LTI Systems, Convolution & Stability',
  subtitle:
    'Linearity, time-invariance, causality, BIBO stability, impulse responses h(t)/h[n], linear vs. circular convolution, difference/differential equations, and complex exponential eigenfunctions',
  prerequisites:
    'Chapter 1 (Signals, Sampling & Complex Exponentials), basic calculus & geometric series',
  status: 'ready',
  topics: [ltiPropertiesImpulseTopic, convolutionEigenfunctionsTopic],
};
