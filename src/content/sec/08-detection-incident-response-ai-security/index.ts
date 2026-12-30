import type { Module } from '@/types/content';
import { runtimeDetectionAndTelemetryTopic } from './runtimeDetectionAndTelemetry';
import { incidentResponseAndCloudForensicsTopic } from './incidentResponseAndCloudForensics';
import { threatHuntingRansomwareAndBridgeTopic } from './threatHuntingRansomwareAndBridge';

export const secModule08IrAndAiSec: Module = {
  id: 'sec-08-ir-and-ai-sec',
  number: 11,
  title: 'Detection Engineering, Threat Hunting, Forensics & Incident Response',
  subtitle:
    'From MITRE ATT&CK kill chains, kernel eBPF runtime sensors (Falco / Cilium Tetragon), portable Sigma Detection-as-Code pipelines, and /proc/<pid>/exe fileless forensics to PICERL incident response, RFC 3227 Order of Volatility, hypothesis-driven threat hunting, ransomware clean-room recovery, and the bridge to AI/Agentic Security.',
  prerequisites:
    'Chapters 1–10 (sec-01-threat-modeling, sec-02-identity-authentication, sec-03-access-control, sec-11-formal-models-mac-ifc, sec-04-memory-corruption, sec-05-web-app-sec, sec-09-api-deser-races, sec-06-cloud-k8s-sec, sec-12-enterprise-identity-vuln-mgmt, sec-07-supply-chain).',
  status: 'ready',
  topics: [
    runtimeDetectionAndTelemetryTopic,
    incidentResponseAndCloudForensicsTopic,
    threatHuntingRansomwareAndBridgeTopic,
  ],
};
