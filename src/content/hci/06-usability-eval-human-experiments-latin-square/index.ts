import type { Module } from '@/types/content';
import { heuristicInspectionWalkthroughTopic } from './heuristicInspectionWalkthrough';
import { controlledExperimentsSusTlxTopic } from './controlledExperimentsSusTlx';

export const hciModule06UsabilityExp: Module = {
  id: '06-usability-eval-human-experiments-latin-square',
  number: 6,
  title: 'Usability Evaluation, Human Experiments & Latin Squares',
  subtitle:
    'Nielsen–Landauer problem-discovery math, 10 heuristics & 0–4 severity triage, Cognitive Walkthroughs, Think-Aloud reactivity bias, within vs. between-subjects designs, Williams balanced Latin Squares, SUS/NASA-TLX scoring, and online funnel triangulation.',
  prerequisites:
    'Self-contained. High-school probability and averages are sufficient for all formulas.',
  status: 'ready',
  topics: [heuristicInspectionWalkthroughTopic, controlledExperimentsSusTlxTopic],
};
