import type { Module } from '@/types/content';
import { psychophysicsAndGestaltTopic } from './psychophysicsAndGestalt';
import { workingMemoryAndMentalModelsTopic } from './workingMemoryAndMentalModels';
import { normanActionCycleAndSignifiersTopic } from './normanActionCycleAndSignifiers';

export const hciModule01PerceptionNorman: Module = {
  id: '01-perception-cognition-norman-action-cycle',
  number: 1,
  title: 'Perception, Cognition & Norman Action Cycle',
  subtitle:
    'Visual and auditory psychophysics (Weber–Fechner, Stevens), Gestalt grouping, Cowan working memory (4±1), mental models, affordances vs. signifiers, and Norman Gulfs of Execution and Evaluation.',
  prerequisites: 'No prior handbook chapters required — completely self-contained from first principles.',
  status: 'ready',
  topics: [
    psychophysicsAndGestaltTopic,
    workingMemoryAndMentalModelsTopic,
    normanActionCycleAndSignifiersTopic,
  ],
};
