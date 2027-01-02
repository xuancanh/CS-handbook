import type { Module } from '@/types/content';
import { datacenterEnergyWaterCarbonTopic } from './datacenterEnergyWaterAndEmbodiedCarbon';
import { scalingLawsGreenOpsTopic } from './scalingLawsGreenOpsAndGridPpas';
import { laborEthicsSocioeconomicTopic } from './laborEthicsAndSocioeconomicConcentration';

export const ethicsModule10SustainabilityImpact: Module = {
  id: '10-sustainability-labor-socioeconomic-impact',
  number: 10,
  title: 'Sustainability, Labor Ethics & Socio-Economic Impact',
  subtitle:
    'Datacenter PUE, WUE water usage and Scope 2/3 embodied silicon carbon, scaling laws vs. inference energy (Wh/query lifecycle math), carbon-aware batch scheduling, hardware lifespan extension and 24/7 grid PPAs, data-labeling labor ethics, open-weight vs. closed-API concentration, and Staff GreenOps telemetry.',
  prerequisites:
    'Chapters 1 & 9 (Computing Ethics, AI Governance) and basic power/energy units (Watts, kWh, MWh).',
  status: 'ready',
  topics: [
    datacenterEnergyWaterCarbonTopic,
    scalingLawsGreenOpsTopic,
    laborEthicsSocioeconomicTopic,
  ],
};
