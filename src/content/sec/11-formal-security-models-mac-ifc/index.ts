import type { Module } from '@/types/content';
import { formalModelsAndUndecidabilityTopic } from './formalModelsAndUndecidability';
import { informationFlowControlAndCovertChannelsTopic } from './informationFlowControlAndCovertChannels';
import { selinuxAppArmorEbpfAndArchitectureTopic } from './selinuxAppArmorEbpfAndArchitecture';

export const secModule11FormalModelsMacIfc: Module = {
  id: 'sec-11-formal-models-mac-ifc',
  number: 4,
  title: 'Formal Security Models, Mandatory Access Control (MAC) & Information Flow Control (IFC)',
  subtitle:
    'Why DAC/RBAC cannot stop confused-deputy exfiltration, Harrison–Ruzzo–Ullman (HRU) undecidability, Bell–LaPadula, Biba, Clark–Wilson, Non-Interference & pc-tracked Information Flow Control, covert channel bounds, SELinux TE/MCS vs. AppArmor, 2024–2026 BPF LSM/Landlock/Wasm sandboxes, and Security Architecture Review.',
  prerequisites:
    'Chapters 1–3 (sec-01-threat-modeling: Confused Deputy & TCB; sec-02-identity-authentication: identity principals; sec-03-access-control: Lampson Access Matrix, ACLs, Object Capabilities & policy engines).',
  status: 'ready',
  topics: [
    formalModelsAndUndecidabilityTopic,
    informationFlowControlAndCovertChannelsTopic,
    selinuxAppArmorEbpfAndArchitectureTopic,
  ],
};
