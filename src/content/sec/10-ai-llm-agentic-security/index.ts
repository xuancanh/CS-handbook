import type { Module } from '@/types/content';
import { mlThreatModelAndSupplyChainTopic } from './mlThreatModelAndSupplyChain';
import { promptInjectionRagAndMcpChainsTopic } from './promptInjectionRagAndMcpChains';
import { camelSandboxingAndProductionRedTeamTopic } from './camelSandboxingAndProductionRedTeam';

export const secModule10AiAgenticSec: Module = {
  id: 'sec-10-ai-agentic-sec',
  number: 12,
  title: 'AI, LLM & Agentic Security: Adversarial ML, Supply Chain & Capability Quarantine',
  subtitle:
    'ML & Agent trust boundaries, formal Adversarial ML threat models (FGSM/PGD evasion, Model Extraction, Membership Inference, Poisoning), weight-load RCE (torch.load/pickle vs. safetensors), control/data plane collapse, RAG/memory poisoning & MCP Confused-Deputy chains, CaMeL Dual-LLM capability tracking, Instruction Hierarchy, Constitutional Classifiers, Firecracker tool sandboxes, and Garak red-teaming.',
  prerequisites:
    'Chapters 1, 3, 4, 7, 10 & 11 (sec-01-threat-modeling: Confused Deputy; sec-03-access-control: Object Capabilities; sec-11-formal-models-mac-ifc: Non-Interference & IFC; sec-09-api-deser-races: pickle deserialization & taint lattices; sec-07-supply-chain: artifact provenance; sec-08-ir-and-ai-sec: eBPF telemetry).',
  status: 'ready',
  topics: [
    mlThreatModelAndSupplyChainTopic,
    promptInjectionRagAndMcpChainsTopic,
    camelSandboxingAndProductionRedTeamTopic,
  ],
};
