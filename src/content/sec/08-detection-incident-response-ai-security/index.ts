import type { Module } from '@/types/content';
import { runtimeDetectionAndTelemetryTopic } from './runtimeDetectionAndTelemetry';
import { incidentResponseAndCloudForensicsTopic } from './incidentResponseAndCloudForensics';
import { aiAndAgenticSecurityTopic } from './aiAndAgenticSecurity';

export const secModule08IrAndAiSec: Module = {
  id: 'sec-08-ir-and-ai-sec',
  number: 8,
  title: 'Detection, Incident Response & AI / Agentic Security',
  subtitle:
    'From MITRE ATT&CK kill chains, kernel eBPF runtime sensors (Falco / Cilium Tetragon), portable Sigma rules, and /proc/<pid>/exe fileless forensics to PICERL incident response, RFC 3227 Order of Volatility, ML threat taxonomies, Indirect Prompt Injection across MCP tools, and CaMeL Dual-LLM capability quarantine.',
  prerequisites:
    'Chapters 1–7 (sec-01-threat-modeling, sec-02-identity-authentication, sec-03-access-control, sec-04-memory-corruption, sec-05-web-app-sec, sec-06-cloud-k8s-sec, sec-07-supply-chain).',
  status: 'ready',
  topics: [
    runtimeDetectionAndTelemetryTopic,
    incidentResponseAndCloudForensicsTopic,
    aiAndAgenticSecurityTopic,
  ],
};
