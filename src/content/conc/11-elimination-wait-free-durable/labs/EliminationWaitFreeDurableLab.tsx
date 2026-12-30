import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  HardDrive,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type LabTab = 'elimination' | 'waitfree' | 'durable';
type SymmetryMode = 'balanced' | 'skewed';
type PaddingMode = 'unpadded' | 'padded';
type PersistMode = 'unflushed' | 'durable-lin' | 'buffered-dl';

interface CardItem {
  title: string;
  body: string;
  footer: string;
  tone: 'normal' | 'ok' | 'warn' | 'danger' | 'accent';
}

const ELIM_STEPS = [
  '0. Predict',
  '1. Contend on top',
  '2. Backoff & Pair',
  '3. Side-Array Swap',
  '4. RFO & Throughput',
] as const;

const WF_STEPS = [
  '0. Predict',
  '1. Fast-Path Retry',
  '2. Announce OpDesc',
  '3. Peer Helps (Phase)',
  '4. Cache-Line Telemetry',
] as const;

const DURABLE_STEPS = [
  '0. Predict',
  '1. Allocate & Link',
  '2. Client Return / Flush',
  '3. Power-Loss Crash!',
  '4. Recovery Audit',
] as const;

function getElimState(
  cores: number,
  sym: SymmetryMode,
  step: number
): {
  cards: CardItem[];
  bannerTone: '' | 'lab-banner--ok' | 'lab-banner--warn' | 'lab-banner--danger';
  text: string;
  hitRate: number;
  rfoPerOp: number;
  speedup: number;
} {
  const isBal = sym === 'balanced';
  const hitRate = isBal ? (cores >= 64 ? 78 : cores >= 16 ? 64 : 32) : cores >= 64 ? 19 : cores >= 16 ? 15 : 8;
  const treiberRfo = Math.round(cores * 1.45);
  const elimRfo = Math.max(1.2, +(treiberRfo * (1 - hitRate / 100) + 1.1).toFixed(1));
  const speedup = isBal
    ? +(1 + (cores - 1) * 0.42 * (hitRate / 100)).toFixed(1)
    : +(1.2 + Math.min(2.1, cores * 0.03)).toFixed(1);

  if (step === 0) {
    return {
      cards: [
        { title: 'Workload', body: isBal ? '50% Push / 50% Pop' : '90% Push / 10% Pop', footer: `${cores} active cores`, tone: 'accent' },
        { title: 'Treiber top', body: '0x1000 (1 line)', footer: 'Single CAS hotspot', tone: 'warn' },
        { title: 'collision[]', body: `${Math.max(4, Math.min(16, cores / 2))} padded slots`, footer: '64 B alignas(64)', tone: 'normal' },
        { title: 'Prediction', body: 'Will ops cancel?', footer: 'Advance step to test', tone: 'normal' },
      ],
      bannerTone: '',
      text: `Predict (Step 0): With ${cores} cores running ${isBal ? '50% Push / 50% Pop' : '90% Push / 10% Pop'}, how many operations avoid the contended Treiber top pointer via side-array elimination? Click Next to observe.`,
      hitRate,
      rfoPerOp: elimRfo,
      speedup,
    };
  }
  if (step === 1) {
    return {
      cards: [
        { title: 'T0: push(A)', body: 'CAS(&top) WINS', footer: 'Serialized on top', tone: 'ok' },
        { title: 'T1..T3: push/pop', body: 'CAS(&top) FAILS!', footer: `${cores - 1} RFO retries`, tone: 'danger' },
        { title: 'top Cache Line', body: 'MESI Invalidate storm', footer: '1 op/RTT ceiling', tone: 'danger' },
        { title: 'Trigger Backoff', body: 'Failed CAS -> side array', footer: 'Enter elimination layer', tone: 'warn' },
      ],
      bannerTone: 'lab-banner--warn',
      text: `At ${cores} cores, only 1 thread wins CAS(&top) per cache-line round-trip (~50–90 ns cross-socket). The remaining ${cores - 1} threads fail CAS and enter the elimination array rather than spinning blindly on top.`,
      hitRate,
      rfoPerOp: elimRfo,
      speedup,
    };
  }
  if (step === 2) {
    return {
      cards: [
        { title: 'T1: push(B)', body: 'location[1] = PUSH(B)', footer: 'Offers slot[2] via CAS', tone: 'accent' },
        { title: 'T2: pop()', body: 'location[2] = POP', footer: 'Picks random slot[2]!', tone: 'accent' },
        { title: isBal ? 'Op Symmetry' : 'Skew Mismatch', body: isBal ? 'PUSH + POP match!' : 'PUSH + PUSH collide!', footer: isBal ? 'Inverse ops cancel' : 'Same ops cannot pair', tone: isBal ? 'ok' : 'warn' },
        { title: 'T3: push(C)', body: isBal ? 'Pairs with T4 pop()' : 'Spins -> times out', footer: isBal ? 'Disjoint slot[5]' : 'Falls back to top', tone: isBal ? 'ok' : 'warn' },
      ],
      bannerTone: isBal ? 'lab-banner--ok' : 'lab-banner--warn',
      text: isBal
        ? 'Push and Pop are inverse operations: their net effect on the stack is identity! T1 publishes ThreadInfo{PUSH, B} in slot[2]; T2 (Pop) hashes to slot[2], sees an active PUSH, and attempts CAS(&collision[2], 1, EMPTY).'
        : 'With 90% Push / 10% Pop, most threads hitting collision[] see another PUSH! Since push+push cannot eliminate, unmatched threads time out after a bounded spin and fall back to CAS(&top).',
      hitRate,
      rfoPerOp: elimRfo,
      speedup,
    };
  }
  if (step === 3) {
    return {
      cards: [
        { title: 'Linearization Point', body: 'CAS(&location[1], WAIT, B)', footer: 'Push precedes Pop!', tone: 'ok' },
        { title: 'T1 (Push B)', body: 'Sees BUSY -> returns OK', footer: '0 touches to top!', tone: 'ok' },
        { title: 'T2 (Pop)', body: 'Returns B directly', footer: '0 touches to top!', tone: 'ok' },
        { title: 'Unpaired Fallback', body: isBal ? '22% hit top' : '81% hit top!', footer: 'Preserves lock-freedom', tone: isBal ? 'accent' : 'warn' },
      ],
      bannerTone: isBal ? 'lab-banner--ok' : 'lab-banner--warn',
      text: isBal
        ? 'T2 swaps T1’s location[1] from WAITING to BUSY (carrying B) and immediately returns B. In the sequential history, push(B) linearized an instant before pop(), leaving top untouched!'
        : 'Only ~19% of Pushes find a Pop partner under 90/10 skew. The remaining ~81% serialize on top, proving elimination accelerates symmetric traffic without fixing one-sided producer storms.',
      hitRate,
      rfoPerOp: elimRfo,
      speedup,
    };
  }
  return {
    cards: [
      { title: 'Elimination Hit Rate', body: `${hitRate}% cancelled`, footer: isBal ? 'Scales with cores!' : 'Bounded by Pop ratio', tone: isBal ? 'ok' : 'warn' },
      { title: 'RFOs / Operation', body: `${elimRfo} vs ${treiberRfo} (Treiber)`, footer: isBal ? 'Disjoint slot lines' : 'top still hot', tone: isBal ? 'ok' : 'warn' },
      { title: 'Effective Speedup', body: `${speedup}x vs 1.0x`, footer: 'Parallel side exchanges', tone: isBal ? 'ok' : 'accent' },
      { title: 'Key Constraint', body: 'Inverse ops only', footer: 'Use Combining for ++', tone: 'accent' },
    ],
    bannerTone: isBal ? 'lab-banner--ok' : 'lab-banner--warn',
    text: isBal
      ? `Result: Elimination transforms a single-point CAS collapse into ${speedup}x parallel throughput by pairing ${hitRate}% of Push/Pop operations across disjoint cache-padded slots.`
      : `Result: Under 90/10 skew, elimination hits only ${hitRate}% because there are too few Pops to cancel Pushes. Asymmetric workloads need Flat Combining or FAA-based rings (Ch 5).`,
    hitRate,
    rfoPerOp: elimRfo,
    speedup,
  };
}

function getWaitFreeState(
  padding: PaddingMode,
  stalledT3: boolean,
  step: number
): {
  cards: CardItem[];
  bannerTone: '' | 'lab-banner--ok' | 'lab-banner--warn' | 'lab-banner--danger';
  text: string;
} {
  const isPadded = padding === 'padded';

  if (step === 0) {
    return {
      cards: [
        { title: 'Fast-Path Limit', body: 'MAX_FAST_TRIES = 4', footer: 'Lock-free CAS loop', tone: 'accent' },
        { title: 'state[] Layout', body: isPadded ? 'alignas(64) OpDesc*' : 'Packed 8 B array', footer: isPadded ? '1 slot / cache line' : '8 slots / 1 cache line!', tone: isPadded ? 'ok' : 'danger' },
        { title: 'Thread T3', body: stalledT3 ? 'Will preempt at step 2' : 'Normal execution', footer: 'Tests wait-free bound', tone: stalledT3 ? 'warn' : 'normal' },
        { title: 'Phase Clock', body: 'global_phase = 41', footer: 'Monotonic priority', tone: 'normal' },
      ],
      bannerTone: '',
      text: `Predict (Step 0): T3 hits contention on the fast path and enters the slow path (${isPadded ? '64 B padded' : 'unpadded 8 B'} state[] array, T3 stall=${stalledT3 ? 'ON' : 'OFF'}). How do peer threads guarantee T3 finishes in bounded steps without breaking throughput?`,
    };
  }
  if (step === 1) {
    return {
      cards: [
        { title: 'T3 Fast Path', body: 'CAS(&head) fails x4', footer: 'Hits MAX_FAST_TRIES', tone: 'warn' },
        { title: 'T0, T1, T2', body: 'Fast path continues', footer: '0 help overhead yet', tone: 'ok' },
        { title: 'Wait-Free Rule', body: 'Switch to Slow Path', footer: 'Prevents starvation!', tone: 'accent' },
        { title: 'Array Contention', body: isPadded ? 'Isolated lines' : 'Shared 64 B line!', footer: isPadded ? 'Zero false sharing' : 'Writes ping-pong!', tone: isPadded ? 'ok' : 'danger' },
      ],
      bannerTone: 'lab-banner--accent' as '',
      text: 'Kogan–Petrank Fast-Path/Slow-Path keeps common-case operations at lock-free speed (just 1–2 CAS attempts). Only after MAX_FAST_TRIES failures does T3 fall back to wait-free helping.',
    };
  }
  if (step === 2) {
    return {
      cards: [
        { title: 'T3 Announces', body: 'state[3] = {p=42, PUSH(X)}', footer: 'pending = true', tone: 'accent' },
        { title: 'T3 Status', body: stalledT3 ? 'PREEMPTED (CFS stall)' : 'Active', footer: stalledT3 ? 'Cannot execute CAS!' : 'Proceeds to help()', tone: stalledT3 ? 'danger' : 'ok' },
        { title: 'Helping Invariant', body: 'phase=42 < future ops', footer: 'Oldest phase helped 1st', tone: 'ok' },
        { title: 'state[] RFOs', body: isPadded ? '1 line dirtied (T3)' : 'Invalidates T0..T7!', footer: isPadded ? '64 B isolated' : 'False-sharing storm!', tone: isPadded ? 'ok' : 'danger' },
      ],
      bannerTone: isPadded ? 'lab-banner--warn' : 'lab-banner--danger',
      text: isPadded
        ? 'T3 writes its OpDesc pointer to alignas(64) state[3] (only 1 cache line invalidated). Even if T3 is immediately preempted by the OS scheduler, its intent is globally visible.'
        : 'T3 writes state[3], invalidating the SINGLE 64 B cache line holding state[0..7]! Every other core checking state[tid] suffers a cache miss even though their own slot never changed.',
    };
  }
  if (step === 3) {
    return {
      cards: [
        { title: 'T0 Slow Check', body: 'Periodic help(phase<=42)', footer: 'Amortized every K ops', tone: 'accent' },
        { title: 'Single-Winner CAS', body: 'CAS(&head, old, X_node)', footer: 'Only 1 helper commits!', tone: 'ok' },
        { title: 'Close OpDesc', body: 'CAS(&desc->state, WAIT, DONE)', footer: 'Prevents double-apply!', tone: 'ok' },
        { title: 'T3 Wakes Up', body: 'Sees state == DONE', footer: 'Returns in O(1) after stall', tone: 'ok' },
      ],
      bannerTone: 'lab-banner--ok',
      text: 'Timnat–Petrank Invariant: T0 reads state[3], helps T3’s phase=42 op by swapping head to T3’s node, and flips desc->state from PENDING to DONE via CAS. Any second helper sees DONE and aborts—so X is pushed EXACTLY ONCE.',
    };
  }
  return {
    cards: [
      { title: 'Wait-Free Bound', body: 'O(N) steps guaranteed', footer: stalledT3 ? 'Completed while stalled!' : 'Bounded tail latency', tone: 'ok' },
      { title: 'perf c2c HITM', body: isPadded ? 'Low (read-mostly slots)' : '92,000 RmtHitm/s!', footer: isPadded ? 'alignas(64) clean' : 'False sharing collapse!', tone: isPadded ? 'ok' : 'danger' },
      { title: 'Helping Overhead', body: 'Amortized (1 per K ops)', footer: 'Fast path stays ~98%', tone: 'ok' },
      { title: 'Takeaway', body: 'Pad + Periodic Help', footer: 'Kogan–Petrank PPoPP 12', tone: 'accent' },
    ],
    bannerTone: isPadded ? 'lab-banner--ok' : 'lab-banner--danger',
    text: isPadded
      ? 'With 64 B padded state[] slots and periodic helping, fast-path throughput stays within ~5–10% of pure lock-free while guaranteeing strict wait-free O(N) tail bounds even when T3 stalls.'
      : 'WARNING: Unpadded state[0..N] destroys fast-path scaling—every announcement or completion bounces the shared cache line across all cores, turning wait-free helping into a cache-coherence bottleneck!',
  };
}

function getDurableState(
  pmode: PersistMode,
  step: number
): {
  cards: CardItem[];
  bannerTone: '' | 'lab-banner--ok' | 'lab-banner--warn' | 'lab-banner--danger';
  text: string;
} {
  if (step === 0) {
    return {
      cards: [
        { title: 'Tier Split', body: 'CPU L1d (volatile) -> NVM', footer: 'clwb + sfence boundary', tone: 'accent' },
        { title: 'Active Mode', body: pmode === 'unflushed' ? 'No clwb/sfence (Buggy)' : pmode === 'durable-lin' ? 'Durable Lin. (Link&Persist)' : 'Buffered DL (Epoch)', footer: 'Check crash state', tone: pmode === 'unflushed' ? 'danger' : 'ok' },
        { title: 'Initial NVM', body: 'head -> [K=10]', footer: 'Persisted safely', tone: 'ok' },
        { title: 'Op Sequence', body: 'op1: push(42), op2: peek()', footer: 'Advance to trace crash', tone: 'normal' },
      ],
      bannerTone: '',
      text: `Predict (Step 0): T1 executes op1=push(42) and T2 reads op2=peek() before power fails under ${pmode === 'unflushed' ? 'No clwb/sfence' : pmode === 'durable-lin' ? 'Durable Linearizability' : 'Buffered Durable Linearizability'}. What does NVM contain after reboot?`,
    };
  }
  if (step === 1) {
    if (pmode === 'unflushed') {
      return {
        cards: [
          { title: 'T1 Writes Node', body: 'node42={key:42, next:10}', footer: 'Sits in L1d dirty!', tone: 'warn' },
          { title: 'T1 CAS(&head)', body: 'head = &node42', footer: 'Also in L1d dirty!', tone: 'warn' },
          { title: 'Cache Eviction', body: 'head evicted to NVM first!', footer: 'node42 still in L1d!', tone: 'danger' },
          { title: 'Persist Barrier', body: 'NONE (0 clwb, 0 sfence)', footer: 'Write-back reordered!', tone: 'danger' },
        ],
        bannerTone: 'lab-banner--danger',
        text: 'DANGER: Without clwb+sfence, CPU cache write-back is free to evict the cache line holding `head` to NVRAM/CXL.mem BEFORE the line holding `node42.key = 42` is evicted!',
      };
    }
    if (pmode === 'durable-lin') {
      return {
        cards: [
          { title: 'T1 Writes Node', body: 'node42={key:42, next:10}', footer: 'clwb(node42); sfence;', tone: 'ok' },
          { title: 'Node Persisted', body: 'node42 durable in NVM', footer: 'Before CAS(&head)!', tone: 'ok' },
          { title: 'T1 CAS(&head)', body: 'head = &node42 | DIRTY', footer: 'LSB persist bit = 1', tone: 'accent' },
          { title: 'T1 Flushes head', body: 'clwb(&head); sfence;', footer: 'Clears DIRTY bit', tone: 'ok' },
        ],
        bannerTone: 'lab-banner--ok',
        text: 'Link-and-Persist: T1 flushes and fences `node42` BEFORE publishing its pointer to `head`. No thread can ever observe a pointer to unpersisted payload bytes.',
      };
    }
    return {
      cards: [
        { title: 'T1 Writes Node', body: 'node42 in Epoch e=7', footer: 'No sfence per-op!', tone: 'ok' },
        { title: 'T1 CAS(&head)', body: 'head = &node42 (e=7)', footer: 'Volatile L1d only (~5 ns)', tone: 'ok' },
        { title: 'Background Sync', body: 'Epoch e=6 persisted', footer: 'e=7 buffered in L1d', tone: 'accent' },
        { title: 'Causality Rule', body: 'op2 in e=7 -> same epoch', footer: 'Consistent prefix!', tone: 'ok' },
      ],
      bannerTone: 'lab-banner--ok',
      text: 'Buffered Durable Linearizability (BDL): op1 stays in volatile L1d tagged with epoch e=7, paying zero sfence cost per operation. Epoch e=6 remains the consistent durable snapshot until sync(7).',
    };
  }
  if (step === 2) {
    if (pmode === 'unflushed') {
      return {
        cards: [
          { title: 'T1 Returns OK', body: 'Client gets ACK(42)!', footer: 'Violates durability!', tone: 'danger' },
          { title: 'T2 peek()', body: 'Reads 42 from L1d', footer: 'Also returns ACK!', tone: 'danger' },
          { title: 'L1d vs NVM', body: 'NVM: head->garbage!', footer: 'Torn durable pointer!', tone: 'danger' },
          { title: 'Critical Bug', body: 'Client saw 42, NVM broken', footer: 'Crash imminent...', tone: 'danger' },
        ],
        bannerTone: 'lab-banner--danger',
        text: 'T1 returns ACK to the client and T2 reads 42 purely out of coherent CPU L1/L3 caches, even though `node42` itself has NEVER reached NVRAM/CXL.mem!',
      };
    }
    if (pmode === 'durable-lin') {
      return {
        cards: [
          { title: 'T2 Flush-on-Read', body: 'Sees DIRTY bit on head', footer: 'T2 runs clwb(&head)+sfence!', tone: 'accent' },
          { title: 'Causal Closure', body: 'head durable BEFORE return', footer: 'Even if T1 paused!', tone: 'ok' },
          { title: 'Client ACKs', body: 'push(42) & peek()=42', footer: '100% persisted in NVM', tone: 'ok' },
          { title: 'Latency Cost', body: '~150–450 ns sfence', footer: 'eADR / CXL fabric cost', tone: 'warn' },
        ],
        bannerTone: 'lab-banner--ok',
        text: 'Flush-on-Read invariant: If T2 observes `head` while T1 is paused right after CAS(&head) (before T1’s clwb), T2 helps flush `head` before returning 42—guaranteeing T1’s write cannot vanish if T2’s read already leaked externally!',
      };
    }
    return {
      cards: [
        { title: 'T1 & T2 Return', body: 'Epoch e=7 still volatile', footer: 'Client notified: buffered', tone: 'accent' },
        { title: 'Wait for sync()', body: 'Durable boundary = e=6', footer: 'Batched clwb+sfence', tone: 'ok' },
        { title: 'Throughput Gain', body: '10–30x vs per-op sfence', footer: 'Amortizes CXL/PMEM RTT', tone: 'ok' },
        { title: 'Prefix Guarantee', body: 'op2 cannot survive alone', footer: 'e=7 persists atomically', tone: 'ok' },
      ],
      bannerTone: 'lab-banner--ok',
      text: 'Both op1 and op2 execute at DRAM speed (~15 ns) inside epoch e=7. Because neither can persist independently of e=7’s epoch barrier, no partial/causal-inverting state can leak to NVM.',
    };
  }
  if (step === 3) {
    if (pmode === 'unflushed') {
      return {
        cards: [
          { title: 'POWER LOSS!', body: 'L1d / L2 / L3 wiped', footer: 'node42 payload LOST!', tone: 'danger' },
          { title: 'NVM State', body: 'head = 0x2000 (evicted)', footer: '0x2000 has zeroed/stale bytes!', tone: 'danger' },
          { title: 'Recovery State', body: 'head->next = 0xDEAD / 0', footer: 'Torn pointer / SIGSEGV!', tone: 'danger' },
          { title: 'Crash Class', body: 'Undetectable/Corrupt!', footer: 'Violates Durable Lin.', tone: 'danger' },
        ],
        bannerTone: 'lab-banner--danger',
        text: 'CRASH! Volatile caches vanish. NVM holds `head = 0x2000`, which was evicted before `node42`’s fields were written back—leaving a torn pointer to uninitialized memory and losing ACKed client data!',
      };
    }
    if (pmode === 'durable-lin') {
      return {
        cards: [
          { title: 'POWER LOSS!', body: 'L1d / L2 / L3 wiped', footer: 'Only NVM survives', tone: 'warn' },
          { title: 'NVM State', body: 'head -> node42 -> node10', footer: 'Both clwb+sfence complete', tone: 'ok' },
          { title: 'Recovery Scan', body: 'Clears any DIRTY LSB', footer: '0 torn pointers!', tone: 'ok' },
          { title: 'Crash Class', body: 'Exact Linearizable!', footer: 'All ACKed ops survive', tone: 'ok' },
        ],
        bannerTone: 'lab-banner--ok',
        text: 'CRASH! Because `node42` was persisted before `head`, and `head` was persisted before returning ACK, post-crash recovery reconstructs the exact stack [42, 10] with zero lost acknowledged operations.',
      };
    }
    return {
      cards: [
        { title: 'POWER LOSS!', body: 'L1d wiped before sync(7)', footer: 'Epoch e=7 rolled back', tone: 'warn' },
        { title: 'NVM State', body: 'head -> [K=10] (Epoch 6)', footer: 'Consistent prefix!', tone: 'ok' },
        { title: 'Causal Check', body: 'Both op1 & op2 absent', footer: 'No orphan op2 read!', tone: 'ok' },
        { title: 'Crash Class', body: 'Consistent Prefix!', footer: 'Valid under BDL', tone: 'ok' },
      ],
      bannerTone: 'lab-banner--ok',
      text: 'CRASH! Epoch e=7 was lost before sync(7), rolling the stack cleanly back to Epoch e=6 ([K=10]). Crucially, op2 (which read 42) is ALSO rolled back—preserving a consistent happens-before prefix!',
    };
  }
  return {
    cards: [
      { title: 'Linearizable?', body: pmode === 'unflushed' ? 'NO (Corrupt / Torn)' : pmode === 'durable-lin' ? 'YES (Strict DL)' : 'YES (Prefix BDL)', footer: pmode === 'unflushed' ? 'Fails PMTest/Witcher' : 'Passes PMTest/Witcher', tone: pmode === 'unflushed' ? 'danger' : 'ok' },
      { title: 'Client Durability', body: pmode === 'unflushed' ? 'Lost ACKed data' : pmode === 'durable-lin' ? '100% ACK = Durable' : 'Durable on sync()', footer: pmode === 'unflushed' ? 'Violates DL!' : pmode === 'durable-lin' ? 'Link-and-Persist' : 'Epoch barrier', tone: pmode === 'unflushed' ? 'danger' : 'ok' },
      { title: 'Throughput vs Latency', body: pmode === 'unflushed' ? 'Fast but broken' : pmode === 'durable-lin' ? '~150–450 ns/op' : 'DRAM speed + batch', footer: pmode === 'durable-lin' ? 'Per-op sfence' : 'Amortized flush', tone: 'accent' },
      { title: 'Verification Tool', body: 'PMTest / Witcher / Jaaru', footer: 'Injects cache reorders', tone: 'normal' },
    ],
    bannerTone: pmode === 'unflushed' ? 'lab-banner--danger' : 'lab-banner--ok',
    text:
      pmode === 'unflushed'
        ? 'Audit Failed: PMTest / Witcher immediately flags missing clwb+sfence before CAS(&head) and missing flush-on-read, catching the torn pointer under simulated cache-line eviction.'
        : pmode === 'durable-lin'
        ? 'Audit Passed (Strict DL): Every returned operation is persisted before its external ACK. Ideal for WAL/metadata roots; batch via BDL or SOFT when throughput dominates.'
        : 'Audit Passed (BDL): Asynchronous epoch batching achieves near-DRAM throughput while preserving a crash-consistent happens-before prefix—only requiring explicit sync() on external durability checkpoints.',
  };
}

export function EliminationWaitFreeDurableLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('elimination');
  const [cores, setCores] = useState<number>(64);
  const [sym, setSym] = useState<SymmetryMode>('balanced');
  const [padding, setPadding] = useState<PaddingMode>('padded');
  const [stalledT3, setStalledT3] = useState<boolean>(true);
  const [pmode, setPmode] = useState<PersistMode>('durable-lin');
  const [step, setStep] = useState<number>(0);
  const gridRef = useRef<HTMLDivElement>(null);

  const stepLabels = tab === 'elimination' ? ELIM_STEPS : tab === 'waitfree' ? WF_STEPS : DURABLE_STEPS;

  const view = useMemo(() => {
    if (tab === 'elimination') return getElimState(cores, sym, step);
    if (tab === 'waitfree') return getWaitFreeState(padding, stalledT3, step);
    return getDurableState(pmode, step);
  }, [tab, cores, sym, padding, stalledT3, pmode, step]);

  useGSAP(
    () => {
      if (!gridRef.current || reducedMotion) return;
      gsap.fromTo(
        gridRef.current.children,
        { opacity: 0.72, y: 5 },
        { opacity: 1, y: 0, duration: 0.22, stagger: 0.04, ease: 'power2.out' }
      );
    },
    { dependencies: [tab, step, cores, sym, padding, stalledT3, pmode] }
  );

  const switchTab = (next: LabTab) => {
    setTab(next);
    setStep(0);
  };

  return (
    <CustomLab
      title="Elimination, Wait-Free Helping & Crash-Consistency Simulator"
      badge="Interactive Lab"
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
            {step + 1} / {stepLabels.length}
          </span>
          <button
            type="button"
            className="step-btn primary"
            disabled={step === stepLabels.length - 1}
            onClick={() => setStep((s) => Math.min(stepLabels.length - 1, s + 1))}
          >
            Next <ChevronRight size={14} />
          </button>
          <button type="button" className="step-btn" onClick={() => setStep(0)} title="Reset trace">
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      {/* Tab switcher */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center' }}>
        <button
          type="button"
          className={`step-btn ${tab === 'elimination' ? 'active' : ''}`}
          onClick={() => switchTab('elimination')}
        >
          <Zap size={13} /> 1. Elimination Stack
        </button>
        <button
          type="button"
          className={`step-btn ${tab === 'waitfree' ? 'active' : ''}`}
          onClick={() => switchTab('waitfree')}
        >
          <Cpu size={13} /> 2. Wait-Free Helping
        </button>
        <button
          type="button"
          className={`step-btn ${tab === 'durable' ? 'active' : ''}`}
          onClick={() => switchTab('durable')}
        >
          <HardDrive size={13} /> 3. Durable Linearizability
        </button>
      </div>

      {/* Mode-specific controls */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '0.5rem',
          alignItems: 'center',
          padding: '0.55rem 0.75rem',
          borderRadius: 'var(--radius-sm)',
          background: 'var(--bg-subtle)',
          border: '1px solid var(--border)',
        }}
      >
        {tab === 'elimination' && (
          <>
            <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Cores:
            </span>
            {[4, 16, 64].map((c) => (
              <button
                key={c}
                type="button"
                className={`step-pill ${cores === c ? 'active' : ''}`}
                onClick={() => setCores(c)}
              >
                {c}C
              </button>
            ))}
            <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginLeft: '0.35rem' }}>
              Mix:
            </span>
            <button
              type="button"
              className={`step-pill ${sym === 'balanced' ? 'active' : ''}`}
              onClick={() => setSym('balanced')}
            >
              50/50 Push+Pop
            </button>
            <button
              type="button"
              className={`step-pill ${sym === 'skewed' ? 'active' : ''}`}
              onClick={() => setSym('skewed')}
            >
              90/10 Push Skew
            </button>
          </>
        )}

        {tab === 'waitfree' && (
          <>
            <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              state[] Array:
            </span>
            <button
              type="button"
              className={`step-pill ${padding === 'padded' ? 'active' : ''}`}
              onClick={() => setPadding('padded')}
            >
              alignas(64) Padded
            </button>
            <button
              type="button"
              className={`step-pill ${padding === 'unpadded' ? 'active' : ''}`}
              onClick={() => setPadding('unpadded')}
            >
              Unpadded (False Sharing)
            </button>
            <button
              type="button"
              className={`step-pill ${stalledT3 ? 'active' : ''}`}
              onClick={() => setStalledT3((v) => !v)}
            >
              T3 Preempt Stall: {stalledT3 ? 'ON' : 'OFF'}
            </button>
          </>
        )}

        {tab === 'durable' && (
          <>
            <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Persistency:
            </span>
            <button
              type="button"
              className={`step-pill ${pmode === 'unflushed' ? 'active' : ''}`}
              onClick={() => setPmode('unflushed')}
            >
              Missing clwb/sfence
            </button>
            <button
              type="button"
              className={`step-pill ${pmode === 'durable-lin' ? 'active' : ''}`}
              onClick={() => setPmode('durable-lin')}
            >
              Durable Linearizable
            </button>
            <button
              type="button"
              className={`step-pill ${pmode === 'buffered-dl' ? 'active' : ''}`}
              onClick={() => setPmode('buffered-dl')}
            >
              Buffered DL (Epochs)
            </button>
          </>
        )}
      </div>

      {/* Step pills */}
      <div className="step-pills">
        {stepLabels.map((lbl, idx) => (
          <button
            key={lbl}
            type="button"
            className={`step-pill ${idx === step ? 'active' : ''}`}
            onClick={() => setStep(idx)}
          >
            {lbl}
          </button>
        ))}
      </div>

      {/* 4-card state grid */}
      <div ref={gridRef} className="lab-grid-4">
        {view.cards.map((card) => {
          const border =
            card.tone === 'ok'
              ? 'var(--ok)'
              : card.tone === 'warn'
              ? 'var(--warn)'
              : card.tone === 'danger'
              ? 'var(--danger)'
              : card.tone === 'accent'
              ? 'var(--accent)'
              : 'var(--border)';
          const bg =
            card.tone === 'ok'
              ? 'var(--ok-soft)'
              : card.tone === 'warn'
              ? 'var(--warn-soft)'
              : card.tone === 'danger'
              ? 'var(--danger-soft)'
              : card.tone === 'accent'
              ? 'var(--accent-soft)'
              : 'var(--bg-elevated)';
          return (
            <div
              key={card.title}
              className="panel-box"
              style={{ borderColor: border, background: bg, padding: '0.55rem 0.65rem', minWidth: 0 }}
            >
              <div style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                {card.title}
              </div>
              <div
                className="mono"
                style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text)', margin: '0.22rem 0' }}
              >
                {card.body}
              </div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>{card.footer}</div>
            </div>
          );
        })}
      </div>

      {/* Explanation banner */}
      <div className={`lab-banner ${view.bannerTone}`}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
          {view.bannerTone === 'lab-banner--danger' ? (
            <ShieldAlert size={17} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
          ) : view.bannerTone === 'lab-banner--warn' ? (
            <AlertTriangle size={17} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
          ) : view.bannerTone === 'lab-banner--ok' ? (
            <ShieldCheck size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
          ) : (
            <CheckCircle2 size={17} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
          )}
          <span style={{ fontSize: '0.84rem' }}>{view.text}</span>
        </div>
      </div>
    </CustomLab>
  );
}
