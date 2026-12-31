import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Lock, AlertTriangle, RotateCcw, ShieldCheck, Cpu, GitFork, ArrowLeftRight } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabMode = 'condvar' | 'mtfork' | 'ffi';

interface CondvarState {
  guardMode: 'if' | 'while';
  queue: string[];
  mutexLockedBy: string | null;
  consumerStatus: 'waiting' | 'woken-check' | 'consumed' | 'crashed';
  thiefActive: boolean;
  message: string;
  tone: 'default' | 'ok' | 'warn' | 'danger';
  rev: number;
}

interface ForkState {
  strategy: 'naive-fork' | 'pthread-atfork' | 'posix-spawn';
  step: number;
  parentT1Lock: string;
  parentT2State: string;
  childState: string;
  childLockState: string;
  message: string;
  tone: 'default' | 'ok' | 'warn' | 'danger';
  rev: number;
}

interface FfiState {
  scenario: 'safe-opaque' | 'panic-unwind' | 'double-free' | 'missing-repr-c';
  step: number;
  rustHeapObj: 'absent' | 'owned-by-rust' | 'leaked-to-c-raw' | 'freed' | 'corrupted-ub';
  cPointer: string;
  abiBoundary: string;
  message: string;
  tone: 'default' | 'ok' | 'warn' | 'danger';
  rev: number;
}

function initialCondvar(guardMode: 'if' | 'while' = 'if'): CondvarState {
  return {
    guardMode,
    queue: [],
    mutexLockedBy: null,
    consumerStatus: 'waiting',
    thiefActive: false,
    message: 'Consumer 1 is blocked inside pthread_cond_wait(&cv, &mu) with queue empty (mutex atomically released).',
    tone: 'default',
    rev: 0,
  };
}

function initialFork(strategy: ForkState['strategy'] = 'naive-fork'): ForkState {
  return {
    strategy,
    step: 0,
    parentT1Lock: 'UNLOCKED',
    parentT2State: 'Idle',
    childState: 'Not created yet',
    childLockState: 'N/A',
    message: 'Select a strategy and step through multithreaded process spawning.',
    tone: 'default',
    rev: 0,
  };
}

function initialFfi(scenario: FfiState['scenario'] = 'safe-opaque'): FfiState {
  return {
    scenario,
    step: 0,
    rustHeapObj: 'absent',
    cPointer: 'NULL',
    abiBoundary: 'Idle',
    message: 'Step through a C <-> Rust FFI call sequence to verify ABI layout, unwinding, and ownership.',
    tone: 'default',
    rev: 0,
  };
}

export function PthreadsTlsFfiLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<LabMode>('condvar');
  const [cv, setCv] = useState<CondvarState>(() => initialCondvar('if'));
  const [fk, setFk] = useState<ForkState>(() => initialFork('naive-fork'));
  const [ffi, setFfi] = useState<FfiState>(() => initialFfi('safe-opaque'));
  const rootRef = useRef<HTMLDivElement>(null);

  const animKey = `${mode}-${cv.rev}-${fk.rev}-${ffi.rev}`;

  useEffect(() => {
    if (reducedMotion || !rootRef.current) return;
    if (cv.rev === 0 && fk.rev === 0 && ffi.rev === 0) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-lab-pulse="active"]',
        { boxShadow: '0 0 0 2px var(--accent)', scale: 1.01 },
        { boxShadow: '0 0 0 0px transparent', scale: 1, duration: 0.45, ease: 'power2.out' }
      );
    }, rootRef);
    return () => ctx.revert();
  }, [animKey, reducedMotion, cv.rev, fk.rev, ffi.rev]);

  /* --- Condvar Handlers --- */
  const handleProducerPushAndSignal = () => {
    setCv((prev) => {
      const item = `job#${prev.rev + 1}`;
      return {
        ...prev,
        queue: [...prev.queue, item],
        mutexLockedBy: null,
        consumerStatus: 'woken-check',
        thiefActive: false,
        message: `Producer pushed "${item}", unlocked mutex, and called pthread_cond_signal(&cv). Consumer 1 is scheduled to re-acquire mu and wake up.`,
        tone: 'ok',
        rev: prev.rev + 1,
      };
    });
  };

  const handleStealBeforeResume = () => {
    setCv((prev) => {
      if (prev.queue.length === 0) {
        return {
          ...prev,
          message: 'Queue is already empty — click "Producer: push + signal" first, then steal!',
          tone: 'warn',
          rev: prev.rev + 1,
        };
      }
      const stolen = prev.queue[0];
      return {
        ...prev,
        queue: prev.queue.slice(1),
        thiefActive: true,
        consumerStatus: 'woken-check',
        message: `Thread 2 (Fast Consumer) acquired mu BEFORE Consumer 1 resumed from cond_wait and popped "${stolen}"! Queue is now EMPTY while Consumer 1 still holds its wakeup ticket.`,
        tone: 'warn',
        rev: prev.rev + 1,
      };
    });
  };

  const handleSpuriousWakeup = () => {
    setCv((prev) => ({
      ...prev,
      consumerStatus: 'woken-check',
      thiefActive: false,
      message: `Kernel/futex delivered a SPURIOUS WAKEUP to Consumer 1 (no signal was sent, queue has ${prev.queue.length} item(s)). Consumer 1 re-acquires mutex and resumes right after pthread_cond_wait().`,
      tone: 'warn',
      rev: prev.rev + 1,
    }));
  };

  const handleConsumerResume = () => {
    setCv((prev) => {
      if (prev.consumerStatus === 'crashed') return prev;
      if (prev.queue.length > 0) {
        const popped = prev.queue[0];
        return {
          ...prev,
          queue: prev.queue.slice(1),
          consumerStatus: 'consumed',
          mutexLockedBy: 'Consumer 1 (then unlocked)',
          message: `Consumer 1 re-checked predicate (non-empty), popped "${popped}", and unlocked mu safely.`,
          tone: 'ok',
          rev: prev.rev + 1,
        };
      }
      if (prev.guardMode === 'if') {
        return {
          ...prev,
          consumerStatus: 'crashed',
          mutexLockedBy: 'Consumer 1 (LEAKED ON CRASH)',
          message: `BUG TRIGGERED! Because code used "if (empty)" instead of "while (empty)", Consumer 1 fell through after pthread_cond_wait() and popped an EMPTY queue -> NULL deref / UB crash!`,
          tone: 'danger',
          rev: prev.rev + 1,
        };
      }
      return {
        ...prev,
        consumerStatus: 'waiting',
        mutexLockedBy: null,
        message: `SAFE! The "while (empty)" loop re-checked the queue, saw 0 items, and atomically called pthread_cond_wait(&cv, &mu) again without crashing.`,
        tone: 'ok',
        rev: prev.rev + 1,
      };
    });
  };

  /* --- Multithreaded Fork Handlers --- */
  const handleForkNext = () => {
    setFk((prev) => {
      const nextStep = Math.min(3, prev.step + 1);
      if (prev.strategy === 'naive-fork') {
        if (nextStep === 1) {
          return {
            ...prev,
            step: 1,
            parentT1Lock: 'HELD by Thread 1 (inside malloc)',
            parentT2State: 'Preparing to spawn helper',
            message: 'Step 1: Parent Thread 1 enters malloc() and acquires glibc arena mutex.',
            tone: 'warn',
            rev: prev.rev + 1,
          };
        }
        if (nextStep === 2) {
          return {
            ...prev,
            step: 2,
            parentT2State: 'Called fork()',
            childState: 'Alive (ONLY Thread 2 cloned; Thread 1 vanished!)',
            childLockState: 'POISONED (LOCKED forever in COW RAM)',
            message: 'Step 2: Thread 2 calls fork(). POSIX clones ONLY Thread 2. Thread 1 does NOT exist in Child, so Child inherits malloc_arena_lock = LOCKED forever!',
            tone: 'danger',
            rev: prev.rev + 1,
          };
        }
        return {
          ...prev,
          step: 3,
          parentT1Lock: 'UNLOCKED in Parent only (COW private)',
          childState: 'DEADLOCKED at 0% CPU inside printf()/malloc()',
          childLockState: 'WAITING ON GHOST THREAD 1 FOREVER',
          message: 'Step 3: Child calls printf()/malloc() before execve() and hangs forever waiting for Thread 1 to unlock its private COW copy.',
          tone: 'danger',
          rev: prev.rev + 1,
        };
      }

      if (prev.strategy === 'pthread-atfork') {
        if (nextStep === 1) {
          return {
            ...prev,
            step: 1,
            parentT1Lock: 'HELD by Thread 1 (libssl_lock -> malloc_lock)',
            parentT2State: 'Called fork() -> running prepare() handler',
            message: 'Step 1: Thread 2 enters pthread_atfork prepare(). It tries to lock malloc_lock THEN libssl_lock.',
            tone: 'warn',
            rev: prev.rev + 1,
          };
        }
        if (nextStep === 2) {
          return {
            ...prev,
            step: 2,
            parentT1Lock: 'ABBA DEADLOCK in Parent!',
            parentT2State: 'Blocked waiting for Thread 1',
            childState: 'Never even reached fork() syscall',
            childLockState: 'Global lock-order inversion',
            message: 'Step 2: ABBA Deadlock! Thread 1 holds libssl_lock and wants malloc_lock; Thread 2 (atfork prepare) holds malloc_lock and wants libssl_lock. Both freeze!',
            tone: 'danger',
            rev: prev.rev + 1,
          };
        }
        return {
          ...prev,
          step: 3,
          message: 'Takeaway: pthread_atfork() cannot know lock ordering across third-party libs (OpenSSL, allocators, logging SDKs) and is unfixable in general.',
          tone: 'danger',
          rev: prev.rev + 1,
        };
      }

      // posix-spawn
      if (nextStep === 1) {
        return {
          ...prev,
          step: 1,
          parentT1Lock: 'HELD by Thread 1 (inside malloc)',
          parentT2State: 'Calling posix_spawn("/usr/bin/helper", ...)',
          message: 'Step 1: Thread 1 holds malloc_lock while Thread 2 invokes posix_spawn() with file_actions.',
          tone: 'ok',
          rev: prev.rev + 1,
        };
      }
      if (nextStep === 2) {
        return {
          ...prev,
          step: 2,
          parentT2State: 'Kernel clone(CLONE_VM | CLONE_VFORK) + execve()',
          childState: 'Runs ONLY kernel FD actions -> immediate execve()',
          childLockState: 'NO user-space locks touched!',
          message: 'Step 2: posix_spawn() never runs arbitrary user C/heap/stdio code in the pre-exec child address space — zero lock poisoning.',
          tone: 'ok',
          rev: prev.rev + 1,
        };
      }
      return {
        ...prev,
        step: 3,
        parentT1Lock: 'UNLOCKED normally',
        childState: 'Running clean new ELF image (/usr/bin/helper)',
        childLockState: 'Fresh heap & fresh locks',
        message: 'Step 3: Parent keeps running smoothly; helper executes cleanly with zero risk of poisoned locks.',
        tone: 'ok',
        rev: prev.rev + 1,
      };
    });
  };

  /* --- FFI Handlers --- */
  const handleFfiNext = () => {
    setFfi((prev) => {
      const nextStep = Math.min(3, prev.step + 1);
      if (prev.scenario === 'safe-opaque') {
        if (nextStep === 1) {
          return {
            ...prev,
            step: 1,
            rustHeapObj: 'leaked-to-c-raw',
            cPointer: '0x6000_0400 (opaque Engine*)',
            abiBoundary: 'engine_new() -> Box::into_raw(Box::new(Engine))',
            message: 'Step 1: Rust allocates Engine on Rust heap and transfers unique ownership to C via Box::into_raw(). Rust destructor will NOT run automatically.',
            tone: 'ok',
            rev: prev.rev + 1,
          };
        }
        if (nextStep === 2) {
          return {
            ...prev,
            step: 2,
            abiBoundary: 'engine_step(ptr, #[repr(C)] Config) -> catch_unwind',
            message: 'Step 2: C passes opaque pointer + #[repr(C)] struct. Rust validates non-null pointer, borrows &mut Engine, and wraps body in catch_unwind to prevent panic unwinding across extern "C".',
            tone: 'ok',
            rev: prev.rev + 1,
          };
        }
        return {
          ...prev,
          step: 3,
          rustHeapObj: 'freed',
          cPointer: 'NULL (invalidated by caller)',
          abiBoundary: 'engine_free(ptr) -> drop(Box::from_raw(ptr))',
          message: 'Step 3: C returns ownership to Rust via engine_free(). Rust reclaims Box::from_raw(ptr) on the SAME allocator that created it — zero leak, zero UB.',
          tone: 'ok',
          rev: prev.rev + 1,
        };
      }

      if (prev.scenario === 'panic-unwind') {
        if (nextStep === 1) {
          return {
            ...prev,
            step: 1,
            rustHeapObj: 'leaked-to-c-raw',
            cPointer: '0x6000_0400',
            abiBoundary: 'C calls extern "C" fn engine_step(ptr)',
            message: 'Step 1: C caller invokes Rust extern "C" function without panic = "abort" or catch_unwind.',
            tone: 'warn',
            rev: prev.rev + 1,
          };
        }
        if (nextStep === 2) {
          return {
            ...prev,
            step: 2,
            rustHeapObj: 'corrupted-ub',
            abiBoundary: 'Rust panics! Stack unwinder hits extern "C" frame!',
            message: 'Step 2: Rust hits unwrap() panic and starts DWARF stack unwinding out of an extern "C" frame!',
            tone: 'danger',
            rev: prev.rev + 1,
          };
        }
        return {
          ...prev,
          step: 3,
          abiBoundary: 'ABORT (Rust 1.81+) or Undefined Behavior (older Rust / C stack corruption)',
          message: 'Step 3: Unwinding across extern "C" is Undefined Behavior (Rust 1.81+ enforces nounwind abort; use catch_unwind + integer error code, or extern "C-unwind" for C++ interop).',
          tone: 'danger',
          rev: prev.rev + 1,
        };
      }

      if (prev.scenario === 'double-free') {
        if (nextStep === 1) {
          return {
            ...prev,
            step: 1,
            rustHeapObj: 'owned-by-rust',
            cPointer: '0x6000_0400 (borrowed)',
            abiBoundary: 'engine_free_buggy(ptr) uses Box::from_raw(ptr)',
            message: 'Step 1: Buggy Rust FFI wrapper calls Box::from_raw(ptr) on a pointer C still holds, OR C calls free(ptr) directly instead of engine_free(ptr)!',
            tone: 'warn',
            rev: prev.rev + 1,
          };
        }
        if (nextStep === 2) {
          return {
            ...prev,
            step: 2,
            rustHeapObj: 'freed',
            cPointer: '0x6000_0400 (DANGLING!)',
            abiBoundary: 'Rust dropped Engine, allocator mismatches if jemalloc/mimalloc used',
            message: 'Step 2: Memory is freed once (or corrupted across mismatched Rust global_allocator vs system libc free()).',
            tone: 'danger',
            rev: prev.rev + 1,
          };
        }
        return {
          ...prev,
          step: 3,
          rustHeapObj: 'corrupted-ub',
          abiBoundary: 'DOUBLE FREE / USE-AFTER-FREE (SIGABRT or silent heap exploit)',
          message: 'Step 3: Second owner frees or dereferences 0x6000_0400 -> allocator freelist corruption! Rule: only the allocator that allocated an object may free it.',
          tone: 'danger',
          rev: prev.rev + 1,
        };
      }

      // missing-repr-c
      if (nextStep === 1) {
        return {
          ...prev,
          step: 1,
          rustHeapObj: 'owned-by-rust',
          cPointer: 'struct Config { uint8_t flag; uint64_t limit; }',
          abiBoundary: 'C lays out: flag @ +0, 7B pad, limit @ +8 (16 bytes)',
          message: 'Step 1: C compiler follows System V / target ABI in declaration order: flag at offset 0, limit at offset 8.',
          tone: 'warn',
          rev: prev.rev + 1,
        };
      }
      if (nextStep === 2) {
        return {
          ...prev,
          step: 2,
          rustHeapObj: 'corrupted-ub',
          abiBoundary: 'Rust #[repr(Rust)] REORDERS fields: limit @ +0, flag @ +8!',
          message: 'Step 2: Without #[repr(C)], rustc reorders fields by alignment/size! Rust reads C’s flag+padding bytes as a garbage u64 limit.',
          tone: 'danger',
          rev: prev.rev + 1,
        };
      }
      return {
        ...prev,
        step: 3,
        abiBoundary: 'SILENT CORRUPTION — Fix: add #[repr(C)] + cbindgen/bindgen checks',
        message: 'Step 3: Fix by annotating every FFI struct/enum with #[repr(C)] (or #[repr(u8)] etc.) and generating headers with cbindgen or bindings with bindgen.',
        tone: 'danger',
        rev: prev.rev + 1,
      };
    });
  };

  const activeTone = mode === 'condvar' ? cv.tone : mode === 'mtfork' ? fk.tone : ffi.tone;
  const activeMessage = mode === 'condvar' ? cv.message : mode === 'mtfork' ? fk.message : ffi.message;

  const bannerClass =
    activeTone === 'ok'
      ? 'lab-banner--ok'
      : activeTone === 'danger'
      ? 'lab-banner--danger'
      : activeTone === 'warn'
      ? 'lab-banner--warn'
      : '';

  return (
    <CustomLab
      title="Systems Concurrency Lab: Condvars, Multithreaded fork() & C/Rust FFI"
      badge="3 Interactive Probes"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`step-btn ${mode === 'condvar' ? 'primary' : ''}`}
            onClick={() => setMode('condvar')}
          >
            <Lock size={13} /> Condvar Wakeups
          </button>
          <button
            type="button"
            className={`step-btn ${mode === 'mtfork' ? 'primary' : ''}`}
            onClick={() => setMode('mtfork')}
          >
            <GitFork size={13} /> MT fork() Trap
          </button>
          <button
            type="button"
            className={`step-btn ${mode === 'ffi' ? 'primary' : ''}`}
            onClick={() => setMode('ffi')}
          >
            <ArrowLeftRight size={13} /> C ↔ Rust FFI
          </button>
        </div>
      }
    >
      <div ref={rootRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.82rem' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
            {activeTone === 'danger' ? (
              <AlertTriangle size={16} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
            ) : activeTone === 'ok' ? (
              <ShieldCheck size={16} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
            ) : (
              <Cpu size={16} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
            )}
            <span>{activeMessage}</span>
          </div>
        </div>

        {mode === 'condvar' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
            <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 650, color: 'var(--text-muted)' }}>
                Predicate Guard:
              </span>
              <button
                type="button"
                className={`step-btn ${cv.guardMode === 'if' ? 'primary' : ''}`}
                onClick={() => setCv(initialCondvar('if'))}
              >
                Buggy: if (empty)
              </button>
              <button
                type="button"
                className={`step-btn ${cv.guardMode === 'while' ? 'primary' : ''}`}
                onClick={() => setCv(initialCondvar('while'))}
              >
                Invariant: while (empty)
              </button>
              <span style={{ flex: 1 }} />
              <button type="button" className="step-btn" onClick={handleProducerPushAndSignal}>
                1. Producer: push + signal
              </button>
              <button type="button" className="step-btn" onClick={handleStealBeforeResume}>
                2a. Fast Consumer Steals!
              </button>
              <button type="button" className="step-btn" onClick={handleSpuriousWakeup}>
                2b. Spurious Wakeup
              </button>
              <button type="button" className="step-btn primary" onClick={handleConsumerResume}>
                3. Resume Consumer 1
              </button>
              <button type="button" className="step-btn" onClick={() => setCv(initialCondvar(cv.guardMode))}>
                <RotateCcw size={13} /> Reset
              </button>
            </div>

            <div className="lab-grid-2">
              <div className="panel-box" data-lab-pulse={cv.queue.length > 0 ? 'active' : 'idle'}>
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  Shared Work Queue &amp; pthread_mutex_t mu
                </div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>Guard in Consumer 1</span>
                    <code className="mono" style={{ color: cv.guardMode === 'while' ? 'var(--ok)' : 'var(--danger)' }}>
                      {cv.guardMode === 'while' ? 'while (queue_empty())' : 'if (queue_empty())'}
                    </code>
                  </div>
                  <div className="kv-row">
                    <span>Queue Contents</span>
                    <strong className="mono">
                      {cv.queue.length === 0 ? '[ EMPTY ]' : `[ ${cv.queue.join(', ')} ]`}
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Mutex Owner</span>
                    <span className="mono">{cv.mutexLockedBy ?? 'UNLOCKED'}</span>
                  </div>
                </div>
              </div>

              <div className="panel-box" data-lab-pulse={cv.consumerStatus === 'crashed' ? 'active' : 'idle'}>
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  Consumer 1 Execution State
                </div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>Thread State</span>
                    <strong
                      className="mono"
                      style={{
                        color:
                          cv.consumerStatus === 'crashed'
                            ? 'var(--danger)'
                            : cv.consumerStatus === 'consumed'
                            ? 'var(--ok)'
                            : 'var(--accent)',
                      }}
                    >
                      {cv.consumerStatus.toUpperCase()}
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Stolen Wakeup?</span>
                    <span className="mono">{cv.thiefActive ? 'YES (Thread 2 drained queue)' : 'No'}</span>
                  </div>
                  <div className="kv-row">
                    <span>Mesa Semantics Rule</span>
                    <span style={{ color: 'var(--text-secondary)', textAlign: 'right' }}>
                      Signal is a hint, not a guarantee
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {mode === 'mtfork' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
            <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <button
                type="button"
                className={`step-btn ${fk.strategy === 'naive-fork' ? 'primary' : ''}`}
                onClick={() => setFk(initialFork('naive-fork'))}
              >
                Naive fork()
              </button>
              <button
                type="button"
                className={`step-btn ${fk.strategy === 'pthread-atfork' ? 'primary' : ''}`}
                onClick={() => setFk(initialFork('pthread-atfork'))}
              >
                pthread_atfork()
              </button>
              <button
                type="button"
                className={`step-btn ${fk.strategy === 'posix-spawn' ? 'primary' : ''}`}
                onClick={() => setFk(initialFork('posix-spawn'))}
              >
                posix_spawn()
              </button>
              <span style={{ flex: 1 }} />
              <button type="button" className="step-btn primary" disabled={fk.step >= 3} onClick={handleForkNext}>
                Advance Step ({fk.step}/3)
              </button>
              <button type="button" className="step-btn" onClick={() => setFk(initialFork(fk.strategy))}>
                <RotateCcw size={13} /> Reset
              </button>
            </div>

            <div className="lab-grid-2">
              <div className="panel-box" data-lab-pulse="active">
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  Parent Process (PID 4100 · Multi-Threaded)
                </div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>Thread 1 / Lock State</span>
                    <span className="mono">{fk.parentT1Lock}</span>
                  </div>
                  <div className="kv-row">
                    <span>Thread 2 (Spawner)</span>
                    <span className="mono">{fk.parentT2State}</span>
                  </div>
                </div>
              </div>

              <div className="panel-box" data-lab-pulse="active">
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  Child Process (PID 4101 · Single-Threaded)
                </div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>Child Execution</span>
                    <span className="mono">{fk.childState}</span>
                  </div>
                  <div className="kv-row">
                    <span>Inherited Heap/Lib Locks</span>
                    <span className="mono">{fk.childLockState}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {mode === 'ffi' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
            <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <button
                type="button"
                className={`step-btn ${ffi.scenario === 'safe-opaque' ? 'primary' : ''}`}
                onClick={() => setFfi(initialFfi('safe-opaque'))}
              >
                Safe Opaque Handle
              </button>
              <button
                type="button"
                className={`step-btn ${ffi.scenario === 'panic-unwind' ? 'primary' : ''}`}
                onClick={() => setFfi(initialFfi('panic-unwind'))}
              >
                Panic Across FFI
              </button>
              <button
                type="button"
                className={`step-btn ${ffi.scenario === 'double-free' ? 'primary' : ''}`}
                onClick={() => setFfi(initialFfi('double-free'))}
              >
                Mismatched Free
              </button>
              <button
                type="button"
                className={`step-btn ${ffi.scenario === 'missing-repr-c' ? 'primary' : ''}`}
                onClick={() => setFfi(initialFfi('missing-repr-c'))}
              >
                Missing #[repr(C)]
              </button>
              <span style={{ flex: 1 }} />
              <button type="button" className="step-btn primary" disabled={ffi.step >= 3} onClick={handleFfiNext}>
                Advance Step ({ffi.step}/3)
              </button>
              <button type="button" className="step-btn" onClick={() => setFfi(initialFfi(ffi.scenario))}>
                <RotateCcw size={13} /> Reset
              </button>
            </div>

            <div className="lab-grid-2">
              <div className="panel-box" data-lab-pulse="active">
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  Rust Side (Allocator &amp; Ownership)
                </div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>Heap Object State</span>
                    <strong className="mono">{ffi.rustHeapObj}</strong>
                  </div>
                  <div className="kv-row">
                    <span>ABI Boundary Action</span>
                    <span className="mono" style={{ textAlign: 'right' }}>{ffi.abiBoundary}</span>
                  </div>
                </div>
              </div>

              <div className="panel-box" data-lab-pulse="active">
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  C Caller Side (Opaque Handle / Struct)
                </div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>C Handle / Struct View</span>
                    <strong className="mono" style={{ textAlign: 'right' }}>{ffi.cPointer}</strong>
                  </div>
                  <div className="kv-row">
                    <span>Invariant</span>
                    <span style={{ color: 'var(--text-secondary)', textAlign: 'right' }}>
                      One owner, same allocator frees, nounwind boundary
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </CustomLab>
  );
}
