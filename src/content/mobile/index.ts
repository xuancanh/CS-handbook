import type { Subject } from '@/types/content';
import { mobModule01LifecyclesLmkd } from './01-mobile-os-lifecycles-process-termination';
import { mobModule02SecurityTeeIpc } from './02-mobile-security-keychain-keystore-ipc';
import { mobModule03DeclarativeUdf } from './03-declarative-ui-swiftui-compose-udf';
import { mobModule04Rendering120Hz } from './04-120hz-frame-budgets-rendering-memory';
import { mobModule05OfflineSqliteSync } from './05-offline-first-sqlite-wal-conflict-sync';
import { mobModule06BatteryRrcPush } from './06-background-battery-cellular-rrc-push';
import { mobModule07CrossPlatformFfi } from './07-cross-platform-runtimes-jsi-impeller-kmp';
import { mobModule08StartupRollouts } from './08-startup-binary-size-crash-rollouts';

export const mobileDevelopmentSubject: Subject = {
  id: 'mobile-development',
  title: 'Mobile Development',
  shortTitle: 'Mobile Dev',
  description:
    'Complete 8-chapter Mobile Development course: Mobile OS Lifecycles & Process Termination (iOS UIScene & Android Activity state machines, LMKD oom_score_adj & PSI kills, XNU Jetsam dirty/clean footprint limits, state restoration under the 1 MB Binder cap, and sandboxed storage), Mobile Security, Keystore TEE & IPC (runtime permissions, Secure Enclave / Keychain & Android Keystore TEE/StrongBox, envelope encryption, biometric binding, Binder IPC & Intent hijacking, App Extensions, and Universal/App Links), Declarative UI: SwiftUI, Compose & UDF (AttributeGraph lazy DAG & structural identity, Gap-Buffer Slot Table & MVCC Snapshot state, UDF/MVI single source of truth, and serializable navigation back stacks), 120 Hz Frame Budgets, Rendering & Bitmap Memory (ProMotion/LTPO 8.33 ms VSync budgets, SurfaceFlinger vs. CoreAnimation, triple buffering, ARGB_8888 bitmap math, byte-budgeted caches & OOM triage), Offline-First, SQLite WAL & Conflict Sync (local-first architecture, WAL concurrency & crash recovery, FTS5, SQLCipher, idempotent outbox queues, delta sync cursors, and LWW/vector-clock/CRDT conflict resolution), Background Work, Battery, Cellular RRC & Push (RRC state machines & tail energy, Wi-Fi/LTE/5G power profiles, C-DRX, QUIC handoffs, Doze/WorkManager vs. BGTaskScheduler, APNs/FCM push budgets & battery triage), Cross-Platform Runtimes: JSI, Impeller & KMP (JNI vs. Swift/C FFI, React Native New Architecture with JSI/Fabric/TurboModules/Hermes/Bridgeless, Flutter Dart AOT & Impeller precompiled PSOs, and Kotlin Multiplatform), and Startup, Binary Size, Crash Symbolication & Rollouts (dyld4 launch closures, Android ART/R8/Baseline Profiles, .ipa/.aab binary sizing, ASLR/dSYM/ProGuard symbolication, signals/watchdogs/ANRs, and phased rollouts with kill switches).',
  status: 'active',
  modules: [
    { ...mobModule01LifecyclesLmkd, number: 1 },
    { ...mobModule02SecurityTeeIpc, number: 2 },
    { ...mobModule03DeclarativeUdf, number: 3 },
    { ...mobModule04Rendering120Hz, number: 4 },
    { ...mobModule05OfflineSqliteSync, number: 5 },
    { ...mobModule06BatteryRrcPush, number: 6 },
    { ...mobModule07CrossPlatformFfi, number: 7 },
    { ...mobModule08StartupRollouts, number: 8 },
  ],
};
