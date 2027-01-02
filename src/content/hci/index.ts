import type { Subject } from '@/types/content';
import { hciModule01PerceptionNorman } from './01-perception-cognition-norman-action-cycle';
import { hciModule02FittsHickKlm } from './02-quantitative-laws-fitts-steering-hick-klm';
import { hciModule03TaskAnalysisState } from './03-needfinding-task-analysis-statecharts';
import { hciModule04UniversalA11y } from './04-universal-design-accessibility-assistive';
import { hciModule05LatencyMotion } from './05-latency-perception-direct-manipulation-motion';
import { hciModule06UsabilityExp } from './06-usability-eval-human-experiments-latin-square';
import { hciModule07DesignTokensXr } from './07-design-systems-tokens-multimodal-xr';
import { hciModule08HumanAiTrust } from './08-human-ai-interaction-trust-streaming-hitl';

export const humanComputerInteractionSubject: Subject = {
  id: 'human-computer-interaction',
  title: 'Human–Computer Interaction',
  shortTitle: 'HCI',
  description:
    'Complete 8-chapter Human–Computer Interaction course: Perception, Cognition & Norman Action Cycle (Weber-Fechner and Stevens psychophysics, Gestalt grouping, Cowan working memory 4±1, mental models, affordances vs. signifiers, and Gulfs of Execution and Evaluation), Quantitative Laws (Shannon Fitts Law, ISO 9241-9 throughput, screen-edge targeting, Accot-Zhai steering tunnels, Hick-Hyman choice entropy, and KLM/GOMS timing proofs), Needfinding, Task Analysis & UI Statecharts (Contextual Inquiry Master-Apprentice model, Hierarchical Task Analysis, card sorting and tree testing, prototyping fidelity, and explicit UI statecharts for loading, empty, error, undo, and optimistic recovery), Universal Design, Accessibility & Assistive Tech (medical vs. social models of disability, POUR and WCAG 2.2 rationale, relative luminance math, screen-reader/Braille/switch/voice mental models, vestibular safety, and inclusive design), Latency Perception, Direct Manipulation & Motion (Miller/Card 100 ms, 1 s, and 10 s thresholds, frame budgets and INP phase math, skeletons and optimistic rollback, damped harmonic springs, and momentum projection), Usability Evaluation, Human Experiments & Latin Squares (Nielsen-Landauer problem discovery, 10 heuristics and 0-4 severity triage, Cognitive Walkthroughs, Think-Aloud reactivity, within vs. between-subjects designs, Williams balanced Latin Squares, SUS/NASA-TLX scoring, and funnel triangulation), Design Systems, Tokens, Multimodal & Spatial XR (primitive/semantic/component tokens, W3C DTCG compilation, WCAG 2.1 vs. APCA contrast, color-vision deficiency redundancy, touch thumb zones, VUI turn-taking and barge-in, and XR gaze+pinch angular ergonomics), and Human-AI Interaction, Trust Calibration, Streaming & HITL (Horvitz mixed-initiative principles, Automation Bias vs. Algorithm Aversion, ECE calibration and verbatim citations, TTFT/streaming UX invariants, schema-validated Generative UI, and risk-tiered HITL approvals for autonomous agents).',
  status: 'active',
  modules: [
    { ...hciModule01PerceptionNorman, number: 1 },
    { ...hciModule02FittsHickKlm, number: 2 },
    { ...hciModule03TaskAnalysisState, number: 3 },
    { ...hciModule04UniversalA11y, number: 4 },
    { ...hciModule05LatencyMotion, number: 5 },
    { ...hciModule06UsabilityExp, number: 6 },
    { ...hciModule07DesignTokensXr, number: 7 },
    { ...hciModule08HumanAiTrust, number: 8 },
  ],
};
