import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Lock,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type ScenarioId = 'poll-waker' | 'pin-hazard' | 'select-cancel';

interface ScenarioMeta {
  id: ScenarioId;
  label: string;
  stepLabels: [string, string, string, string];
}

const SCENARIOS: Record<ScenarioId, ScenarioMeta> = {
  'poll-waker': {
    id: 'poll-waker',
    label: '1. Poll & Waker',
    stepLabels: ['Start Enum', 'Poll → Pending', 'Waker::wake()', 'Poll → Ready'],
  },
  'pin-hazard': {
    id: 'pin-hazard',
    label: '2. Pin & !Unpin',
    stepLabels: ['Alloc @ 0x1000', 'Self-Ref Set', 'Attempt Move', 'Resume Poll'],
  },
  'select-cancel': {
    id: 'select-cancel',
    label: '3. select! Cancel',
    stepLabels: ['Enter select!', 'Partial Read 9B', 'Timer Drops A', 'Iter 2 Resumes'],
  },
};

export function AsyncStateMachineLab() {
  const { reducedMotion } = useSlidePlayback();
  const [scenario, setScenario] = useState<ScenarioId>('poll-waker');
  const [step, setStep] = useState<number>(0); // Initialize at Step 0 for POE
  const [pinEnforced, setPinEnforced] = useState<boolean>(true);
  const [cancelSafe, setCancelSafe] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement>(null);

  const switchScenario = (next: ScenarioId) => {
    setScenario(next);
    setStep(0);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.asm-anim-target',
        { scale: 0.96, opacity: 0.72 },
        { scale: 1, opacity: 1, duration: 0.24, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [scenario, step, pinEnforced, cancelSafe, reducedMotion] }
  );

  const meta = SCENARIOS[scenario];

  // Derived state per scenario and step
  const isPinFault = scenario === 'pin-hazard' && !pinEnforced && step >= 2;
  const isCancelFault = scenario === 'select-cancel' && !cancelSafe && step >= 2;
  const isSuccessEnd =
    (scenario === 'poll-waker' && step === 3) ||
    (scenario === 'pin-hazard' && pinEnforced && step === 3) ||
    (scenario === 'select-cancel' && cancelSafe && step === 3);

  const bannerTone =
    isPinFault || isCancelFault
      ? 'lab-banner--danger'
      : isSuccessEnd
      ? 'lab-banner--ok'
      : scenario === 'poll-waker' && step === 1
      ? 'lab-banner--warn'
      : '';

  const explanation = (() => {
    if (scenario === 'poll-waker') {
      if (step === 0) {
        return 'Step 0 (POE Predict): Calling an async fn returns a zero-allocation stackless enum (State::Start, 128 B). Predict what happens on the first poll() if socket fd=7 returns EAGAIN: how does the worker thread avoid blocking while remembering which task to resume? Click Next to observe.';
      }
      if (step === 1) {
        return 'Worker calls poll(Pin<&mut F>, cx). Socket fd=7 returns EAGAIN; Future transitions to WaitRead { fd: 7, buf }, stores Waker(task=42) in epoll, and returns Poll::Pending. The OS thread is freed immediately.';
      }
      if (step === 2) {
        return 'Kernel signals fd=7 readable. The I/O reactor invokes waker.wake(), pushing task=42 back onto the executor’s ready queue—without allocating or unwinding any stack.';
      }
      return 'Worker polls task=42 again; switch jumps straight to the WaitRead arm, reads 48 B into buf, transitions to State::Done, and returns Poll::Ready(Ok(48)).';
    }
    if (scenario === 'pin-hazard') {
      if (step === 0) {
        return 'Step 0 (POE Predict): Coroutine frame F sits at 0x1000 with inline buf: [u8; 64] at 0x1008. After Step 1 creates a self-pointer (&buf = 0x1008) inside F, predict what breaks if std::mem::swap moves F to 0x2000 without Pin<!Unpin>. Click Next to observe.';
      }
      if (step === 1) {
        return 'First poll() creates a borrow across the .await point: slice_ptr records 0x1008 (pointing inside F’s own struct at 0x1000). F is now self-referential.';
      }
      if (step === 2) {
        if (pinEnforced) {
          return 'Pin<&mut F> + !Unpin blocks std::mem::swap(&mut f1, &mut f2) at compile time! Because F cannot yield &mut F, its address remains pinned at 0x1000.';
        }
        return 'Without Pin/!Unpin, mem::swap bitwise-copies F from 0x1000 → 0x2000! Notice slice_ptr inside the moved struct STILL holds stale address 0x1008.';
      }
      if (pinEnforced) {
        return 'Next poll() dereferences slice_ptr (0x1008), which cleanly points into F’s valid buf at 0x1000 + 8. Memory safety preserved with zero runtime overhead.';
      }
      return 'UB / Use-After-Move! poll() reads slice_ptr = 0x1008, which now points into whatever overwrote 0x1000 (another frame’s bytes or freed stack)!';
    }
    // select-cancel
    if (step === 0) {
      return 'Step 0 (POE Predict): Iteration 1 enters tokio::select!, racing Branch A (read_line) against Branch B (sleep 50ms). If 9 bytes (`{"id":99,`) arrive before the 50ms timer expires, predict what happens to those 9 bytes when Branch B wins. Click Next to observe.';
    }
    if (step === 1) {
      return '9 bytes arrive on the TCP stream (`{"id":99,`) with no trailing newline `\\n`. Branch A buffers those 9 B and returns Poll::Pending waiting for the rest of the line.';
    }
    if (step === 2) {
      if (cancelSafe) {
        return '50ms timer wins! select! drops Branch A’s read_line future—but because persistent_buf lives OUTSIDE the dropped future (or future is tokio::pin! reused), the 9 B stay intact.';
      }
      return '50ms timer wins! select! drops Branch A’s future immediately. Because local_buf lived INSIDE the dropped future, those 9 buffered bytes (`{"id":99,`) vanish permanently!';
    }
    if (cancelSafe) {
      return 'Iteration 2 reads `"ok":true}\\n` and appends to persistent_buf, assembling complete valid JSON `{"id":99,"ok":true}`.';
    }
    return 'Corrupted Stream! Iteration 2 recreates a fresh read_line future and receives only `"ok":true}\\n`—missing the opening brace and `"id":99,`!';
  })();

  // SVG rendering per scenario
  const renderDiagram = () => {
    if (scenario === 'poll-waker') {
      const states = [
        { id: 'Start', sub: 'unpolled (128 B)', active: step === 0, x: 24 },
        { id: 'WaitRead', sub: 'fd=7 · Waker(42)', active: step === 1 || step === 2, x: 296 },
        { id: 'Done', sub: 'Ready(Ok(48))', active: step === 3, x: 568 },
      ];
      return (
        <svg
          viewBox="0 0 820 198"
          style={{ width: '100%', height: 'auto', display: 'block', maxHeight: 198 }}
          role="img"
          aria-label="Stackless Future state-machine transitions and Waker epoll wakeup cycle"
        >
          <defs>
            <marker id="asm-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
            </marker>
            <marker id="asm-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
            </marker>
          </defs>

          {/* Top bar: State Machine Enum */}
          <rect x="12" y="8" width="796" height="92" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
          <text x="26" y="25" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            STACKLESS FUTURE ENUM (sizeof = 128 B · 0 heap allocations)
          </text>

          {states.map((st) => (
            <g key={st.id} transform={`translate(${st.x}, 34)`} className={st.active ? 'asm-anim-target' : ''}>
              <rect
                x="0"
                y="0"
                width="224"
                height="54"
                rx="8"
                fill={
                  st.active
                    ? step === 3
                      ? 'var(--ok-soft)'
                      : step === 1
                      ? 'var(--warn-soft)'
                      : 'var(--accent-soft)'
                    : 'var(--bg-subtle)'
                }
                stroke={
                  st.active
                    ? step === 3
                      ? 'var(--ok)'
                      : step === 1
                      ? 'var(--warn)'
                      : 'var(--accent)'
                    : 'var(--border)'
                }
                strokeWidth={st.active ? '2' : '1.2'}
              />
              <text x="112" y="23" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                State::{st.id}
              </text>
              <text x="112" y="42" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                {st.sub}
              </text>
            </g>
          ))}

          {/* Transition arrows */}
          <line
            x1="248"
            y1="61"
            x2="292"
            y2="61"
            stroke={step >= 1 ? 'var(--accent)' : 'var(--border-strong)'}
            strokeWidth="2"
            markerEnd="url(#asm-arr)"
          />
          <line
            x1="520"
            y1="61"
            x2="564"
            y2="61"
            stroke={step >= 3 ? 'var(--ok)' : 'var(--border-strong)'}
            strokeWidth="2"
            markerEnd={step >= 3 ? 'url(#asm-arr-ok)' : 'url(#asm-arr)'}
          />

          {/* Bottom row: Executor Worker + Reactor */}
          <rect
            x="12"
            y="114"
            width="386"
            height="74"
            rx="9"
            fill={step === 1 ? 'var(--ok-soft)' : 'var(--bg-elevated)'}
            stroke={step === 1 || step === 3 ? 'var(--accent)' : 'var(--border-strong)'}
            strokeWidth="1.5"
          />
          <text x="26" y="135" fontSize="11" fontWeight="700" fill="var(--accent)">
            Executor OS Worker Thread (M0)
          </text>
          <text x="26" y="154" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
            {step === 0 && 'Ready Queue: [Task 42] · M0 about to poll'}
            {step === 1 && 'poll() → Pending! M0 runs Task 43 (NOT blocked)'}
            {step === 2 && 'Ready Queue receives Task 42 from Waker'}
            {step === 3 && 'M0 resumes Task 42 → Poll::Ready(Ok(48)) ✓'}
          </text>
          <text x="26" y="174" fontSize="9.5" fill="var(--text-muted)">
            {step === 1 ? 'Zero thread parking or OS context switch' : 'Multiplexes 10,000+ futures per OS core'}
          </text>

          <rect
            x="422"
            y="114"
            width="386"
            height="74"
            rx="9"
            fill={step === 2 ? 'var(--teal-soft)' : 'var(--bg-elevated)'}
            stroke={step === 2 ? 'var(--teal)' : 'var(--border-strong)'}
            strokeWidth="1.5"
          />
          <text x="436" y="135" fontSize="11" fontWeight="700" fill="var(--teal)">
            I/O Reactor (epoll / kqueue / io_uring)
          </text>
          <text x="436" y="154" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
            {step === 0 && 'epoll_fd: watching active sockets'}
            {step === 1 && 'Registered: fd=7 → Waker(task=42)'}
            {step === 2 && 'fd=7 READABLE → calls waker.wake()!'}
            {step === 3 && 'Event consumed · task=42 completed'}
          </text>
          <text x="436" y="174" fontSize="9.5" fill="var(--text-muted)">
            {step === 2 ? 'Non-blocking readiness edge wakes exact task' : 'Reactor notifies executor only on readiness'}
          </text>
        </svg>
      );
    }

    if (scenario === 'pin-hazard') {
      const moved = !pinEnforced && step >= 2;
      return (
        <svg
          viewBox="0 0 820 198"
          style={{ width: '100%', height: 'auto', display: 'block', maxHeight: 198 }}
          role="img"
          aria-label="Self-referential coroutine frame at 0x1000 versus bitwise move to 0x2000 causing stale self-pointer when Unpin"
        >
          <defs>
            <marker id="pin-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
            </marker>
            <marker id="pin-arr-bad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
            </marker>
          </defs>

          {/* Slot 0x1000 */}
          <rect
            x="16"
            y="14"
            width="368"
            height="170"
            rx="10"
            fill={moved ? 'var(--danger-soft)' : 'var(--bg-elevated)'}
            stroke={moved ? 'var(--danger)' : pinEnforced && step >= 2 ? 'var(--ok)' : 'var(--accent)'}
            strokeWidth="1.8"
          />
          <text x="32" y="36" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill={moved ? 'var(--danger)' : 'var(--accent)'}>
            {moved ? '0x1000: OVERWRITTEN BY f2 (GARBAGE!)' : '0x1000: Coroutine Frame f1 (Pinned)'}
          </text>

          <rect x="32" y="50" width="336" height="40" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
          <text x="44" y="67" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            0x1000: state = {moved ? 'f2.Start (unrelated)' : step >= 1 ? 'WaitRead' : 'Start'}
          </text>
          <text x="44" y="83" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            0x1004: slice_ptr = {moved ? '0xDEAD (overwritten)' : step >= 1 ? '0x1008 → points to buf' : 'NULL'}
          </text>

          <rect
            x="32"
            y="102"
            width="336"
            height="64"
            rx="6"
            fill={moved ? 'var(--danger-soft)' : step >= 1 ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
            stroke={moved ? 'var(--danger)' : step >= 1 ? 'var(--ok-border)' : 'var(--border)'}
          />
          <text x="44" y="124" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            0x1008: buf[0..64]
          </text>
          <text x="44" y="144" fontSize="9.8" fontFamily="var(--font-mono)" fill={moved ? 'var(--danger)' : 'var(--text-secondary)'}>
            {moved ? 'Now holds f2 bytes / uninitialized stack!' : 'Live payload bytes owned by f1'}
          </text>

          {/* Self-arrow inside 0x1000 when valid */}
          {!moved && step >= 1 && (
            <path
              d="M 328 78 C 362 78, 362 128, 332 128"
              fill="none"
              stroke="var(--ok)"
              strokeWidth="2"
              markerEnd="url(#pin-arr)"
            />
          )}

          {/* Slot 0x2000 */}
          <rect
            x="436"
            y="14"
            width="368"
            height="170"
            rx="10"
            fill={moved ? 'var(--bg-elevated)' : 'var(--bg-subtle)'}
            stroke={moved ? 'var(--danger)' : pinEnforced && step >= 2 ? 'var(--ok)' : 'var(--border)'}
            strokeWidth={moved ? '1.8' : '1.3'}
            strokeDasharray={moved ? undefined : '5 3'}
          />
          <text x="452" y="36" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill={moved ? 'var(--danger)' : 'var(--text-muted)'}>
            {moved ? '0x2000: Moved Frame f1 (DANGLING!)' : '0x2000: Destination Slot f2'}
          </text>

          {moved ? (
            <>
              <rect x="452" y="50" width="336" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
              <text x="464" y="68" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                0x2000: state = WaitRead
              </text>
              <text x="464" y="85" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                0x2004: slice_ptr = 0x1008  ← STALE!
              </text>

              <rect x="452" y="106" width="336" height="58" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
              <text x="464" y="128" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                0x2008: f1.buf (valid bytes sit HERE)
              </text>
              <text x="464" y="148" fontSize="9.5" fill="var(--text-muted)">
                Bitwise memcpy moved buf to 0x2008, not slice_ptr!
              </text>

              {/* Dangling pointer back across to 0x1008 */}
              <path
                d="M 452 80 L 372 130"
                fill="none"
                stroke="var(--danger)"
                strokeWidth="2.4"
                strokeDasharray="5 3"
                markerEnd="url(#pin-arr-bad)"
              />
            </>
          ) : (
            <text x="620" y="106" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill={pinEnforced && step >= 2 ? 'var(--ok)' : 'var(--text-muted)'}>
              {pinEnforced && step >= 2
                ? 'Compiler REJECTS mem::swap (F: !Unpin) ✓'
                : 'Awaiting move / swap test...'}
            </text>
          )}
        </svg>
      );
    }

    // select-cancel
    const branchADropped = step >= 2;
    const bytesLost = !cancelSafe && step >= 2;
    return (
      <svg
        viewBox="0 0 820 198"
        style={{ width: '100%', height: 'auto', display: 'block', maxHeight: 198 }}
        role="img"
        aria-label="tokio::select! cancellation race dropping a partial socket read future versus external buffer preservation"
      >
        {/* TCP Socket Stream */}
        <rect x="12" y="10" width="796" height="44" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
        <text x="26" y="36" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
          TCP Stream:
        </text>
        <rect x="124" y="19" width="160" height="26" rx="5" fill={step >= 1 ? 'var(--accent-soft)' : 'var(--bg-elevated)'} stroke="var(--accent-border)" />
        <text x="204" y="36" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
          pkt 1: {'{"id":99,'}
        </text>
        <rect x="294" y="19" width="160" height="26" rx="5" fill={step === 3 ? 'var(--teal-soft)' : 'var(--bg-elevated)'} stroke="var(--teal-border)" />
        <text x="374" y="36" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
          pkt 2: {'"ok":true}\\n'}
        </text>
        <text x="474" y="36" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
          {step === 0 && '→ awaiting read'}
          {step === 1 && '→ pkt 1 drained into Branch A'}
          {step === 2 && (bytesLost ? '→ pkt 1 LOST on future drop!' : '→ pkt 1 kept in persistent_buf')}
          {step === 3 && (bytesLost ? '→ PARSE FAIL: missing {"id":99,' : '→ {"id":99,"ok":true} VALID ✓')}
        </text>

        {/* Branch A */}
        <rect
          x="12"
          y="68"
          width="388"
          height="120"
          rx="9"
          fill={bytesLost ? 'var(--danger-soft)' : branchADropped ? 'var(--ok-soft)' : 'var(--bg-elevated)'}
          stroke={bytesLost ? 'var(--danger)' : branchADropped ? 'var(--ok)' : 'var(--accent)'}
          strokeWidth="1.7"
        />
        <text x="26" y="88" fontSize="11" fontWeight="700" fill={bytesLost ? 'var(--danger)' : 'var(--accent)'}>
          Branch A: {cancelSafe ? 'reader.read_line(&mut persistent_buf)' : 'async { read_into_local_buf() }'}
        </text>
        <rect x="26" y="100" width="360" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
        <text x="38" y="119" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={bytesLost ? 'var(--danger)' : 'var(--text)'}>
          {step === 0 && 'buf = "" (Pending)'}
          {step === 1 && 'buf = "{\\"id\\":99," (waiting for \\n)'}
          {step === 2 && (bytesLost ? 'DROPPED! local_buf freed → ""' : 'future dropped, persistent_buf = "{\\"id\\":99,"')}
          {step === 3 && (bytesLost ? 'Iter 2 sees ONLY "\\"ok\\":true}\\n" ✗' : 'Iter 2 = "{\\"id\\":99,\\"ok\\":true}\\n" ✓')}
        </text>
        <text x="38" y="136" fontSize="9.3" fill="var(--text-muted)">
          {cancelSafe ? 'Buffer state outlives the select! cancellation' : 'State owned inside future dies when branch loses'}
        </text>
        <text x="26" y="172" fontSize="9.5" fontWeight="650" fontFamily="var(--font-mono)" fill={bytesLost ? 'var(--danger)' : 'var(--ok)'}>
          {branchADropped ? (bytesLost ? 'STATUS: CANCEL-UNSAFE DATA LOSS' : 'STATUS: CANCEL-SAFE PRESERVED') : 'STATUS: POLLING'}
        </text>

        {/* Branch B */}
        <rect
          x="420"
          y="68"
          width="388"
          height="120"
          rx="9"
          fill={step === 2 ? 'var(--warn-soft)' : 'var(--bg-elevated)'}
          stroke={step === 2 ? 'var(--warn)' : 'var(--border-strong)'}
          strokeWidth="1.5"
        />
        <text x="434" y="88" fontSize="11" fontWeight="700" fill="var(--warn)">
          Branch B: tokio::time::sleep(50ms)
        </text>
        <text x="434" y="116" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
          {step === 0 && 'Timer armed: 50ms remaining'}
          {step === 1 && 'Timer armed: 12ms remaining (Pending)'}
          {step === 2 && 'WINNER! Timer expires → select! drops Branch A'}
          {step === 3 && 'Timer re-armed for next loop iteration'}
        </text>
        <text x="434" y="148" fontSize="9.5" fill="var(--text-muted)">
          select! always drops losing futures immediately via Drop::drop().
        </text>
      </svg>
    );
  };

  return (
    <CustomLab
      title="Interactive Stackless Future, Pin & Cancellation Simulator"
      badge="State Machine · Pin · select!"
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
            {step + 1} / {meta.stepLabels.length}
          </span>
          <button
            type="button"
            className="step-btn primary"
            disabled={step === meta.stepLabels.length - 1}
            onClick={() => setStep((s) => Math.min(meta.stepLabels.length - 1, s + 1))}
          >
            Next <ChevronRight size={14} />
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => setStep(0)}
            title="Reset to Step 0"
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        {/* Scenario Switcher + Mode-Specific Safety Toggle */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.5rem',
          }}
        >
          <div className="step-pills" role="group" aria-label="Simulator Scenario">
            {(Object.keys(SCENARIOS) as ScenarioId[]).map((id) => (
              <button
                key={id}
                type="button"
                className={`step-pill ${scenario === id ? 'active' : ''}`}
                onClick={() => switchScenario(id)}
              >
                {SCENARIOS[id].label}
              </button>
            ))}
          </div>

          {scenario === 'pin-hazard' && (
            <div className="prim-controls" role="group" aria-label="Pin Enforcement">
              <button
                type="button"
                className={`step-btn ${pinEnforced ? 'active' : ''}`}
                onClick={() => {
                  setPinEnforced(true);
                  setStep(0);
                }}
              >
                <Lock size={13} /> Pin&lt;&amp;mut F&gt; (!Unpin)
              </button>
              <button
                type="button"
                className={`step-btn ${!pinEnforced ? 'danger-active' : ''}`}
                onClick={() => {
                  setPinEnforced(false);
                  setStep(0);
                }}
              >
                <ShieldAlert size={13} /> Unchecked Move (UB)
              </button>
            </div>
          )}

          {scenario === 'select-cancel' && (
            <div className="prim-controls" role="group" aria-label="Cancellation Safety Mode">
              <button
                type="button"
                className={`step-btn ${!cancelSafe ? 'danger-active' : ''}`}
                onClick={() => {
                  setCancelSafe(false);
                  setStep(0);
                }}
              >
                <ShieldAlert size={13} /> Cancel-Unsafe (Local Buf)
              </button>
              <button
                type="button"
                className={`step-btn ${cancelSafe ? 'active' : ''}`}
                onClick={() => {
                  setCancelSafe(true);
                  setStep(0);
                }}
              >
                <Lock size={13} /> Cancel-Safe (External Buf)
              </button>
            </div>
          )}
        </div>

        {/* Step Pills */}
        <div className="step-pills" role="tablist" aria-label="Execution Steps">
          {meta.stepLabels.map((label, idx) => (
            <button
              key={label}
              type="button"
              role="tab"
              aria-selected={step === idx}
              className={`step-pill ${step === idx ? 'active' : ''}`}
              onClick={() => setStep(idx)}
            >
              {idx + 1}. {label}
            </button>
          ))}
        </div>

        {/* Visual SVG Canvas */}
        <div className="panel-box" style={{ padding: '0.5rem 0.65rem', background: 'var(--bg-subtle)' }}>
          {renderDiagram()}
        </div>

        {/* Explanation Banner */}
        <div className={`lab-banner ${bannerTone}`}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.84rem' }}>
            {isPinFault || isCancelFault ? (
              <AlertTriangle size={16} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
            ) : isSuccessEnd ? (
              <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
            ) : (
              <ArrowRight size={16} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
            )}
            <span>{explanation}</span>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
