import type { Subject } from '@/types/content';
import { secModule01ThreatModeling } from './01-threat-modeling-security-principles';
import { secModule02IdentityAuth } from './02-identity-authentication-webauthn';
import { secModule03AccessControl } from './03-access-control-capabilities-zanzibar';
import { secModule04MemorySafety } from './04-memory-corruption-os-exploitation';
import { secModule05WebAppSec } from './05-web-application-security';
import { secModule06CloudK8sSec } from './06-cloud-iam-containers-kubernetes';
import { secModule07SupplyChain } from './07-supply-chain-security-provenance';
import { secModule08IrAndAiSec } from './08-detection-incident-response-ai-security';

export const computerSecuritySubject: Subject = {
  id: 'computer-security',
  title: 'Computer Security',
  shortTitle: 'Comp Security',
  description:
    'Threat modeling, Passkeys/WebAuthn & OAuth 2.1, Capabilities & Google Zanzibar ReBAC, memory safety & silicon mitigations (CET/PAC/MTE), Web origins/SSRF/Smuggling, Cloud IAM & Firecracker/K8s, SLSA/Sigstore/XZ supply-chain forensics, and eBPF/PICERL + CaMeL AI agent security.',
  status: 'active',
  modules: [
    secModule01ThreatModeling,
    secModule02IdentityAuth,
    secModule03AccessControl,
    secModule04MemorySafety,
    secModule05WebAppSec,
    secModule06CloudK8sSec,
    secModule07SupplyChain,
    secModule08IrAndAiSec,
  ],
};
