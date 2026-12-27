import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type TmMode = 'non-opaque' | 'tl2' | 'htm-tsx' | 'hytm';
type ScenarioId = 'conflict' | 'capacity-lemming';

interface ModeMeta {
  id: TmMode;
  short: string;
  title: string;
  readCost: string;
  opacityStatus: string;
}

const MODES: Record<TmMode, ModeMeta> = {
  'non-opaque': {
    id: 'non-opaque',
    short: 'Broken STM (No Opacity)',
    title: 'Optimistic Read Without Version Check',
    readCost: 'Plain load (unsafe)',
    opacityStatus: 'VIOLATED (Zombie Read!)',
  },
  tl2: {
    id: 'tl2',
    short: 'TL2 (STM Version-Clock)',
    title: 'Dice–Shalev–Shavit TL2 (GVC + vlock)',
    readCost: 'vlock <= rv check + log',
    opacityStatus: 'Guaranteed (Opaque)',
  },
  'htm-tsx': {
    id: 'htm-tsx',
    short: 'HTM (Intel TSX RTM)',
    title: 'L1d R/W Tracking + Fallback Lock',
    readCost: '0 sw overhead (L1d hw)',
    opacityStatus: 'Guaranteed (HW abort)',
  },
  hytm: {
    id: 'hytm',
    short: 'Hybrid TM (HyTM)',
    title: 'HTM Fast Path + STM Slow Path',
    readCost: 'L1d + seq-clock check',
    opacityStatus: 'Guaranteed (Unified)',
  },
};

const STEPS = [
  '0. Predict',
  '1. Start Tx',
  '2. T1 Mutates',
  '3. T2 Reads / Contends',
  '4. Commit / Abort',
] as const;

interface MemBox {
  label: string;
  value: string;
  meta: string;
  tone: 'normal' | 'ok' | 'warn' | 'danger' | 'accent';
}

interface Snapshot {
  gvcOrSeq: string;
  fallbackLock: string;
  t1State: string;
  t1Sets: string;
  t2State: string;
  t2Sets: string;
  boxes: MemBox[];
  bannerTone: '' | 'lab-banner--ok' | 'lab-banner--warn' | 'lab-banner--danger';
  explanation: string;
  badge: string;
  abortReason: string;
}

function getSnapshot(mode: TmMode, scenario: ScenarioId, step: number): Snapshot {
  if (step === 0) {
    return {
      gvcOrSeq: mode === 'tl2' ? 'GVC = 10' : mode === 'hytm' ? 'seq = 10 (even)' : 'N/A (HW)',
      fallbackLock: mode === 'htm-tsx' ? 'unlocked (0)' : 'N/A',
      t1State: 'Idle: transfer(A→B, $30) or bulk scan',
      t1Sets: 'R={}, W={}',
      t2State: 'Idle: audit_invariant(A == B or A+B)',
      t2Sets: 'R={}, W={}',
      boxes: [
        { label: 'Account X (0x100)', value: '$100', meta: mode === 'tl2' ? 'vlock=10' : 'L1d: Clean', tone: 'normal' },
        { label: 'Account Y (0x140)', value: '$100', meta: mode === 'tl2' ? 'vlock=10' : 'L1d: Clean', tone: 'normal' },
        { label: 'Invariant X == Y', value: 'TRUE (diff=0)', meta: '100 == 100', tone: 'ok' },
        {
          label: mode === 'htm-tsx' ? 'L1d Set 0 (8-way)' : 'Global Clock / Fallback',
          value: mode === 'htm-tsx' ? '2 / 8 ways used' : mode === 'tl2' ? 'GVC = 10' : 'seq = 10',
          meta: scenario === 'capacity-lemming' ? '9-way burst armed' : 'Normal conflict test',
          tone: 'accent',
        },
      ],
      bannerTone: '',
      explanation: `Predict (Step 0): Initial invariant is X == Y ($100 each). Under ${MODES[mode].short} with "${scenario === 'conflict' ? 'Write–Read Conflict' : 'Capacity / Fallback Lemming'}", predict whether T2 can ever observe X != Y before aborting, or trigger a cascading fallback abort. Click Next to observe.`,
      badge: 'Predict → Observe',
      abortReason: 'None yet',
    };
  }

  // Non-opaque STM always demonstrates Zombie Read on conflict
  if (mode === 'non-opaque') {
    if (step === 1) {
      return {
        gvcOrSeq: 'No GVC check',
        fallbackLock: 'N/A',
        t1State: 'tx_begin() — writes in-place (eager)',
        t1Sets: 'W={X}',
        t2State: 'tx_begin() — no read-version validation',
        t2Sets: 'R={}',
        boxes: [
          { label: 'Account X (0x100)', value: '$100', meta: 'unlocked', tone: 'normal' },
          { label: 'Account Y (0x140)', value: '$100', meta: 'unlocked', tone: 'normal' },
          { label: 'Invariant X == Y', value: 'TRUE', meta: 'before writes', tone: 'ok' },
          { label: 'Commit Validation', value: 'Deferred only', meta: 'No read-time check!', tone: 'warn' },
        ],
        bannerTone: 'lab-banner--warn',
        explanation:
          'Both T1 and T2 start. This naive STM logs reads and validates them ONLY at commit time, skipping version checks during tx_read().',
        badge: 'Both active',
        abortReason: 'None yet',
      };
    }
    if (step === 2) {
      return {
        gvcOrSeq: 'No GVC check',
        fallbackLock: 'N/A',
        t1State: 'Writes X = $130 (eager) & commits X, paused before Y',
        t1Sets: 'W={X→130}',
        t2State: 'tx_read(X) → observes $130!',
        t2Sets: 'R={X@130}',
        boxes: [
          { label: 'Account X (0x100)', value: '$130', meta: 'new write visible!', tone: 'warn' },
          { label: 'Account Y (0x140)', value: '$100', meta: 'not yet updated', tone: 'normal' },
          { label: 'T2 Observed (X,Y)', value: 'X=$130, Y=?', meta: 'Mid-update!', tone: 'warn' },
          { label: 'Opacity Guard', value: 'ABSENT', meta: 'No abort on read', tone: 'danger' },
        ],
        bannerTone: 'lab-banner--warn',
        explanation:
          'T1 updates X=$130 (or commits a concurrent update to X and Y across two steps) while T2 reads X=$130.',
        badge: 'T2 reads new X',
        abortReason: 'Deferred',
      };
    }
    if (step === 3) {
      return {
        gvcOrSeq: 'No GVC check',
        fallbackLock: 'N/A',
        t1State: 'Previously wrote X=$130; now writes Y=$130',
        t1Sets: 'Committed!',
        t2State: 'Read stale Y=$100 earlier → computes 100 / (X - Y)??',
        t2Sets: 'R={X@130, Y@100}',
        boxes: [
          { label: 'Account X (0x100)', value: '$130', meta: 'T2 saw $130', tone: 'accent' },
          { label: 'Account Y (0x140)', value: '$130', meta: 'T2 saw $100!', tone: 'danger' },
          { label: 'T2 Snapshot (X,Y)', value: '(130, 100)', meta: 'NEVER EXISTED!', tone: 'danger' },
          { label: 'Zombie Fault', value: 'SIGFPE / Loop!', meta: 'Before commit check', tone: 'danger' },
        ],
        bannerTone: 'lab-banner--danger',
        explanation:
          'ZOMBIE READ! T2 holds an inconsistent snapshot (X=130 from after T1, Y=100 from before T1). Even though T2 would abort at commit, its in-flight code executes `while (X != Y)` (infinite loop) or divides by zero BEFORE reaching commit!',
        badge: 'OPACITY VIOLATED',
        abortReason: 'Zombie UB crash',
      };
    }
    return {
      gvcOrSeq: 'No GVC check',
      fallbackLock: 'N/A',
      t1State: 'Committed cleanly (X=130, Y=130)',
      t1Sets: 'Done',
      t2State: 'CRASHED / Hung in Zombie Execution',
      t2Sets: 'Never reached commit!',
      boxes: [
        { label: 'Account X (0x100)', value: '$130', meta: 'committed', tone: 'ok' },
        { label: 'Account Y (0x140)', value: '$130', meta: 'committed', tone: 'ok' },
        { label: 'Opacity Property', value: 'BROKEN', meta: 'Aborted tx saw UB', tone: 'danger' },
        { label: 'Fix Required', value: 'Validate on Read', meta: 'TL2 / TinySTM', tone: 'accent' },
      ],
      bannerTone: 'lab-banner--danger',
      explanation:
        'Guerraoui & Kapalka (2008) proved Serializability alone is unsafe for in-memory transactions: every read inside a live transaction—even one doomed to abort—must observe a globally consistent snapshot (Opacity).',
      badge: 'Zombie Failure',
      abortReason: 'Missing read validation',
    };
  }

  // TL2 STM
  if (mode === 'tl2') {
    if (step === 1) {
      return {
        gvcOrSeq: 'GVC = 10',
        fallbackLock: 'N/A (lock-based vlock)',
        t1State: 'tx_start(): rv1 = 10; reads X($100), Y($100)',
        t1Sets: 'R={X@10, Y@10}',
        t2State: 'tx_start(): rv2 = 10; reads Y($100, v=10 <= 10 OK)',
        t2Sets: 'R={Y@10}',
        boxes: [
          { label: 'Account X (0x100)', value: '$100', meta: 'vlock=[0 | v=10]', tone: 'ok' },
          { label: 'Account Y (0x140)', value: '$100', meta: 'vlock=[0 | v=10]', tone: 'ok' },
          { label: 'T1 Redo Buffer', value: 'empty', meta: 'rv1 = 10', tone: 'normal' },
          { label: 'T2 Read-Set', value: '{Y @ v=10}', meta: 'v=10 <= rv2 (10)', tone: 'ok' },
        ],
        bannerTone: '',
        explanation:
          'Step 1: Both T1 and T2 snapshot read-version rv = GVC (10). T2 reads Y=$100 and verifies !locked && vlock(Y) == 10 <= rv2.',
        badge: 'rv1=10, rv2=10',
        abortReason: 'None',
      };
    }
    if (step === 2) {
      return {
        gvcOrSeq: 'GVC = 10 → 11 (T1 FAA)',
        fallbackLock: 'Locking W={X, Y}',
        t1State:
          scenario === 'capacity-lemming'
            ? 'Bulk writes 16 keys in redo log (no L1d limit!)'
            : 'Buffers X=$130, Y=$130; locks vlock(X,Y); wv = FAA(&GVC)+1 = 11',
        t1Sets: 'W={X→130, Y→130}',
        t2State: 'Paused right before reading X',
        t2Sets: 'R={Y@10}',
        boxes: [
          { label: 'Account X (0x100)', value: '$100→$130', meta: 'vlock=[LOCKED | 10]', tone: 'warn' },
          { label: 'Account Y (0x140)', value: '$100→$130', meta: 'vlock=[LOCKED | 10]', tone: 'warn' },
          { label: 'T1 Write Version', value: 'wv = 11', meta: 'FAA(&GVC, 1) + 1', tone: 'accent' },
          { label: 'T2 Status', value: 'About to read X', meta: 'rv2 = 10', tone: 'normal' },
        ],
        bannerTone: 'lab-banner--warn',
        explanation:
          scenario === 'capacity-lemming'
            ? 'Unlike HTM, TL2 stores write-sets in software heap/thread-local buffers—even a 16-key or 1000-key transaction never suffers L1d hardware capacity aborts! T1 locks write-set and bumps GVC to wv=11.'
            : 'T1 locks write-set vlocks, validates its read-set (all still <= 10), increments GVC to wv=11, writes X=$130 & Y=$130, and prepares to unlock.',
        badge: 'T1 commits wv=11',
        abortReason: 'None',
      };
    }
    if (step === 3) {
      return {
        gvcOrSeq: 'GVC = 11',
        fallbackLock: 'Unlocked with wv=11',
        t1State: 'Committed! Unlocked X & Y with version = 11',
        t1Sets: 'Done (wv=11)',
        t2State: 'tx_read(X): sees vlock(X) = 11 > rv2 (10) → ABORT IMMEDIATELY!',
        t2Sets: 'Aborted on read!',
        boxes: [
          { label: 'Account X (0x100)', value: '$130', meta: 'vlock=[0 | v=11]', tone: 'ok' },
          { label: 'Account Y (0x140)', value: '$130', meta: 'vlock=[0 | v=11]', tone: 'ok' },
          { label: 'TL2 Opacity Check', value: '11 > rv2 (10)', meta: 'Rejects stale mix!', tone: 'ok' },
          { label: 'T2 Action', value: 'Self-Abort', meta: 'Never saw (130, 100)!', tone: 'warn' },
        ],
        bannerTone: 'lab-banner--ok',
        explanation:
          'OPACITY PRESERVED: When T2 calls tx_read(X), it sees vlock(X) == 11 > rv2 (10). Because X was modified after T2 began, TL2 aborts T2 BEFORE returning $130—making zombie state (130, 100) impossible!',
        badge: 'Self-Abort (Opaque)',
        abortReason: 'vlock(X) > rv2',
      };
    }
    return {
      gvcOrSeq: 'GVC = 11',
      fallbackLock: 'N/A',
      t1State: 'Committed ($130, $130)',
      t1Sets: 'Done',
      t2State: 'Retries with fresh rv2 = 11 → reads consistent ($130, $130)!',
      t2Sets: 'R={Y@11, X@11}',
      boxes: [
        { label: 'Account X (0x100)', value: '$130', meta: 'vlock=[0 | v=11]', tone: 'ok' },
        { label: 'Account Y (0x140)', value: '$130', meta: 'vlock=[0 | v=11]', tone: 'ok' },
        { label: 'Retry Result', value: 'X=$130, Y=$130', meta: 'Invariant holds!', tone: 'ok' },
        { label: 'STM Trade-off', value: '0 HW limits', meta: 'High read-set log cost', tone: 'accent' },
      ],
      bannerTone: 'lab-banner--ok',
      explanation:
        'T2 retries with rv2 = 11, reads both X=$130 and Y=$130 (versions <= 11), validates, and commits cleanly. TL2 guarantees Opacity at the cost of per-read vlock checks and redo logging.',
      badge: 'Retry Committed',
      abortReason: 'Resolved on retry',
    };
  }

  // HTM (Intel TSX RTM)
  if (mode === 'htm-tsx') {
    if (scenario === 'capacity-lemming') {
      if (step === 1) {
        return {
          gvcOrSeq: 'L1d Speculative HW',
          fallbackLock: 'fallback_lock = 0',
          t1State: 'XBEGIN → reads fallback_lock==0 (tracks line in L1d R-set!)',
          t1Sets: 'L1d Set 0: 4 lines tracked',
          t2State: 'XBEGIN → reads fallback_lock==0 (ALSO tracks line in L1d R-set!)',
          t2Sets: 'L1d Set 0: 2 lines tracked',
          boxes: [
            { label: 'fallback_lock Line', value: '0 (Shared)', meta: 'In T1 & T2 R-sets!', tone: 'warn' },
            { label: 'L1d Set 0 (8-way)', value: '4 / 8 ways', meta: 'Speculative R/W', tone: 'normal' },
            { label: 'T1 Array Stride', value: '4096 B stride', meta: 'All map to Set 0!', tone: 'warn' },
            { label: 'T2 Concurrent Tx', value: 'Running in HTM', meta: 'Subscribes to lock', tone: 'accent' },
          ],
          bannerTone: 'lab-banner--warn',
          explanation:
            'Both T1 and T2 enter TSX via _xbegin(), check `if (fallback_lock != 0) _xabort(0xff)` (putting fallback_lock in their L1d Read-Set!), and T1 touches strided addresses mapping to L1d Set 0.',
          badge: 'TSX Active (R/W)',
          abortReason: 'Pending capacity spike',
        };
      }
      if (step === 2) {
        return {
          gvcOrSeq: 'XABORT (Capacity)',
          fallbackLock: 'fallback_lock = 0',
          t1State: 'Touches 9th line in L1d Set 0 (8-way) → HW CAPACITY ABORT!',
          t1Sets: 'L1d evicted tracked line',
          t2State: 'Still running cleanly inside TSX on disjoint keys',
          t2Sets: 'L1d R-set intact',
          boxes: [
            { label: 'fallback_lock Line', value: '0 (Shared)', meta: 'Still in T2 R-set', tone: 'warn' },
            { label: 'L1d Set 0 (8-way)', value: '9th line EVICTS!', meta: '_XABORT_CAPACITY', tone: 'danger' },
            { label: 'T1 Fallthrough', value: 'Enters fallback()', meta: 'Will lock global!', tone: 'danger' },
            { label: 'T2 Status', value: '95% done in HTM', meta: 'About to get hit...', tone: 'warn' },
          ],
          bannerTone: 'lab-banner--danger',
          explanation:
            'SET-ASSOCIATIVITY CAPACITY ABORT: Even though 32 KiB L1d is 98% empty, touching 9 cache lines spaced 4 KiB apart overflows Set 0’s 8 ways! Hardware clears T1’s speculative state and jumps to T1’s fallback handler.',
          badge: '_XABORT_CAPACITY',
          abortReason: '8-way L1d set overflow',
        };
      }
      if (step === 3) {
        return {
          gvcOrSeq: 'LEMMING CASCADE!',
          fallbackLock: 'LOCKED (1) by T1',
          t1State: 'Executes lock(&fallback_lock) → RFO invalidates cache line!',
          t1Sets: 'Holding global mutex',
          t2State: 'Snoop invalidation hits T2 R-set[fallback_lock] → T2 ABORTS!',
          t2Sets: 'All cores abort!',
          boxes: [
            { label: 'fallback_lock Line', value: '1 (Modified)', meta: 'RFO kills ALL readers!', tone: 'danger' },
            { label: 'Active HTM Cores', value: '0 (ALL ABORTED)', meta: '_XABORT_CONFLICT', tone: 'danger' },
            { label: 'Waiter Queue', value: 'T2..T64 pile up', meta: 'Waiting on T1 lock', tone: 'danger' },
            { label: 'Throughput', value: 'Serial (1×)', meta: 'Lemming Effect!', tone: 'danger' },
          ],
          bannerTone: 'lab-banner--danger',
          explanation:
            'THE LEMMING EFFECT: T1 acquiring fallback_lock sends a MESI RFO invalidation for that line. Because T2..T64 had read fallback_lock inside their active TSX transactions, ALL 64 cores immediately abort with _XABORT_CONFLICT and pile onto the global fallback lock!',
          badge: 'Lemming Cascade',
          abortReason: 'RFO on fallback_lock',
        };
      }
      return {
        gvcOrSeq: 'Mitigation Strategy',
        fallbackLock: 'Spin BEFORE XBEGIN',
        t1State: 'Pre-check while (fallback_lock) pause() BEFORE XBEGIN + retry budget',
        t1Sets: 'Avoids global lock',
        t2State: 'Commits in parallel once fallback_lock == 0',
        t2Sets: 'No lemming storm',
        boxes: [
          { label: 'Pre-XBEGIN Check', value: 'while(locked) pause()', meta: 'Wait before XBEGIN', tone: 'ok' },
          { label: 'Retry Budget', value: '3–5 TSX retries', meta: 'With exp. backoff', tone: 'ok' },
          { label: 'Pad Strided Data', value: 'Break 4K alias', meta: 'Fix L1d set conflict', tone: 'ok' },
          { label: 'Silicon Note', value: 'TAA CVE-2019-11135', meta: 'tsx=off on many CPUs', tone: 'warn' },
        ],
        bannerTone: 'lab-banner--ok',
        explanation:
          'Mitigation: (1) Retry transient aborts 3–5× with backoff before taking fallback_lock; (2) Spin while fallback_lock != 0 BEFORE calling XBEGIN so a fallback holder does not stay blocked behind aborting transactions; (3) Avoid 4 KiB-strided L1d set aliasing.',
        badge: 'Mitigated',
        abortReason: 'Bounded by backoff',
      };
    }

    // HTM Conflict scenario
    if (step === 1) {
      return {
        gvcOrSeq: 'L1d Speculative HW',
        fallbackLock: '0 (unlocked)',
        t1State: 'XBEGIN: Reads fallback_lock==0; reads X=$100, Y=$100',
        t1Sets: 'L1d R={X, Y, lock}',
        t2State: 'XBEGIN: Reads fallback_lock==0; reads X=$100',
        t2Sets: 'L1d R={X, lock}',
        boxes: [
          { label: 'Account X (0x100)', value: '$100 (Shared)', meta: 'L1d R-bit=1 (T1,T2)', tone: 'accent' },
          { label: 'Account Y (0x140)', value: '$100 (Shared)', meta: 'L1d R-bit=1 (T1)', tone: 'accent' },
          { label: 'SW Logging Cost', value: '0 instructions', meta: 'HW tracks 64 B lines', tone: 'ok' },
          { label: 'Store Buffer', value: 'Clean', meta: 'No writes yet', tone: 'normal' },
        ],
        bannerTone: '',
        explanation:
          'Step 1: Both T1 and T2 start hardware transactions via XBEGIN. L1d cache tags track Read-Set lines automatically with zero software read-logging overhead.',
        badge: 'L1d R-bits set',
        abortReason: 'None',
      };
    }
    if (step === 2) {
      return {
        gvcOrSeq: 'L1d Speculative Buffering',
        fallbackLock: '0 (unlocked)',
        t1State: 'Writes X=$130, Y=$130 (buffered in T1 L1d W-set, invisible!)',
        t1Sets: 'L1d W={X, Y}',
        t2State: 'RFO/Snoop from T1 write to X hits T2 L1d R-bit[X]!',
        t2Sets: 'Conflict detected!',
        boxes: [
          { label: 'T1 L1d Line X', value: '$130 (Speculative)', meta: 'W-bit=1 (Private)', tone: 'warn' },
          { label: 'T2 L1d Line X', value: 'INVALIDATED!', meta: 'R-bit=1 + RFO Snoop', tone: 'danger' },
          { label: 'Main Memory / T2', value: 'Never saw $130', meta: 'HW rolls back T2!', tone: 'ok' },
          { label: 'Abort Flag', value: '_XABORT_CONFLICT', meta: 'EAX bit 2 set on T2', tone: 'danger' },
        ],
        bannerTone: 'lab-banner--warn',
        explanation:
          'T1 buffers X=$130 in its private L1d (Write-Set). The hardware coherence RFO for X immediately triggers a snoop conflict against T2’s L1d Read-Set, aborting T2 in hardware before T2 can observe partial state!',
        badge: 'T2 HW Conflict Abort',
        abortReason: '_XABORT_CONFLICT',
      };
    }
    if (step === 3) {
      return {
        gvcOrSeq: 'XEND Atomic Commit',
        fallbackLock: '0 (unlocked)',
        t1State: 'XEND: Atomically exposes L1d W={X=$130, Y=$130} to coherence!',
        t1Sets: 'Committed!',
        t2State: 'Aborted to XBEGIN fallback PC (EAX = _XABORT_CONFLICT | _XABORT_RETRY)',
        t2Sets: 'Speculative state discarded',
        boxes: [
          { label: 'Account X (0x100)', value: '$130', meta: 'Committed via XEND', tone: 'ok' },
          { label: 'Account Y (0x140)', value: '$130', meta: 'Committed via XEND', tone: 'ok' },
          { label: 'T2 Rollback', value: 'Register snapshot', meta: 'Zero zombie reads!', tone: 'ok' },
          { label: 'Retry Bit', value: '_XABORT_RETRY=1', meta: 'Safe to retry XBEGIN', tone: 'accent' },
        ],
        bannerTone: 'lab-banner--ok',
        explanation:
          'T1 executes XEND, making both X=$130 and Y=$130 globally visible atomically in L1d. Hardware automatically rolled back T2’s registers and signaled _XABORT_RETRY.',
        badge: 'T1 XEND Committed',
        abortReason: '_XABORT_CONFLICT (T2)',
      };
    }
    return {
      gvcOrSeq: 'HTM Complete',
      fallbackLock: '0 (never taken)',
      t1State: 'Committed ($130, $130)',
      t1Sets: 'Done',
      t2State: 'Retries XBEGIN → reads ($130, $130) → XEND commits!',
      t2Sets: 'Done',
      boxes: [
        { label: 'Account X (0x100)', value: '$130', meta: 'L1d Clean', tone: 'ok' },
        { label: 'Account Y (0x140)', value: '$130', meta: 'L1d Clean', tone: 'ok' },
        { label: 'Throughput', value: 'Near L1-speed', meta: 'Zero SW locks', tone: 'ok' },
        { label: 'Caveat', value: '64 B False Conflict', meta: 'Unrelated keys on line!', tone: 'warn' },
      ],
      bannerTone: 'lab-banner--ok',
      explanation:
        'T2 retries XBEGIN and commits cleanly. Note a subtle hardware trap: TSX tracks conflicts at 64-byte cache-line granularity—two threads writing different fields in the same 64 B line still suffer _XABORT_CONFLICT!',
      badge: 'HTM Converged',
      abortReason: 'Resolved on retry',
    };
  }

  // Hybrid TM (HyTM)
  if (step === 1) {
    return {
      gvcOrSeq: 'seq = 10 (even)',
      fallbackLock: '0 (HTM active)',
      t1State: 'HTM Fast Path (XBEGIN): subscribes to seq == 10 (even)',
      t1Sets: 'L1d R={seq, X, Y}',
      t2State:
        scenario === 'capacity-lemming'
          ? 'Exceeds L1d capacity → falls back to STM Slow Path (NOT global lock!)'
          : 'STM Slow Path (or HTM): reads seq=10, X=$100',
      t2Sets: 'STM R={X@10}',
      boxes: [
        { label: 'STM seq_clock', value: '10 (EVEN)', meta: 'In HTM T1 R-set!', tone: 'accent' },
        { label: 'Account X (0x100)', value: '$100', meta: 'L1d / STM tracked', tone: 'normal' },
        { label: 'Account Y (0x140)', value: '$100', meta: 'L1d / STM tracked', tone: 'normal' },
        { label: 'HyTM Bridge', value: 'No global lock!', meta: 'HTM+STM coexist', tone: 'ok' },
      ],
      bannerTone: '',
      explanation:
        'In Hybrid TM (e.g., NOrec-HyTM / InvysWB), HTM fast-path transactions read `seq_clock` (must be even) inside their hardware read-set—allowing large STM transactions to run without immediately killing disjoint HTM transactions.',
      badge: 'HTM + STM Coexist',
      abortReason: 'None',
    };
  }
  if (step === 2) {
    return {
      gvcOrSeq: 'seq = 11 (ODD: STM writing)',
      fallbackLock: 'STM active on {X, Y}',
      t1State: 'T1 HTM read-set contains seq=10 → T2 flipping seq→11 aborts T1 HTM!',
      t1Sets: 'HTM aborted safely',
      t2State: 'T2 STM acquires seq (10→11), writes X=$130, Y=$130 in software',
      t2Sets: 'STM W={X, Y}',
      boxes: [
        { label: 'STM seq_clock', value: '11 (ODD)', meta: 'Invalidates HTM seq!', tone: 'warn' },
        { label: 'Account X (0x100)', value: '$100→$130', meta: 'STM writing', tone: 'warn' },
        { label: 'Account Y (0x140)', value: '$100→$130', meta: 'STM writing', tone: 'warn' },
        { label: 'Opacity Safety', value: 'Preserved', meta: 'HTM never reads odd', tone: 'ok' },
      ],
      bannerTone: 'lab-banner--warn',
      explanation:
        'When the STM slow path commits, it flips `seq_clock` odd (10→11), forcing any concurrent HTM transaction that read `seq` to abort before observing partial STM writes. Meanwhile, read-only STM transactions never flip `seq` and run concurrently with HTM!',
      badge: 'STM Commit Window',
      abortReason: 'seq_clock conflict',
    };
  }
  if (step === 3) {
    return {
      gvcOrSeq: 'seq = 12 (EVEN)',
      fallbackLock: 'STM commit done',
      t1State: 'T1 retries HTM fast path (sees seq=12 even) → reads $130, $130',
      t1Sets: 'L1d R={seq@12, X, Y}',
      t2State: 'T2 STM finishes writing ($130, $130) & sets seq = 12 (even)',
      t2Sets: 'Committed!',
      boxes: [
        { label: 'STM seq_clock', value: '12 (EVEN)', meta: 'Publish release', tone: 'ok' },
        { label: 'Account X (0x100)', value: '$130', meta: 'Consistent', tone: 'ok' },
        { label: 'Account Y (0x140)', value: '$130', meta: 'Consistent', tone: 'ok' },
        { label: 'Concurrent Readers', value: 'HTM + STM OK', meta: 'Read-only STM 0 lock', tone: 'ok' },
      ],
      bannerTone: 'lab-banner--ok',
      explanation:
        'T2 finishes writing ($130, $130) and advances `seq_clock` to 12 (even). T1 immediately re-enters the zero-overhead HTM fast path.',
      badge: 'seq = 12 Published',
      abortReason: 'None',
    };
  }
  return {
    gvcOrSeq: 'seq = 12 (EVEN)',
    fallbackLock: 'HyTM steady state',
    t1State: 'Committed via HTM XEND ($130, $130)',
    t1Sets: 'Done',
    t2State: 'Committed large tx via STM ($130, $130)',
    t2Sets: 'Done',
    boxes: [
      { label: 'Account X (0x100)', value: '$130', meta: 'Consistent', tone: 'ok' },
      { label: 'Account Y (0x140)', value: '$130', meta: 'Consistent', tone: 'ok' },
      { label: 'Small Tx Path', value: 'HTM (L1d speed)', meta: 'Fast path', tone: 'ok' },
      { label: 'Large Tx Path', value: 'STM (No cap limit)', meta: 'No global lock!', tone: 'ok' },
    ],
    bannerTone: 'lab-banner--ok',
    explanation:
      'Hybrid TM combines HTM’s zero-logging speed for small transactions with STM’s unbounded capacity and progress—while maintaining Opacity across both paths.',
    badge: 'HyTM Complete',
    abortReason: 'Zero global stall',
  };
}

function boxStyles(tone: MemBox['tone']) {
  switch (tone) {
    case 'ok':
      return { fill: 'var(--ok-soft)', border: 'var(--ok)', text: 'var(--ok)' };
    case 'warn':
      return { fill: 'var(--warn-soft)', border: 'var(--warn)', text: 'var(--warn)' };
    case 'danger':
      return { fill: 'var(--danger-soft)', border: 'var(--danger)', text: 'var(--danger)' };
    case 'accent':
      return { fill: 'var(--accent-soft)', border: 'var(--accent)', text: 'var(--accent)' };
    default:
      return { fill: 'var(--bg-elevated)', border: 'var(--border-strong)', text: 'var(--text)' };
  }
}

export function TransactionalMemoryLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<TmMode>('tl2');
  const [scenario, setScenario] = useState<ScenarioId>('conflict');
  const [step, setStep] = useState<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const meta = MODES[mode];
  const snap = getSnapshot(mode, scenario, step);

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.tm-lab-card',
        { scale: 0.97, opacity: 0.72 },
        { scale: 1, opacity: 1, duration: 0.24, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [mode, scenario, step, reducedMotion] }
  );

  return (
    <CustomLab
      title="Interactive Transactional Memory Lab: Opacity, TL2, TSX & Lemming Effect"
      badge="STM · HTM · HyTM"
      actions={
        <>
          <button
            type="button"
            className="step-btn"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
          >
            <ChevronLeft size={14} /> Prev
          </button>
          <span className="slide-counter">
            {step + 1} / {STEPS.length}
          </span>
          <button
            type="button"
            className="step-btn primary"
            disabled={step === STEPS.length - 1}
            onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}
          >
            Next <ChevronRight size={14} />
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => setStep(0)}
            title="Reset simulation"
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        {/* Mode pills + scenario toggle */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.5rem',
          }}
        >
          <div className="step-pills" role="group" aria-label="Transactional Memory Implementation">
            {(Object.keys(MODES) as TmMode[]).map((id) => (
              <button
                key={id}
                type="button"
                className={`step-pill ${mode === id ? 'active' : ''}`}
                onClick={() => {
                  setMode(id);
                  setStep(0);
                }}
              >
                {MODES[id].short}
              </button>
            ))}
          </div>

          <button
            type="button"
            className={`step-btn ${scenario === 'capacity-lemming' ? 'active' : ''}`}
            disabled={mode === 'non-opaque'}
            onClick={() => {
              setScenario((s) => (s === 'conflict' ? 'capacity-lemming' : 'conflict'));
              setStep(0);
            }}
            title="Toggle between Write-Read Conflict and 9-way L1d Capacity / Lemming Abort"
          >
            <Cpu size={13} />
            {mode === 'non-opaque'
              ? 'Scenario: Zombie Read'
              : scenario === 'conflict'
              ? 'Scenario: Write–Read Conflict'
              : 'Scenario: 9-Way Capacity + Lemming'}
          </button>
        </div>

        {/* Step pills */}
        <div className="step-pills" role="tablist" aria-label="Execution Steps">
          {STEPS.map((label, idx) => (
            <button
              key={label}
              type="button"
              role="tab"
              aria-selected={step === idx}
              className={`step-pill ${step === idx ? 'active' : ''}`}
              onClick={() => setStep(idx)}
            >
              {label}
            </button>
          ))}
        </div>

        {/* SVG State Diagram */}
        <div className="panel-box" style={{ padding: '0.55rem 0.7rem', background: 'var(--bg-subtle)' }}>
          <svg
            viewBox="0 0 880 218"
            style={{ width: '100%', height: 'auto', display: 'block', maxHeight: 218 }}
            role="img"
            aria-label="Transactional memory simulation showing Thread T1, Thread T2, version clock or fallback lock, and shared memory cells"
          >
            {/* T1 */}
            <rect x="10" y="10" width="286" height="92" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
            <text x="22" y="29" fontSize="11" fontWeight="700" fill="var(--accent)">
              Thread T1 (Writer / Bulk)
            </text>
            <text x="22" y="48" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
              {snap.t1State.slice(0, 44)}
            </text>
            <text x="22" y="64" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {snap.t1State.slice(44, 88) || 'Logs writes locally / L1d W-bit'}
            </text>
            <text x="22" y="84" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
              {snap.t1Sets}
            </text>

            {/* T2 */}
            <rect x="306" y="10" width="292" height="92" rx="8" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
            <text x="318" y="29" fontSize="11" fontWeight="700" fill="var(--purple)">
              Thread T2 (Invariant Reader)
            </text>
            <text x="318" y="48" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
              {snap.t2State.slice(0, 45)}
            </text>
            <text x="318" y="64" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {snap.t2State.slice(45, 90) || 'Checks invariant X == Y'}
            </text>
            <text x="318" y="84" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
              {snap.t2Sets}
            </text>

            {/* Control Metadata */}
            <rect x="608" y="10" width="262" height="92" rx="8" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.5" />
            <text x="620" y="29" fontSize="11" fontWeight="700" fill="var(--teal)">
              TM Metadata &amp; Clock
            </text>
            <text x="620" y="49" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
              Clock: {snap.gvcOrSeq}
            </text>
            <text x="620" y="67" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              Lock: {snap.fallbackLock}
            </text>
            <rect x="620" y="77" width="166" height="18" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
            <text x="703" y="89.5" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {snap.badge}
            </text>

            {/* Bottom 4 Memory / L1d Cells */}
            <text x="12" y="122" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              SHARED MEMORY / L1d CACHE-LINE TRACKING
            </text>
            {snap.boxes.map((box, i) => {
              const s = boxStyles(box.tone);
              const x = 10 + i * 218;
              return (
                <g key={box.label} className="tm-lab-card" transform={`translate(${x}, 130)`}>
                  <rect x="0" y="0" width="206" height="78" rx="8" fill={s.fill} stroke={s.border} strokeWidth="1.5" />
                  <text x="12" y="21" fontSize="10.2" fontWeight="700" fill={s.text}>
                    {box.label}
                  </text>
                  <text x="12" y="45" fontSize="13.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    {box.value}
                  </text>
                  <text x="12" y="65" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    {box.meta}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Status Banner */}
        <div className={`lab-banner ${snap.bannerTone}`}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.84rem' }}>
            {snap.bannerTone === 'lab-banner--danger' ? (
              <ShieldAlert size={16} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
            ) : snap.bannerTone === 'lab-banner--warn' ? (
              <AlertTriangle size={16} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
            ) : snap.bannerTone === 'lab-banner--ok' ? (
              <ShieldCheck size={16} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
            ) : (
              <ArrowRight size={16} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
            )}
            <span>{snap.explanation}</span>
          </div>
        </div>

        {/* Telemetry Strip */}
        <div className="lab-grid-3">
          <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
            <div className="panel-box-title" style={{ marginBottom: '0.2rem' }}>Read Instrumentation</div>
            <div className="mono" style={{ fontSize: '0.82rem', fontWeight: 650, color: 'var(--text)' }}>
              {meta.readCost}
            </div>
          </div>
          <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
            <div className="panel-box-title" style={{ marginBottom: '0.2rem' }}>Abort / Signal Status</div>
            <div className="mono" style={{ fontSize: '0.82rem', fontWeight: 650, color: 'var(--text)' }}>
              {snap.abortReason}
            </div>
          </div>
          <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
            <div className="panel-box-title" style={{ marginBottom: '0.2rem' }}>Opacity Guarantee</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.82rem', fontWeight: 650 }}>
              {mode === 'non-opaque' ? (
                <span style={{ color: 'var(--danger)' }}>{meta.opacityStatus}</span>
              ) : (
                <>
                  <CheckCircle2 size={14} style={{ color: 'var(--ok)' }} />
                  <span style={{ color: 'var(--ok)' }}>{meta.opacityStatus}</span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
