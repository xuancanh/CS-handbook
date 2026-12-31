import type { Module } from '@/types/content';
import { doraSpaceDevexGoodhartTopic } from './doraSpaceDevexGoodhart';
import { aiAssistedSdlcGovernanceTopic } from './aiAssistedSdlcGovernance';
import { devExAiSdlcLabTopic } from './devExAiSdlcLabTopic';

export const sweModule09DevExAiSdlc: Module = {
  id: '09-dora-space-devex-ai-sdlc',
  number: 9,
  title: '2024–2026 Engineering Productivity Telemetry & AI-Assisted SDLC',
  subtitle:
    'DORA Four Keys (speed + stability), SPACE & DevEx (Feedback Loops, Cognitive Load, Flow State) neutralizing Goodhart’s Law metric gaming, Platform-Engineering ROI sizing, and Staff governance of the 2024–2026 AI-Assisted SDLC (code churn/duplication, PR verification bottlenecks, AGENTS.md repo context, and automated test/type/security gates).',
  prerequisites:
    'Chapters 5–8 (Code Review Ergonomics, Technical Debt & Fitness Functions, Error Budgets, and Team Topologies / Golden Paths).',
  status: 'ready',
  topics: [
    doraSpaceDevexGoodhartTopic,
    aiAssistedSdlcGovernanceTopic,
    devExAiSdlcLabTopic,
  ],
};
