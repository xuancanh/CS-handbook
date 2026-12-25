import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ChevronLeft, ChevronRight, Cpu, RotateCcw } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type ScenarioId = 'normal' | 'syscall' | 'timer' | 'fault';

interface LdeStep {
  phase: string;
  mode: 'USER MODE' | 'HARDWARE SWITCH' | 'KERNEL MODE';
  runningCode: string;
  permissionLevel: string;
  activeActor: 'user' | 'hw' | 'kernel';
  status: 'ok' | 'warn' | 'danger';
  explanation: string;
}

const SCENARIOS: Record<ScenarioId, { label: string; steps: LdeStep[] }> = {
  normal: {
    label: '1. Normal Program Code',
    steps: [
      {
        phase: 'OS hands CPU to Program A',
        mode: 'KERNEL MODE',
        runningCode: 'OS Kernel → switch to Program A',
        permissionLevel: 'Full hardware access → lowering to User Mode',
        activeActor: 'kernel',
        status: 'ok',
        explanation:
          'Before starting Program A, the OS sets a countdown timer in hardware, loads Program A’s saved position, and switches the CPU into User Mode.',
      },
      {
        phase: 'Program A runs directly on the CPU',
        mode: 'USER MODE',
        runningCode: 'Program A: total = total + price[i]',
        permissionLevel: 'Restricted (own memory & normal instructions only)',
        activeActor: 'user',
        status: 'ok',
        explanation:
          'Normal math, loops, and reads from Program A’s own variables run at full native CPU speed. The OS is completely out of the way.',
      },
      {
        phase: 'CPU hardware silently checks every step',
        mode: 'USER MODE',
        runningCode: 'Program A: reading its own memory',
        permissionLevel: 'Hardware verifies address belongs to Program A',
        activeActor: 'hw',
        status: 'ok',
        explanation:
          'As long as Program A stays inside its own allowed memory and runs ordinary instructions, hardware adds zero extra software overhead.',
      },
    ],
  },
  syscall: {
    label: '2. System Call (read file)',
    steps: [
      {
        phase: 'Program A wants to read a file',
        mode: 'USER MODE',
        runningCode: 'Program A: read(file, buf, 4096)',
        permissionLevel: 'Cannot talk to the disk directly in User Mode',
        activeActor: 'user',
        status: 'ok',
        explanation:
          'User programs are forbidden from talking directly to the disk. Instead, Program A calls libc’s read(file, buf, 4096) wrapper, which puts the file handle, RAM buffer address, and 4096-byte size into CPU registers and executes a System Call trap instruction.',
      },
      {
        phase: 'CPU flips to Kernel Mode at fixed doorway',
        mode: 'HARDWARE SWITCH',
        runningCode: 'CPU Hardware → jumps to OS System Call Entry',
        permissionLevel: 'User Mode → Kernel Mode (controlled entry point only)',
        activeActor: 'hw',
        status: 'warn',
        explanation:
          'Hardware saves Program A’s exact position (Program Counter & Stack Pointer), flips the mode bit to Kernel Mode, and jumps ONLY to the kernel handler address registered in the Trap Vector Table.',
      },
      {
        phase: 'OS checks permissions & reads the file',
        mode: 'KERNEL MODE',
        runningCode: 'OS Kernel: verify file permission → fetch 4096 bytes',
        permissionLevel: 'Full hardware access (can command the disk)',
        activeActor: 'kernel',
        status: 'ok',
        explanation:
          'The OS verifies that Program A is allowed to read this file, reads the data from disk (or a fast RAM copy if recently read), and copies the 4096 bytes into Program A’s buffer.',
      },
      {
        phase: 'OS returns control to Program A',
        mode: 'USER MODE',
        runningCode: 'Program A: resumes next line after read()',
        permissionLevel: 'Kernel Mode → User Mode',
        activeActor: 'user',
        status: 'ok',
        explanation:
          'The OS flips the CPU back to User Mode and resumes Program A right after the read() call, with the requested bytes now sitting in buf.',
      },
    ],
  },
  timer: {
    label: '3. Infinite Loop (Timer Interrupt)',
    steps: [
      {
        phase: 'Program A gets stuck in an infinite loop',
        mode: 'USER MODE',
        runningCode: 'Program A: while (true) { }',
        permissionLevel: 'Never makes a system call; tries to hog the CPU',
        activeActor: 'user',
        status: 'warn',
        explanation:
          'Program A loops forever and refuses to give up the CPU. If the OS relied on programs cooperating politely, every other app on the computer would freeze.',
      },
      {
        phase: 'Hardware clock alarm fires!',
        mode: 'HARDWARE SWITCH',
        runningCode: 'Hardware Timer Interrupt → stops Program A mid-loop',
        permissionLevel: 'User Mode → Kernel Mode (forced by hardware clock)',
        activeActor: 'hw',
        status: 'warn',
        explanation:
          'After a few milliseconds, the hardware countdown timer expires, forcibly pauses Program A, flips the CPU to Kernel Mode, and hands control back to the OS.',
      },
      {
        phase: 'OS pauses Program A and runs Program B',
        mode: 'KERNEL MODE',
        runningCode: 'OS Kernel: save Program A → switch CPU to Program B',
        permissionLevel: 'OS regains unconditional control of the CPU',
        activeActor: 'kernel',
        status: 'ok',
        explanation:
          'The OS saves Program A’s CPU registers (PC, SP, and general variables) for later, picks Program B (e.g., your browser or terminal), resets the timer, and switches back to User Mode.',
      },
    ],
  },
  fault: {
    label: '4. Illegal Memory Access (Fault)',
    steps: [
      {
        phase: 'Program A tries to touch forbidden memory',
        mode: 'USER MODE',
        runningCode: 'Program A: *kernel_memory_ptr = 0  (bug or attack)',
        permissionLevel: 'Attempting to write outside its own allowed RAM',
        activeActor: 'user',
        status: 'danger',
        explanation:
          'A buggy or malicious program tries to overwrite OS memory (or another program’s memory, or dereference a NULL pointer).',
      },
      {
        phase: 'CPU blocks the write & triggers a Fault',
        mode: 'HARDWARE SWITCH',
        runningCode: 'CPU Hardware: BLOCKED before touching RAM → Fault!',
        permissionLevel: 'User Mode → Kernel Mode (OS fault handler)',
        activeActor: 'hw',
        status: 'danger',
        explanation:
          'Before a single byte of RAM is modified, CPU hardware aborts the illegal instruction, switches to Kernel Mode, and alerts the OS.',
      },
      {
        phase: 'OS terminates only the offending program',
        mode: 'KERNEL MODE',
        runningCode: 'OS Kernel: terminate Program A (segmentation fault — illegal memory access)',
        permissionLevel: 'OS & all other programs remain 100% safe',
        activeActor: 'kernel',
        status: 'danger',
        explanation:
          'The OS cleanly kills Program A with a segmentation fault (a crash triggered by illegal memory access) and frees its memory. Your other programs and the OS itself keep running untouched.',
      },
    ],
  },
};

const ACTOR_POS: Record<'user' | 'hw' | 'kernel', string> = {
  user: '16.6%',
  hw: '50%',
  kernel: '83.3%',
};

export function LimitedDirectExecutionLab() {
  const { reducedMotion } = useSlidePlayback();
  const [scenarioId, setScenarioId] = useState<ScenarioId>('normal');
  const [stepIdx, setStepIdx] = useState(0);
  const scopeRef = useRef<HTMLDivElement>(null);
  const tokenRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef<HTMLDivElement>(null);

  const scenario = SCENARIOS[scenarioId];
  const step = scenario.steps[stepIdx] ?? scenario.steps[0];

  useGSAP(
    () => {
      if (tokenRef.current) {
        gsap.to(tokenRef.current, {
          left: ACTOR_POS[step.activeActor],
          duration: reducedMotion ? 0 : 0.34,
          ease: 'power2.inOut',
        });
      }
      if (!reducedMotion && stateRef.current) {
        if (step.status === 'danger') {
          gsap.fromTo(stateRef.current, { x: -5 }, { x: 0, duration: 0.3, ease: 'elastic.out(1.1, 0.4)' });
        } else {
          gsap.fromTo(stateRef.current, { opacity: 0.65, y: 4 }, { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out' });
        }
      }
    },
    { scope: scopeRef, dependencies: [scenarioId, stepIdx, reducedMotion] }
  );

  const selectScenario = (id: ScenarioId) => {
    setScenarioId(id);
    setStepIdx(0);
  };

  return (
    <div ref={scopeRef}>
      <CustomLab
        title="How the CPU Switches Between User Mode & Kernel Mode"
        badge="Interactive Simulator"
        actions={
          <>
            <button
              type="button"
              className="step-btn"
              disabled={stepIdx === 0}
              onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
            >
              <ChevronLeft size={14} /> Prev
            </button>
            <span className="slide-counter">
              {stepIdx + 1} / {scenario.steps.length}
            </span>
            <button
              type="button"
              className="step-btn primary"
              disabled={stepIdx === scenario.steps.length - 1}
              onClick={() => setStepIdx((i) => Math.min(scenario.steps.length - 1, i + 1))}
            >
              Next <ChevronRight size={14} />
            </button>
            <button
              type="button"
              className="step-btn"
              onClick={() => setStepIdx(0)}
              title="Reset scenario"
            >
              <RotateCcw size={13} />
            </button>
          </>
        }
      >
        <div className="step-pills">
          {(Object.keys(SCENARIOS) as ScenarioId[]).map((id) => (
            <button
              key={id}
              type="button"
              className={`step-pill ${scenarioId === id ? 'active' : ''}`}
              onClick={() => selectScenario(id)}
            >
              {SCENARIOS[id].label}
            </button>
          ))}
        </div>

        {/* Animated CPU Control Token Rail */}
        <div
          style={{
            position: 'relative',
            height: 36,
            borderRadius: 'var(--radius-full)',
            background: 'var(--bg-subtle)',
            border: '1px solid var(--border)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: '0 16%',
              top: '50%',
              height: 2,
              background: 'var(--border-strong)',
              transform: 'translateY(-50%)',
            }}
          />
          <div
            ref={tokenRef}
            style={{
              position: 'absolute',
              top: '50%',
              left: ACTOR_POS[step.activeActor],
              transform: 'translate(-50%, -50%)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              padding: '0.2rem 0.65rem',
              borderRadius: 'var(--radius-full)',
              background:
                step.status === 'danger'
                  ? 'var(--danger)'
                  : step.status === 'warn'
                  ? 'var(--warn)'
                  : 'var(--accent)',
              color: '#fff',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              fontWeight: 700,
              boxShadow: 'var(--shadow-sm)',
              whiteSpace: 'nowrap',
            }}
          >
            <Cpu size={13} />
            <span>CPU IS HERE</span>
          </div>
        </div>

        {/* Three plain-English domain cards */}
        <div className="lab-grid-3">
          {(
            [
              {
                id: 'user',
                title: 'User Mode (Program A)',
                sub: 'Normal code · own memory only · no direct disk access',
                tone: 'var(--ok)',
              },
              {
                id: 'hw',
                title: 'CPU Hardware Gate',
                sub: 'Enforces memory limits · timer alarm · safe doorway to OS',
                tone: 'var(--warn)',
              },
              {
                id: 'kernel',
                title: 'Kernel Mode (OS Kernel)',
                sub: 'Full hardware control · switches apps · manages disk & RAM',
                tone: 'var(--accent)',
              },
            ] as const
          ).map((lane) => {
            const active = step.activeActor === lane.id;
            return (
              <div
                key={lane.id}
                className="panel-box"
                style={{
                  borderColor: active ? lane.tone : 'var(--border)',
                  borderWidth: active ? 2 : 1,
                  background: active ? 'var(--bg-subtle)' : 'var(--bg-elevated)',
                  transition: 'all 0.2s',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                  <strong style={{ fontSize: '0.85rem' }}>{lane.title}</strong>
                  {active && (
                    <span className="status-pill" style={{ borderColor: lane.tone, color: lane.tone }}>
                      ACTIVE
                    </span>
                  )}
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{lane.sub}</div>
              </div>
            );
          })}
        </div>

        {/* Live explanation & plain status strip */}
        <div
          ref={stateRef}
          className={`lab-banner ${
            step.status === 'danger'
              ? 'lab-banner--danger'
              : step.status === 'warn'
              ? 'lab-banner--warn'
              : 'lab-banner--ok'
          }`}
        >
          <div style={{ flex: '1 1 360px' }}>
            <div style={{ fontSize: '0.74rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              {step.mode} · {step.phase}
            </div>
            <div style={{ fontSize: '0.88rem', marginTop: '0.2rem' }}>{step.explanation}</div>
          </div>
          <div style={{ fontSize: '0.78rem', display: 'flex', flexDirection: 'column', gap: '0.2rem', maxWidth: 340 }}>
            <div>
              <strong>Running:</strong> <span className="mono">{step.runningCode}</span>
            </div>
            <div style={{ color: 'var(--text-muted)' }}>
              <strong>Permissions:</strong> {step.permissionLevel}
            </div>
          </div>
        </div>
      </CustomLab>
    </div>
  );
}
