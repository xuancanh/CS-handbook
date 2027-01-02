import type { Module } from '@/types/content';
import { ffiBridgesAndRnNewArchTopic } from './ffiBridgesAndRnNewArch';
import { flutterImpellerAndKmpTopic } from './flutterImpellerAndKmp';

export const mobModule07CrossPlatformFfi: Module = {
  id: '07-cross-platform-runtimes-jsi-impeller-kmp',
  number: 7,
  title: 'Cross-Platform Runtimes: JSI, Impeller & KMP',
  subtitle:
    'Managed-to-native FFI overhead, Android JNI vs. Swift/C ABI interop, React Native New Architecture (JSI, Fabric, TurboModules, Hermes, Bridgeless), Flutter (Dart AOT, three trees, Impeller precompiled PSOs), and Kotlin Multiplatform (KMP).',
  prerequisites:
    'Basic understanding of memory allocation, threads, and 60/120 Hz UI rendering pipelines.',
  status: 'ready',
  topics: [ffiBridgesAndRnNewArchTopic, flutterImpellerAndKmpTopic],
};
