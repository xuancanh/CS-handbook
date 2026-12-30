import type { Subject } from '@/types/content';
import { secModule01ThreatModeling } from './01-threat-modeling-security-principles';
import { secModule02IdentityAuth } from './02-identity-authentication-webauthn';
import { secModule03AccessControl } from './03-access-control-capabilities-zanzibar';
import { secModule11FormalModelsMacIfc } from './11-formal-security-models-mac-ifc';
import { secModule04MemorySafety } from './04-memory-corruption-os-exploitation';
import { secModule05WebAppSec } from './05-web-application-security';
import { secModule09ApiDeserRaces } from './09-api-security-deserialization-races';
import { secModule06CloudK8sSec } from './06-cloud-iam-containers-kubernetes';
import { secModule12EnterpriseIdentityVulnMgmt } from './12-enterprise-identity-kerberos-vuln-mgmt';
import { secModule07SupplyChain } from './07-supply-chain-security-provenance';
import { secModule08IrAndAiSec } from './08-detection-incident-response-ai-security';
import { secModule10AiAgenticSec } from './10-ai-llm-agentic-security';

export const computerSecuritySubject: Subject = {
  id: 'computer-security',
  title: 'Computer Security',
  shortTitle: 'Comp Security',
  description:
    '12-chapter systems-to-frontier curriculum: Threat modeling, Passkeys/WebAuthn & OAuth 2.1, Capabilities & Google Zanzibar ReBAC, Formal Security Models/MAC/IFC (HRU, BLP, Biba, Clark–Wilson, Non-Interference, SELinux/AppArmor/BPF LSM), memory safety & silicon mitigations (CET/PAC/MTE), Web origins/SSRF/Smuggling, API security/deserialization/H2 races & Semgrep/CodeQL taint auditing, Cloud IAM & Firecracker/K8s, Enterprise Identity/Kerberos/AD CS/Vault/EPSS+KEV/BloodHound, SLSA/Sigstore/XZ supply-chain forensics, Detection Engineering/eBPF/PICERL/Ransomware IR, and AI/LLM/Agentic Security (Adversarial ML, safetensors, MCP & CaMeL).',
  status: 'active',
  modules: [
    { ...secModule01ThreatModeling, number: 1 },
    { ...secModule02IdentityAuth, number: 2 },
    { ...secModule03AccessControl, number: 3 },
    { ...secModule11FormalModelsMacIfc, number: 4 },
    { ...secModule04MemorySafety, number: 5 },
    { ...secModule05WebAppSec, number: 6 },
    { ...secModule09ApiDeserRaces, number: 7 },
    { ...secModule06CloudK8sSec, number: 8 },
    { ...secModule12EnterpriseIdentityVulnMgmt, number: 9 },
    { ...secModule07SupplyChain, number: 10 },
    { ...secModule08IrAndAiSec, number: 11 },
    { ...secModule10AiAgenticSec, number: 12 },
  ],
};
