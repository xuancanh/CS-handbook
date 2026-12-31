import type { Module } from '@/types/content';
import { channelPolarizationAndPolarCodesTopic } from './channelPolarizationAndPolarCodes';
import { networkInformationTheoryAndSotaTopic } from './networkInformationTheoryAndSota';

export const infoModule08PolarNetworkIt: Module = {
  id: 'infotheory-08-polar-network-it',
  number: 7,
  title: 'Channel Polarization (Polar Codes) & Network Information Theory',
  subtitle:
    'Arıkan 2×2 channel polarization (W⁻, W⁺) & Bhattacharyya bounds, Successive Cancellation (SC) & CRC-Aided SC-List (CA-SCL) decoding, 5G NR rate matching, finite-blocklength Polar vs. LDPC latency, Slepian–Wolf distributed coding, Wyner–Ziv side-info rate, MAC capacity pentagon & SIC, Broadcast/Relay Cut-Set bounds, Costa’s Dirty-Paper Coding, 2024–2026 6G PACE Polar & Wyner–Ziv ML compression, plus PolarNetworkItLab.',
  prerequisites:
    'Chapters 2, 3 & 6 (infotheory-01-entropy: Mutual Information & Chain Rules; infotheory-07-types-sanov-info-geometry: Method of Types & Hypothesis Testing; infotheory-03-channel-fec: BSC/BEC Capacity & LDPC Belief Propagation).',
  status: 'ready',
  topics: [channelPolarizationAndPolarCodesTopic, networkInformationTheoryAndSotaTopic],
};
