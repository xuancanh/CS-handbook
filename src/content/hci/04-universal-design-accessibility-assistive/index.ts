import type { Module } from '@/types/content';
import { accessibilityModelsAndWcagTopic } from './accessibilityModelsAndWcag';
import { assistiveTechMentalModelsTopic } from './assistiveTechMentalModels';
import { vestibularSafetyAndInclusiveDesignTopic } from './vestibularSafetyAndInclusiveDesign';

export const hciModule04UniversalA11y: Module = {
  id: '04-universal-design-accessibility-assistive',
  number: 4,
  title: 'Universal Design, Accessibility & Assistive Tech',
  subtitle:
    'Medical vs. social models of disability, POUR and WCAG 2.2 human-factors rationale, relative luminance math, screen-reader/Braille/switch/voice mental models, vestibular safety, and inclusive design.',
  prerequisites: 'Chapters 1–3 (Visual perception, Fitts target sizing, and explicit UI state transitions).',
  status: 'ready',
  topics: [
    accessibilityModelsAndWcagTopic,
    assistiveTechMentalModelsTopic,
    vestibularSafetyAndInclusiveDesignTopic,
  ],
};
