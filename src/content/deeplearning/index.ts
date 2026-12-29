import type { Subject } from '@/types/content';
import { dlModule01PerceptronsMlps } from './01-perceptrons-mlps-universal-approx';
import { dlModule02BackpropInitNorms } from './02-backprop-init-residuals-norms';
import { dlModule03OptMupGen } from './03-optimization-dynamics-mup-generalization';
import { dlModule04CnnsEquivariance } from './04-cnns-spatial-equivariance';
import { dlModule05RnnsSsmsMamba } from './05-rnns-ssms-mamba-linear-sequence';
import { dlModule06TransformersAttention } from './06-transformers-attention-positional-geometry';
import { dlModule07GnnsGeometric } from './07-gnns-geometric-deep-learning';
import { dlModule08SslContrastiveJepa } from './08-self-supervised-contrastive-jepa';
import { dlModule09FlowsVaesGans } from './09-normalizing-flows-vaes-gans';
import { dlModule10DiffusionFlow } from './10-diffusion-score-sdes-flow-matching';
import { dlModule11LlmPretrainingScaling } from './11-llm-tokenization-pretraining-scaling-laws';
import { dlModule12IclLongContextReasoning } from './12-icl-long-context-reasoning-test-time';
import { dlModule13PostTrainingAlignment } from './13-llm-post-training-alignment-hallucinations';
import { dlModule14MechInterpSaesMerging } from './14-mechanistic-interpretability-saes-merging';
import { dlModule15WorldModelsVla } from './15-world-models-video-simulators-vla';
import { dlModule16FrontierArchitectures } from './16-frontier-architectures-dllms-omni-recurrent';

export const deepLearningLlmsSubject: Subject = {
  id: 'deep-learning',
  title: 'Deep Learning & Large Language Models',
  shortTitle: 'Deep Learning & LLMs',
  description:
    'Complete 16-chapter Deep Learning & Large Language Models course: Perceptrons & Universal Approximation, Backprop/RMSNorm/μP, AdamW/Muon/Double Descent, CNNs, RNNs & Mamba/S4/TTT State Space Models, Transformers (GQA/MLA/RoPE), GNNs & Geometric Deep Learning, CLIP/DINOv2/JEPA Self-Supervision, Flows/VAEs/GANs, Diffusion/Score SDEs/Flow Matching & DiT, LLM Pre-Training Scaling Laws, Long-Context/YaRN & Test-Time Reasoning, RLHF/DPO/GRPO Alignment, Mechanistic Interpretability (Superposition & SAEs), World Models & Video Simulators/VLAs (DreamerV3, V-JEPA 2, Sora/Cosmos, Genie 2, π0), and 2025–2026 Frontier Architectures (Discrete Diffusion LLMs, Titans, NSA, Transfusion/VAR & Looped/Coconut Reasoning).',
  status: 'active',
  modules: [
    { ...dlModule01PerceptronsMlps, number: 1 },
    { ...dlModule02BackpropInitNorms, number: 2 },
    { ...dlModule03OptMupGen, number: 3 },
    { ...dlModule04CnnsEquivariance, number: 4 },
    { ...dlModule05RnnsSsmsMamba, number: 5 },
    { ...dlModule06TransformersAttention, number: 6 },
    { ...dlModule07GnnsGeometric, number: 7 },
    { ...dlModule08SslContrastiveJepa, number: 8 },
    { ...dlModule09FlowsVaesGans, number: 9 },
    { ...dlModule10DiffusionFlow, number: 10 },
    { ...dlModule11LlmPretrainingScaling, number: 11 },
    { ...dlModule12IclLongContextReasoning, number: 12 },
    { ...dlModule13PostTrainingAlignment, number: 13 },
    { ...dlModule14MechInterpSaesMerging, number: 14 },
    { ...dlModule15WorldModelsVla, number: 15 },
    { ...dlModule16FrontierArchitectures, number: 16 },
  ],
};
