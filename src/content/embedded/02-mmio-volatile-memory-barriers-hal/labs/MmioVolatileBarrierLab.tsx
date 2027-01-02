import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Play,
  RotateCcw,
  ShieldCheck,
  StepForward,
  Zap,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'rmw' | 'barriers';
type RmwStrategy = 'odr' | 'bsrr' | 'primask';
type BarrierMode = 'none' | 'dmb' | 'dsb' | 'dsb_isb';
type BarrierScenario = 'irq' | 'volatile';

interface RaceSummary {
  trials: number;
  lostUpdates: number;
  preserved: number;
  strategy: RmwStrategy;
}

interface RmwSnapshot {
  cycle: number;
  actor: 'IDLE' | 'MAIN' | 'ISR' | 'CPU';
  instruction: string;
  detail: string;
  r0: string;
  odr: number; // bits 7..0
  bsrrSet: number; // bits 7..0 shown
  bsrrReset: number; // bits 7..0 shown
  primask: 0 | 1;
  isrPending: boolean;
  isrRan: boolean;
  fault: boolean;
  done: boolean;
  expectedPa5: number;
  expectedPa6: number;
}

function toBin8(v: number): string {
  return (v & 0xff).toString(2).padStart(8, '0');
}

function toHex8(v: number): string {
  return `0x${(v & 0xff).toString(16).toUpperCase().padStart(2, '0')}`;
}

function buildRmwTrace(
  strategy: RmwStrategy,
  injectIsr: boolean,
  mainSet: boolean,
  isrSet: boolean
): RmwSnapshot[] {
  const initialPa5 = mainSet ? 0 : 1;
  const initialPa6 = isrSet ? 0 : 1;
  const initialOdr = (initialPa5 << 5) | (initialPa6 << 6) | 0x01; // bit 0 is unrelated pin PA0=1
  const expectedPa5 = mainSet ? 1 : 0;
  const expectedPa6 = isrSet ? 1 : 0;

  const applyIsr = (odr: number) => (isrSet ? odr | 0x40 : odr & ~0x40);
  const applyMain = (odr: number) => (mainSet ? odr | 0x20 : odr & ~0x20);
  const mainOpLabel = mainSet ? 'ORR r0, r0, #0x20 (PA5=1)' : 'BIC r0, r0, #0x20 (PA5=0)';
  const isrOpLabel = isrSet ? 'ISR sets PA6 = 1' : 'ISR clears PA6 = 0';

  if (strategy === 'odr') {
    const base: RmwSnapshot[] = [
      {
        cycle: 0,
        actor: 'IDLE',
        instruction: 'Ready before main() update',
        detail: `PA5 starts ${initialPa5}, PA6 starts ${initialPa6}, PA0 is 1 (unrelated pin). Main will ${mainSet ? 'set' : 'clear'} PA5; ISR will ${isrSet ? 'set' : 'clear'} PA6.`,
        r0: '—',
        odr: initialOdr,
        bsrrSet: 0,
        bsrrReset: 0,
        primask: 0,
        isrPending: injectIsr,
        isrRan: false,
        fault: false,
        done: false,
        expectedPa5,
        expectedPa6,
      },
      {
        cycle: 1,
        actor: 'MAIN',
        instruction: 'LDR r0, [GPIOA_ODR]',
        detail: `Main loads ODR (${toHex8(initialOdr)}) into core register r0. It now holds a stale snapshot if anything preempts before STR.`,
        r0: toHex8(initialOdr),
        odr: initialOdr,
        bsrrSet: 0,
        bsrrReset: 0,
        primask: 0,
        isrPending: injectIsr,
        isrRan: false,
        fault: false,
        done: false,
        expectedPa5,
        expectedPa6,
      },
    ];

    if (injectIsr) {
      const odrAfterIsr = applyIsr(initialOdr);
      const staleMainOut = applyMain(initialOdr);
      const corrupted = ((staleMainOut >> 6) & 1) !== expectedPa6;
      base.push(
        {
          cycle: 2,
          actor: 'ISR',
          instruction: `ISR PREEMPT! ${isrOpLabel}`,
          detail: `Hardware stacks r0 and runs ISR. ISR modifies ODR bit 6 so ODR is now ${toHex8(odrAfterIsr)} (PA6=${expectedPa6}). Hardware unstacks Main's old r0=${toHex8(initialOdr)}.`,
          r0: `${toHex8(initialOdr)} (stale!)`,
          odr: odrAfterIsr,
          bsrrSet: 0,
          bsrrReset: 0,
          primask: 0,
          isrPending: false,
          isrRan: true,
          fault: false,
          done: false,
          expectedPa5,
          expectedPa6,
        },
        {
          cycle: 3,
          actor: 'MAIN',
          instruction: mainOpLabel,
          detail: `Main modifies its STALE copy r0=${toHex8(initialOdr)} -> ${toHex8(staleMainOut)}. Notice bit 6 still holds the old value ${initialPa6}!`,
          r0: `${toHex8(staleMainOut)} (stale PA6)`,
          odr: odrAfterIsr,
          bsrrSet: 0,
          bsrrReset: 0,
          primask: 0,
          isrPending: false,
          isrRan: true,
          fault: false,
          done: false,
          expectedPa5,
          expectedPa6,
        },
        {
          cycle: 4,
          actor: 'MAIN',
          instruction: 'STR r0, [GPIOA_ODR]',
          detail: corrupted
            ? `LOST UPDATE! Main writes ${toHex8(staleMainOut)} over ${toHex8(odrAfterIsr)}, silently reverting PA6 back to ${initialPa6}. ISR's write vanished without any fault or warning.`
            : `Main writes ${toHex8(staleMainOut)}.`,
          r0: toHex8(staleMainOut),
          odr: staleMainOut,
          bsrrSet: 0,
          bsrrReset: 0,
          primask: 0,
          isrPending: false,
          isrRan: true,
          fault: corrupted,
          done: true,
          expectedPa5,
          expectedPa6,
        }
      );
      return base;
    }

    const odrAfterMain = applyMain(initialOdr);
    base.push(
      {
        cycle: 2,
        actor: 'MAIN',
        instruction: mainOpLabel,
        detail: `No ISR arrived between LDR and STR. Main updates bit 5 in r0 to ${toHex8(odrAfterMain)}.`,
        r0: toHex8(odrAfterMain),
        odr: initialOdr,
        bsrrSet: 0,
        bsrrReset: 0,
        primask: 0,
        isrPending: false,
        isrRan: false,
        fault: false,
        done: false,
        expectedPa5,
        expectedPa6,
      },
      {
        cycle: 3,
        actor: 'MAIN',
        instruction: 'STR r0, [GPIOA_ODR]',
        detail: `Main got lucky this run: PA5 is ${expectedPa5} and PA6 stayed ${initialPa6}. Heisenbugs ship when this path passes lab testing!`,
        r0: toHex8(odrAfterMain),
        odr: odrAfterMain,
        bsrrSet: 0,
        bsrrReset: 0,
        primask: 0,
        isrPending: false,
        isrRan: false,
        fault: false,
        done: true,
        expectedPa5,
        expectedPa6,
      }
    );
    return base;
  }

  if (strategy === 'bsrr') {
    const mainBsrrSet = mainSet ? 0x20 : 0;
    const mainBsrrReset = mainSet ? 0 : 0x20;
    const isrBsrrSet = isrSet ? 0x40 : 0;
    const isrBsrrReset = isrSet ? 0 : 0x40;
    const odrAfterIsr = applyIsr(initialOdr);
    const odrFinal = injectIsr ? applyMain(odrAfterIsr) : applyMain(initialOdr);

    const steps: RmwSnapshot[] = [
      {
        cycle: 0,
        actor: 'IDLE',
        instruction: 'Ready before atomic BSRR write',
        detail: `No LDR is needed! BSRR is a write-only hardware latch: 1-bits set/reset their own pin, 0-bits are a strict hardware no-op.`,
        r0: '—',
        odr: initialOdr,
        bsrrSet: 0,
        bsrrReset: 0,
        primask: 0,
        isrPending: injectIsr,
        isrRan: false,
        fault: false,
        done: false,
        expectedPa5,
        expectedPa6,
      },
      {
        cycle: 1,
        actor: 'MAIN',
        instruction: mainSet ? 'MOVS r0, #(1 << 5)' : 'MOVS r0, #(1 << 21)',
        detail: `Main constructs a pure bitmask in r0 (${mainSet ? 'BS5=1' : 'BR5=1'}). All other 31 bits are 0 — no read of ODR ever happens.`,
        r0: mainSet ? '0x0000_0020' : '0x0020_0000',
        odr: initialOdr,
        bsrrSet: 0,
        bsrrReset: 0,
        primask: 0,
        isrPending: injectIsr,
        isrRan: false,
        fault: false,
        done: false,
        expectedPa5,
        expectedPa6,
      },
    ];

    if (injectIsr) {
      steps.push(
        {
          cycle: 2,
          actor: 'ISR',
          instruction: isrSet ? 'ISR: STR #(1<<6), [BSRR]' : 'ISR: STR #(1<<22), [BSRR]',
          detail: `Even if ISR preempts right before Main's STR, ISR writes only bit ${isrSet ? 'BS6' : 'BR6'}. GPIO latch updates PA6=${expectedPa6} and leaves PA5 & PA0 untouched.`,
          r0: mainSet ? '0x0000_0020' : '0x0020_0000',
          odr: odrAfterIsr,
          bsrrSet: isrBsrrSet,
          bsrrReset: isrBsrrReset,
          primask: 0,
          isrPending: false,
          isrRan: true,
          fault: false,
          done: false,
          expectedPa5,
          expectedPa6,
        },
        {
          cycle: 3,
          actor: 'MAIN',
          instruction: mainSet ? 'STR r0, [GPIOA_BSRR] (BS5=1)' : 'STR r0, [GPIOA_BSRR] (BR5=1)',
          detail: `SAFE! Single bus write updates only PA5=${expectedPa5}. Because BS6/BR6 are 0 in Main's write, PA6=${expectedPa6} is preserved in silicon with zero interrupt disabling.`,
          r0: mainSet ? '0x0000_0020' : '0x0020_0000',
          odr: odrFinal,
          bsrrSet: mainBsrrSet,
          bsrrReset: mainBsrrReset,
          primask: 0,
          isrPending: false,
          isrRan: true,
          fault: false,
          done: true,
          expectedPa5,
          expectedPa6,
        }
      );
      return steps;
    }

    steps.push({
      cycle: 2,
      actor: 'MAIN',
      instruction: mainSet ? 'STR r0, [GPIOA_BSRR] (BS5=1)' : 'STR r0, [GPIOA_BSRR] (BR5=1)',
      detail: `Single-cycle atomic store sets PA5=${expectedPa5}. Zero race window exists because there is no read-modify-write sequence.`,
      r0: mainSet ? '0x0000_0020' : '0x0020_0000',
      odr: odrFinal,
      bsrrSet: mainBsrrSet,
      bsrrReset: mainBsrrReset,
      primask: 0,
      isrPending: false,
      isrRan: false,
      fault: false,
      done: true,
      expectedPa5,
      expectedPa6,
    });
    return steps;
  }

  // PRIMASK critical section
  const odrAfterMain = applyMain(initialOdr);
  const odrAfterIsr = applyIsr(odrAfterMain);
  const steps: RmwSnapshot[] = [
    {
      cycle: 0,
      actor: 'IDLE',
      instruction: 'Ready before critical section',
      detail: `When hardware lacks a BSRR-style register (e.g. a shared control register), software must mask interrupts around the RMW sequence.`,
      r0: '—',
      odr: initialOdr,
      bsrrSet: 0,
      bsrrReset: 0,
      primask: 0,
      isrPending: injectIsr,
      isrRan: false,
      fault: false,
      done: false,
      expectedPa5,
      expectedPa6,
    },
    {
      cycle: 1,
      actor: 'MAIN',
      instruction: 'CPSID i  ; PRIMASK = 1',
      detail: `Configurable-priority interrupts are masked. Any arriving IRQ stays latched as pending in NVIC — it is delayed, not dropped.`,
      r0: '—',
      odr: initialOdr,
      bsrrSet: 0,
      bsrrReset: 0,
      primask: 1,
      isrPending: injectIsr,
      isrRan: false,
      fault: false,
      done: false,
      expectedPa5,
      expectedPa6,
    },
    {
      cycle: 2,
      actor: 'MAIN',
      instruction: 'LDR r0, [GPIOA_ODR]',
      detail: injectIsr
        ? `ISR IRQ is asserted now, but PRIMASK=1 blocks preemption! Main reads ${toHex8(initialOdr)} exclusively.`
        : `Main loads ${toHex8(initialOdr)} with interrupts masked.`,
      r0: toHex8(initialOdr),
      odr: initialOdr,
      bsrrSet: 0,
      bsrrReset: 0,
      primask: 1,
      isrPending: injectIsr,
      isrRan: false,
      fault: false,
      done: false,
      expectedPa5,
      expectedPa6,
    },
    {
      cycle: 3,
      actor: 'MAIN',
      instruction: `${mainOpLabel} + STR`,
      detail: `Main finishes the RMW cleanly: ODR becomes ${toHex8(odrAfterMain)} (PA5=${expectedPa5}). Trade-off: adds jitter/latency to all masked ISRs.`,
      r0: toHex8(odrAfterMain),
      odr: odrAfterMain,
      bsrrSet: 0,
      bsrrReset: 0,
      primask: 1,
      isrPending: injectIsr,
      isrRan: false,
      fault: false,
      done: !injectIsr,
      expectedPa5,
      expectedPa6,
    },
    {
      cycle: 4,
      actor: 'MAIN',
      instruction: 'CPSIE i  ; PRIMASK = 0',
      detail: injectIsr
        ? `Interrupts re-enable. NVIC immediately tail-chains the pending ISR now that Main's RMW is complete.`
        : `Interrupts re-enable. PA5=${expectedPa5} updated cleanly with no race.`,
      r0: toHex8(odrAfterMain),
      odr: odrAfterMain,
      bsrrSet: 0,
      bsrrReset: 0,
      primask: 0,
      isrPending: injectIsr,
      isrRan: false,
      fault: false,
      done: !injectIsr,
      expectedPa5,
      expectedPa6,
    },
  ];
  if (injectIsr) {
    steps.push({
      cycle: 5,
      actor: 'ISR',
      instruction: `ISR runs deferred: ${isrOpLabel}`,
      detail: `SAFE! ISR reads fresh ODR=${toHex8(odrAfterMain)}, updates PA6=${expectedPa6}, and stores ${toHex8(odrAfterIsr)}. Both PA5 and PA6 are exact.`,
      r0: toHex8(odrAfterIsr),
      odr: odrAfterIsr,
      bsrrSet: 0,
      bsrrReset: 0,
      primask: 0,
      isrPending: false,
      isrRan: true,
      fault: false,
      done: true,
      expectedPa5,
      expectedPa6,
    });
  }
  return steps;
}

interface BarrierSnapshot {
  cycle: number;
  cpuStage: string;
  bufferState: string;
  bufferHasWrite: boolean;
  apbCountdown: string;
  srCleared: boolean;
  irqAsserted: boolean;
  reentered: boolean;
  banner: string;
  status: 'normal' | 'warn' | 'fault' | 'ok';
}

function buildBarrierTrace(mode: BarrierMode): BarrierSnapshot[] {
  if (mode === 'none') {
    return [
      {
        cycle: 0,
        cpuStage: 'ISR active (TIM2_IRQHandler)',
        bufferState: 'empty',
        bufferHasWrite: false,
        apbCountdown: 'idle',
        srCleared: false,
        irqAsserted: true,
        reentered: false,
        banner: 'TIM2 overflow raised UIF=1. NVIC asserts IRQ line. CPU is executing the timer ISR.',
        status: 'normal',
      },
      {
        cycle: 1,
        cpuStage: 'STR r0, [TIM2_SR] (UIF = 0)',
        bufferState: 'SR=0 posted!',
        bufferHasWrite: true,
        apbCountdown: '4 cyc left',
        srCleared: false,
        irqAsserted: true,
        reentered: false,
        banner: 'Write accepted into CPU posted write buffer in 1 cycle. CPU believes it is done — peripheral has NOT seen it yet!',
        status: 'warn',
      },
      {
        cycle: 2,
        cpuStage: 'BX LR (exception return)',
        bufferState: 'SR=0 draining',
        bufferHasWrite: true,
        apbCountdown: '3 cyc left',
        srCleared: false,
        irqAsserted: true,
        reentered: false,
        banner: 'No DSB! CPU immediately executes BX LR and unstacks while SR=0 is still crawling across the slow APB bridge.',
        status: 'warn',
      },
      {
        cycle: 3,
        cpuStage: 'NVIC samples IRQ on return!',
        bufferState: 'SR=0 in APB',
        bufferHasWrite: true,
        apbCountdown: '1 cyc left',
        srCleared: false,
        irqAsserted: true,
        reentered: true,
        banner: 'SPURIOUS DOUBLE-IRQ! NVIC still sees IRQ HIGH from TIM2, so it immediately re-enters TIM2_IRQHandler a second time.',
        status: 'fault',
      },
      {
        cycle: 4,
        cpuStage: '2nd ISR runs unnecessarily',
        bufferState: 'empty',
        bufferHasWrite: false,
        apbCountdown: 'landed',
        srCleared: true,
        irqAsserted: false,
        reentered: true,
        banner: 'SR=0 finally reaches TIM2 and clears UIF, too late — software already counted a phantom tick / wasted ISR latency.',
        status: 'fault',
      },
    ];
  }

  if (mode === 'dmb') {
    return [
      {
        cycle: 0,
        cpuStage: 'ISR active (TIM2_IRQHandler)',
        bufferState: 'empty',
        bufferHasWrite: false,
        apbCountdown: 'idle',
        srCleared: false,
        irqAsserted: true,
        reentered: false,
        banner: 'DMB only orders memory accesses relative to OTHER memory accesses. Let us trace what happens before BX LR.',
        status: 'normal',
      },
      {
        cycle: 1,
        cpuStage: 'STR r0, [TIM2_SR] (UIF = 0)',
        bufferState: 'SR=0 posted!',
        bufferHasWrite: true,
        apbCountdown: '4 cyc left',
        srCleared: false,
        irqAsserted: true,
        reentered: false,
        banner: 'Store enters write buffer; slow APB bridge starts draining.',
        status: 'warn',
      },
      {
        cycle: 2,
        cpuStage: 'DMB SY (no following mem op)',
        bufferState: 'SR=0 draining',
        bufferHasWrite: true,
        apbCountdown: '3 cyc left',
        srCleared: false,
        irqAsserted: true,
        reentered: false,
        banner: 'DMB does NOT require waiting for completion before non-memory instructions like BX LR! Exception return can race ahead.',
        status: 'warn',
      },
      {
        cycle: 3,
        cpuStage: 'BX LR races write buffer!',
        bufferState: 'SR=0 in APB',
        bufferHasWrite: true,
        apbCountdown: '1 cyc left',
        srCleared: false,
        irqAsserted: true,
        reentered: true,
        banner: 'BUG: DMB is insufficient for IRQ-clear completion! NVIC can still observe IRQ HIGH and fire a spurious double-IRQ.',
        status: 'fault',
      },
      {
        cycle: 4,
        cpuStage: '2nd ISR runs (race window)',
        bufferState: 'empty',
        bufferHasWrite: false,
        apbCountdown: 'landed',
        srCleared: true,
        irqAsserted: false,
        reentered: true,
        banner: 'Always use DSB (not DMB) when peripheral completion must finish before BX LR, WFI, or system reset.',
        status: 'fault',
      },
    ];
  }

  const hasIsb = mode === 'dsb_isb';
  return [
    {
      cycle: 0,
      cpuStage: 'ISR active (TIM2_IRQHandler)',
      bufferState: 'empty',
      bufferHasWrite: false,
      apbCountdown: 'idle',
      srCleared: false,
      irqAsserted: true,
      reentered: false,
      banner: hasIsb
        ? 'DSB + ISB drains the write buffer completely AND flushes the instruction pipeline.'
        : 'DSB guarantees the store to TIM2->SR completes before ANY subsequent instruction executes.',
      status: 'normal',
    },
    {
      cycle: 1,
      cpuStage: 'STR r0, [TIM2_SR] (UIF = 0)',
      bufferState: 'SR=0 posted',
      bufferHasWrite: true,
      apbCountdown: '4 cyc left',
      srCleared: false,
      irqAsserted: true,
      reentered: false,
      banner: 'Write enters the posted buffer and travels toward the APB bridge.',
      status: 'normal',
    },
    {
      cycle: 2,
      cpuStage: 'DSB SY (STALLING CPU)',
      bufferState: 'SR=0 draining',
      bufferHasWrite: true,
      apbCountdown: '2 cyc left',
      srCleared: false,
      irqAsserted: true,
      reentered: false,
      banner: 'DSB holds BX LR back until the bus fabric confirms TIM2->SR=0 has completed at the endpoint.',
      status: 'warn',
    },
    {
      cycle: 3,
      cpuStage: hasIsb ? 'ISB (flush & refetch pipeline)' : 'Write complete — DSB releases',
      bufferState: 'empty',
      bufferHasWrite: false,
      apbCountdown: 'landed!',
      srCleared: true,
      irqAsserted: false,
      reentered: false,
      banner: hasIsb
        ? 'TIM2->SR is 0 and NVIC IRQ is LOW. ISB flushes the pipeline (extra ~8–15 cyc; essential for VTOR/MPU/CONTROL updates).'
        : 'TIM2->SR is 0 and NVIC IRQ deasserts cleanly BEFORE BX LR even starts.',
      status: 'ok',
    },
    {
      cycle: 4,
      cpuStage: 'BX LR -> returns cleanly',
      bufferState: 'empty',
      bufferHasWrite: false,
      apbCountdown: 'done',
      srCleared: true,
      irqAsserted: false,
      reentered: false,
      banner: 'CLEAN EXIT! Exactly 1 ISR entry for 1 hardware interrupt — zero spurious re-entry.',
      status: 'ok',
    },
  ];
}

export function MmioVolatileBarrierLab() {
  const { reducedMotion } = useSlidePlayback();
  const transition = reducedMotion ? 'none' : 'all 0.2s ease';

  const [tab, setTab] = useState<LabTab>('rmw');

  // Tab 1 state
  const [strategy, setStrategy] = useState<RmwStrategy>('odr');
  const [injectIsr, setInjectIsr] = useState(true);
  const [mainSet, setMainSet] = useState(true);
  const [isrSet, setIsrSet] = useState(true);
  const [rmwStep, setRmwStep] = useState(0);
  const [raceSummary, setRaceSummary] = useState<RaceSummary | null>(null);

  const rmwTrace = useMemo(
    () => buildRmwTrace(strategy, injectIsr, mainSet, isrSet),
    [strategy, injectIsr, mainSet, isrSet]
  );
  const currentRmw = rmwTrace[Math.min(rmwStep, rmwTrace.length - 1)];

  const selectStrategy = (next: RmwStrategy) => {
    setStrategy(next);
    setRmwStep(0);
    setRaceSummary(null);
  };

  const run200Races = () => {
    // Deterministic seeded PRNG so repeated clicks stay reproducible & inspectable
    let seed = strategy === 'odr' ? 1337 : strategy === 'bsrr' ? 4242 : 9001;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 0x100000000;
    };
    let lost = 0;
    for (let i = 0; i < 200; i++) {
      // Simulate ISR landing anywhere in 4-cycle window
      const isrSlot = Math.floor(rand() * 4); // 1 or 2 is between LDR and STR
      if (strategy === 'odr' && (isrSlot === 1 || isrSlot === 2)) {
        lost++;
      }
    }
    setRaceSummary({
      trials: 200,
      lostUpdates: lost,
      preserved: 200 - lost,
      strategy,
    });
  };

  // Tab 2 state
  const [barrierScenario, setBarrierScenario] = useState<BarrierScenario>('irq');
  const [barrierMode, setBarrierMode] = useState<BarrierMode>('none');
  const [barrierStep, setBarrierStep] = useState(0);

  const barrierTrace = useMemo(() => buildBarrierTrace(barrierMode), [barrierMode]);
  const currentBarrier = barrierTrace[Math.min(barrierStep, barrierTrace.length - 1)];

  // Scenario B: volatile polling loop
  const [useVolatile, setUseVolatile] = useState(false);
  const [pollCycle, setPollCycle] = useState(0);
  const hwReady = pollCycle >= 3;
  const loopExited = useVolatile && pollCycle >= 4;

  const pa5Val = (currentRmw.odr >> 5) & 1;
  const pa6Val = (currentRmw.odr >> 6) & 1;
  const pa5Ok = !currentRmw.done || pa5Val === currentRmw.expectedPa5;
  const pa6Ok = !currentRmw.done || pa6Val === currentRmw.expectedPa6;

  return (
    <CustomLab
      title="MMIO Atomicity, Volatile & Memory Barrier Lab"
      badge="Live Silicon Sim"
      actions={
        <div className="prim-controls">
          <button
            type="button"
            className={`step-btn ${tab === 'rmw' ? 'active' : ''}`}
            onClick={() => setTab('rmw')}
          >
            1. RMW Race vs. BSRR
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'barriers' ? 'active' : ''}`}
            onClick={() => setTab('barriers')}
          >
            2. Write Buffer & volatile
          </button>
        </div>
      }
    >
      {tab === 'rmw' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {/* Controls */}
          <div className="lab-banner">
            <div className="prim-controls">
              <button
                type="button"
                className={`step-btn ${strategy === 'odr' ? 'danger-active' : ''}`}
                onClick={() => selectStrategy('odr')}
              >
                ODR |= (Unsafe RMW)
              </button>
              <button
                type="button"
                className={`step-btn ${strategy === 'bsrr' ? 'active' : ''}`}
                onClick={() => selectStrategy('bsrr')}
              >
                BSRR (Atomic Write)
              </button>
              <button
                type="button"
                className={`step-btn ${strategy === 'primask' ? 'active' : ''}`}
                onClick={() => selectStrategy('primask')}
              >
                PRIMASK Critical Section
              </button>
            </div>
            <div className="prim-controls">
              <button
                type="button"
                className={`step-btn ${injectIsr ? 'danger-active' : ''}`}
                onClick={() => {
                  setInjectIsr((v) => !v);
                  setRmwStep(0);
                }}
              >
                <Zap size={13} />
                {injectIsr ? 'ISR Inject: ON' : 'Inject ISR Between LDR & STR'}
              </button>
              <button
                type="button"
                className="step-btn"
                onClick={() => {
                  setMainSet((v) => !v);
                  setRmwStep(0);
                }}
              >
                Main: {mainSet ? 'Set PA5=1' : 'Clear PA5=0'}
              </button>
              <button
                type="button"
                className="step-btn"
                onClick={() => {
                  setIsrSet((v) => !v);
                  setRmwStep(0);
                }}
              >
                ISR: {isrSet ? 'Set PA6=1' : 'Clear PA6=0'}
              </button>
            </div>
          </div>

          {/* Action bar */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center', justifyContent: 'space-between' }}>
            <div className="prim-controls">
              <button
                type="button"
                className="step-btn primary"
                disabled={rmwStep >= rmwTrace.length - 1}
                onClick={() => setRmwStep((s) => Math.min(rmwTrace.length - 1, s + 1))}
              >
                <StepForward size={13} /> Step
              </button>
              <button type="button" className="step-btn" onClick={run200Races}>
                <Play size={13} /> Run 200 Races
              </button>
              <button
                type="button"
                className="step-btn"
                onClick={() => {
                  setRmwStep(0);
                  setRaceSummary(null);
                }}
              >
                <RotateCcw size={13} /> Reset
              </button>
            </div>
            <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              Cycle {currentRmw.cycle} · Step {Math.min(rmwStep, rmwTrace.length - 1) + 1} / {rmwTrace.length} · PRIMASK={currentRmw.primask}
            </span>
          </div>

          {/* Live SVG */}
          <div className="panel-box" style={{ padding: '0.75rem' }}>
            <svg viewBox="0 0 820 230" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="GPIOA ODR and BSRR hardware simulation">
              {/* Background zones */}
              <rect x="10" y="10" width="230" height="210" rx="10" fill="var(--bg-subtle)" stroke={currentRmw.fault ? 'var(--danger)' : 'var(--border)'} strokeWidth={currentRmw.fault ? 2 : 1} />
              <text x="125" y="34" textAnchor="middle" fill="var(--text-muted)" fontSize="11" fontWeight="700">CORE EXECUTION</text>

              {/* Actor badge */}
              <rect
                x="32"
                y="48"
                width="186"
                height="34"
                rx="6"
                fill={
                  currentRmw.fault
                    ? 'var(--danger-soft)'
                    : currentRmw.actor === 'ISR'
                    ? 'var(--warn-soft)'
                    : 'var(--accent-soft)'
                }
                stroke={
                  currentRmw.fault
                    ? 'var(--danger)'
                    : currentRmw.actor === 'ISR'
                    ? 'var(--warn)'
                    : 'var(--accent)'
                }
              />
              <text
                x="125"
                y="69"
                textAnchor="middle"
                fill={currentRmw.fault ? 'var(--danger)' : currentRmw.actor === 'ISR' ? 'var(--warn)' : 'var(--accent)'}
                fontSize="12"
                fontWeight="700"
                fontFamily="var(--font-mono)"
              >
                {currentRmw.fault ? 'LOST UPDATE!' : currentRmw.actor}
              </text>

              <rect x="28" y="96" width="194" height="44" rx="6" fill="var(--bg-code)" stroke="var(--border)" />
              <text x="125" y="114" textAnchor="middle" fill="var(--text-faint)" fontSize="10">INSTRUCTION</text>
              <text x="125" y="131" textAnchor="middle" fill="var(--text)" fontSize="10.5" fontWeight="600" fontFamily="var(--font-mono)">
                {currentRmw.instruction.slice(0, 26)}
              </text>

              <rect x="28" y="152" width="194" height="52" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
              <text x="42" y="172" fill="var(--text-muted)" fontSize="10.5" fontFamily="var(--font-mono)">r0 = {currentRmw.r0}</text>
              <text x="42" y="191" fill="var(--text-muted)" fontSize="10.5" fontFamily="var(--font-mono)">PRIMASK = {currentRmw.primask} {currentRmw.isrPending ? '(IRQ pend)' : ''}</text>

              {/* Center: Register Bank */}
              <rect x="260" y="10" width="340" height="210" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="430" y="34" textAnchor="middle" fill="var(--text-muted)" fontSize="11" fontWeight="700">GPIOA REGISTER BANK (0x4002_0014 / 18)</text>

              {/* ODR label + 8 bits */}
              <text x="278" y="60" fill="var(--text)" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)">
                ODR  {toHex8(currentRmw.odr)}  ({toBin8(currentRmw.odr)})
              </text>
              {[7, 6, 5, 4, 3, 2, 1, 0].map((bit, idx) => {
                const val = (currentRmw.odr >> bit) & 1;
                const x = 278 + idx * 38;
                const isPa6 = bit === 6;
                const isPa5 = bit === 5;
                const strokeColor = isPa6 && !pa6Ok ? 'var(--danger)' : isPa6 ? 'var(--warn)' : isPa5 ? 'var(--accent)' : 'var(--border-strong)';
                const fillColor = val ? (isPa6 && !pa6Ok ? 'var(--danger-soft)' : isPa6 ? 'var(--warn-soft)' : isPa5 ? 'var(--accent-soft)' : 'var(--bg-elevated)') : 'var(--bg-code)';
                return (
                  <g key={`odr-${bit}`}>
                    <rect x={x} y="70" width="34" height="36" rx="5" fill={fillColor} stroke={strokeColor} strokeWidth={isPa5 || isPa6 ? 2 : 1} style={{ transition }} />
                    <text x={x + 17} y="84" textAnchor="middle" fill="var(--text-faint)" fontSize="9" fontFamily="var(--font-mono)">b{bit}</text>
                    <text x={x + 17} y="100" textAnchor="middle" fill="var(--text)" fontSize="13" fontWeight="700" fontFamily="var(--font-mono)">{val}</text>
                  </g>
                );
              })}

              {/* Labels under PA6 and PA5 */}
              <text x="333" y="120" textAnchor="middle" fill="var(--warn)" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)">PA6 (ISR)</text>
              <text x="371" y="120" textAnchor="middle" fill="var(--accent)" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)">PA5 (Main)</text>

              {/* BSRR view */}
              <text x="278" y="146" fill="var(--text)" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)">
                BSRR (Write-Only: 0 = hardware no-op)
              </text>
              <rect x="278" y="156" width="148" height="48" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
              <text x="352" y="174" textAnchor="middle" fill="var(--danger)" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)">BR[22:21] (RESET)</text>
              <text x="352" y="194" textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)">
                BR6={(currentRmw.bsrrReset >> 6) & 1}  BR5={(currentRmw.bsrrReset >> 5) & 1}
              </text>

              <rect x="436" y="156" width="148" height="48" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
              <text x="510" y="174" textAnchor="middle" fill="var(--ok)" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)">BS[6:5] (SET)</text>
              <text x="510" y="194" textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)">
                BS6={(currentRmw.bsrrSet >> 6) & 1}  BS5={(currentRmw.bsrrSet >> 5) & 1}
              </text>

              {/* Right: Physical Pins / LEDs */}
              <rect x="620" y="10" width="190" height="210" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="715" y="34" textAnchor="middle" fill="var(--text-muted)" fontSize="11" fontWeight="700">PHYSICAL PINS</text>

              {/* PA5 LED */}
              <circle
                cx="668"
                cy="92"
                r="24"
                fill={pa5Val ? 'var(--accent-soft)' : 'var(--bg-code)'}
                stroke={pa5Ok ? (pa5Val ? 'var(--accent)' : 'var(--border-strong)') : 'var(--danger)'}
                strokeWidth="3"
                style={{ transition }}
              />
              <circle cx="668" cy="92" r="10" fill={pa5Val ? 'var(--accent)' : 'var(--bg-muted)'} style={{ transition }} />
              <text x="668" y="136" textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)">PA5 = {pa5Val}</text>
              <text x="668" y="152" textAnchor="middle" fill="var(--text-muted)" fontSize="10">want {currentRmw.expectedPa5}</text>

              {/* PA6 LED */}
              <circle
                cx="762"
                cy="92"
                r="24"
                fill={pa6Val ? (pa6Ok ? 'var(--ok-soft)' : 'var(--danger-soft)') : pa6Ok ? 'var(--bg-code)' : 'var(--danger-soft)'}
                stroke={pa6Ok ? (pa6Val ? 'var(--ok)' : 'var(--border-strong)') : 'var(--danger)'}
                strokeWidth="3"
                style={{ transition }}
              />
              <circle cx="762" cy="92" r="10" fill={pa6Val ? (pa6Ok ? 'var(--ok)' : 'var(--danger)') : 'var(--bg-muted)'} style={{ transition }} />
              <text x="762" y="136" textAnchor="middle" fill={pa6Ok ? 'var(--text)' : 'var(--danger)'} fontSize="12" fontWeight="700" fontFamily="var(--font-mono)">PA6 = {pa6Val}</text>
              <text x="762" y="152" textAnchor="middle" fill={pa6Ok ? 'var(--text-muted)' : 'var(--danger)'} fontSize="10">want {currentRmw.expectedPa6}</text>

              <rect x="636" y="168" width="158" height="36" rx="6" fill={currentRmw.fault ? 'var(--danger-soft)' : currentRmw.done ? 'var(--ok-soft)' : 'var(--bg-elevated)'} stroke={currentRmw.fault ? 'var(--danger-border)' : currentRmw.done ? 'var(--ok-border)' : 'var(--border)'} />
              <text x="715" y="191" textAnchor="middle" fill={currentRmw.fault ? 'var(--danger)' : currentRmw.done ? 'var(--ok)' : 'var(--text-muted)'} fontSize="10.5" fontWeight="700">
                {currentRmw.fault ? 'RACE CORRUPTED PA6' : currentRmw.done ? 'BOTH PINS EXACT' : 'IN FLIGHT...'}
              </text>

              {/* Connecting lines */}
              <line x1="240" y1="115" x2="260" y2="115" stroke="var(--accent)" strokeWidth="2" />
              <line x1="600" y1="92" x2="620" y2="92" stroke="var(--accent)" strokeWidth="2" />
            </svg>
          </div>

          <div className={`lab-banner ${currentRmw.fault ? 'lab-banner--danger' : currentRmw.done ? 'lab-banner--ok' : ''}`}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.85rem' }}>
              {currentRmw.fault ? (
                <AlertTriangle size={16} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
              ) : currentRmw.done ? (
                <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              ) : (
                <Cpu size={16} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
              )}
              <span>{currentRmw.detail}</span>
            </div>
          </div>

          {raceSummary && (
            <div className={`lab-banner ${raceSummary.lostUpdates > 0 ? 'lab-banner--danger' : 'lab-banner--ok'}`}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.84rem' }}>
                <ShieldCheck size={16} style={{ color: raceSummary.lostUpdates > 0 ? 'var(--danger)' : 'var(--ok)' }} />
                <span>
                  <strong>200-Race Tally ({raceSummary.strategy.toUpperCase()}):</strong>{' '}
                  <span className="mono">{raceSummary.lostUpdates}</span> lost updates ·{' '}
                  <span className="mono">{raceSummary.preserved}</span> preserved ({((raceSummary.lostUpdates / raceSummary.trials) * 100).toFixed(1)}% failure rate)
                </span>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {/* Scenario selector */}
          <div className="lab-banner">
            <div className="prim-controls">
              <button
                type="button"
                className={`step-btn ${barrierScenario === 'irq' ? 'active' : ''}`}
                onClick={() => setBarrierScenario('irq')}
              >
                Scenario A: IRQ Clear + Write Buffer
              </button>
              <button
                type="button"
                className={`step-btn ${barrierScenario === 'volatile' ? 'active' : ''}`}
                onClick={() => setBarrierScenario('volatile')}
              >
                Scenario B: Polling Loop &amp; volatile
              </button>
            </div>
            {barrierScenario === 'irq' ? (
              <div className="prim-controls">
                {(
                  [
                    ['none', 'No Barrier'],
                    ['dmb', 'DMB'],
                    ['dsb', 'DSB'],
                    ['dsb_isb', 'DSB + ISB'],
                  ] as const
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    className={`step-btn ${barrierMode === id ? (id === 'none' || id === 'dmb' ? 'danger-active' : 'active') : ''}`}
                    onClick={() => {
                      setBarrierMode(id);
                      setBarrierStep(0);
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>
            ) : (
              <div className="prim-controls">
                <button
                  type="button"
                  className={`step-btn ${!useVolatile ? 'danger-active' : ''}`}
                  onClick={() => {
                    setUseVolatile(false);
                    setPollCycle(0);
                  }}
                >
                  Without volatile
                </button>
                <button
                  type="button"
                  className={`step-btn ${useVolatile ? 'active' : ''}`}
                  onClick={() => {
                    setUseVolatile(true);
                    setPollCycle(0);
                  }}
                >
                  With volatile
                </button>
              </div>
            )}
          </div>

          {barrierScenario === 'irq' ? (
            <>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                <div className="prim-controls">
                  <button
                    type="button"
                    className="step-btn primary"
                    disabled={barrierStep >= barrierTrace.length - 1}
                    onClick={() => setBarrierStep((s) => Math.min(barrierTrace.length - 1, s + 1))}
                  >
                    <StepForward size={13} /> Step
                  </button>
                  <button
                    type="button"
                    className="step-btn"
                    onClick={() => setBarrierStep(0)}
                  >
                    <RotateCcw size={13} /> Reset
                  </button>
                </div>
                <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  Cycle {currentBarrier.cycle} · Mode: {barrierMode.toUpperCase()}
                </span>
              </div>

              <div className="panel-box" style={{ padding: '0.75rem' }}>
                <svg viewBox="0 0 820 200" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Posted write buffer, APB bridge, and NVIC IRQ line simulation">
                  {/* CPU Pipeline */}
                  <rect x="16" y="24" width="180" height="106" rx="10" fill="var(--bg-subtle)" stroke={currentBarrier.reentered ? 'var(--danger)' : 'var(--accent)'} strokeWidth="2" />
                  <text x="106" y="48" textAnchor="middle" fill="var(--text-muted)" fontSize="11" fontWeight="700">CPU PIPELINE</text>
                  <text x="106" y="80" textAnchor="middle" fill="var(--text)" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)">
                    {currentBarrier.cpuStage.slice(0, 22)}
                  </text>
                  <text x="106" y="102" textAnchor="middle" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-mono)">
                    {barrierMode === 'none' ? 'no barrier' : barrierMode.toUpperCase()}
                  </text>

                  {/* Write Buffer */}
                  <rect x="224" y="24" width="170" height="106" rx="10" fill={currentBarrier.bufferHasWrite ? 'var(--warn-soft)' : 'var(--bg-subtle)'} stroke={currentBarrier.bufferHasWrite ? 'var(--warn)' : 'var(--border)'} strokeWidth="2" style={{ transition }} />
                  <text x="309" y="48" textAnchor="middle" fill="var(--text-muted)" fontSize="11" fontWeight="700">WRITE BUFFER</text>
                  <text x="309" y="82" textAnchor="middle" fill={currentBarrier.bufferHasWrite ? 'var(--warn)' : 'var(--text-muted)'} fontSize="12" fontWeight="700" fontFamily="var(--font-mono)">
                    {currentBarrier.bufferState}
                  </text>
                  <text x="309" y="104" textAnchor="middle" fill="var(--text-faint)" fontSize="10">1-cycle posted accept</text>

                  {/* APB Bridge */}
                  <rect x="422" y="24" width="166" height="106" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
                  <text x="505" y="48" textAnchor="middle" fill="var(--text-muted)" fontSize="11" fontWeight="700">SLOW APB BRIDGE</text>
                  <text x="505" y="82" textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)">
                    {currentBarrier.apbCountdown}
                  </text>
                  <text x="505" y="104" textAnchor="middle" fill="var(--text-faint)" fontSize="10">AHB to APB latency</text>

                  {/* TIM2 peripheral */}
                  <rect x="616" y="24" width="188" height="106" rx="10" fill={currentBarrier.srCleared ? 'var(--ok-soft)' : 'var(--danger-soft)'} stroke={currentBarrier.srCleared ? 'var(--ok)' : 'var(--danger)'} strokeWidth="2" style={{ transition }} />
                  <text x="710" y="48" textAnchor="middle" fill="var(--text-muted)" fontSize="11" fontWeight="700">TIM2 PERIPHERAL</text>
                  <text x="710" y="82" textAnchor="middle" fill={currentBarrier.srCleared ? 'var(--ok)' : 'var(--danger)'} fontSize="12.5" fontWeight="700" fontFamily="var(--font-mono)">
                    UIF = {currentBarrier.srCleared ? '0 (cleared)' : '1 (pending)'}
                  </text>
                  <text x="710" y="104" textAnchor="middle" fill="var(--text-muted)" fontSize="10">0x4000_0010 (SR)</text>

                  {/* Forward arrows */}
                  <line x1="196" y1="77" x2="224" y2="77" stroke="var(--accent)" strokeWidth="2" />
                  <line x1="394" y1="77" x2="422" y2="77" stroke="var(--accent)" strokeWidth="2" />
                  <line x1="588" y1="77" x2="616" y2="77" stroke="var(--accent)" strokeWidth="2" />

                  {/* NVIC IRQ feedback line */}
                  <path
                    d="M 710 130 L 710 166 L 106 166 L 106 130"
                    fill="none"
                    stroke={currentBarrier.irqAsserted ? 'var(--danger)' : 'var(--ok)'}
                    strokeWidth="3"
                    strokeDasharray={currentBarrier.irqAsserted ? 'none' : '6 4'}
                    style={{ transition }}
                  />
                  <rect x="295" y="152" width="230" height="28" rx="14" fill={currentBarrier.irqAsserted ? 'var(--danger-soft)' : 'var(--ok-soft)'} stroke={currentBarrier.irqAsserted ? 'var(--danger)' : 'var(--ok)'} />
                  <text x="410" y="170" textAnchor="middle" fill={currentBarrier.irqAsserted ? 'var(--danger)' : 'var(--ok)'} fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)">
                    NVIC IRQ: {currentBarrier.irqAsserted ? 'HIGH (ASSERTED)' : 'LOW (DEASSERTED)'}
                  </text>
                </svg>
              </div>

              <div
                className={`lab-banner ${
                  currentBarrier.status === 'fault'
                    ? 'lab-banner--danger'
                    : currentBarrier.status === 'ok'
                    ? 'lab-banner--ok'
                    : currentBarrier.status === 'warn'
                    ? 'lab-banner--warn'
                    : ''
                }`}
              >
                <span style={{ fontSize: '0.85rem' }}>{currentBarrier.banner}</span>
              </div>
            </>
          ) : (
            <>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                <div className="prim-controls">
                  <button
                    type="button"
                    className="step-btn primary"
                    disabled={pollCycle >= 6 || loopExited}
                    onClick={() => setPollCycle((c) => c + 1)}
                  >
                    <StepForward size={13} /> Step CPU Cycle
                  </button>
                  <button
                    type="button"
                    className="step-btn"
                    onClick={() => setPollCycle(0)}
                  >
                    <RotateCcw size={13} /> Reset
                  </button>
                </div>
                <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  Cycle {pollCycle} · Hardware READY = {hwReady ? '1' : '0'} · {loopExited ? 'EXITED' : pollCycle >= 5 && !useVolatile ? 'INFINITE LOOP' : 'POLLING'}
                </span>
              </div>

              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Compiler-Lowered ARM Assembly</div>
                  <div className="mono" style={{ fontSize: '0.8rem', lineHeight: 1.7, background: 'var(--bg-code)', padding: '0.65rem 0.8rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)' }}>
                    {!useVolatile ? (
                      <>
                        <div style={{ color: 'var(--danger)' }}>LDR  r0, [r1]        ; hoisted ONCE!</div>
                        <div>TST  r0, #READY_BIT</div>
                        <div style={{ color: pollCycle >= 1 ? 'var(--danger)' : 'var(--text-muted)' }}>.spin:</div>
                        <div style={{ color: pollCycle >= 1 ? 'var(--danger)' : 'var(--text)' }}>  BEQ  .spin         ; never re-reads bus!</div>
                      </>
                    ) : (
                      <>
                        <div>.spin:</div>
                        <div style={{ color: 'var(--ok)' }}>  LDR  r0, [r1]      ; fresh MMIO read</div>
                        <div>  TST  r0, #READY_BIT</div>
                        <div style={{ color: loopExited ? 'var(--ok)' : 'var(--text)' }}>  BEQ  .spin         ; exits once SR=1</div>
                      </>
                    )}
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Live Bus &amp; Core Observation</div>
                  <div className="kv-list">
                    <div className="kv-row">
                      <span style={{ color: 'var(--text-muted)' }}>Peripheral SR[READY]</span>
                      <strong className="mono" style={{ color: hwReady ? 'var(--ok)' : 'var(--warn)' }}>
                        {hwReady ? '1 (hardware ready at cyc 3!)' : '0 (busy)'}
                      </strong>
                    </div>
                    <div className="kv-row">
                      <span style={{ color: 'var(--text-muted)' }}>CPU register r0</span>
                      <strong className="mono" style={{ color: !useVolatile && hwReady ? 'var(--danger)' : loopExited ? 'var(--ok)' : 'var(--text)' }}>
                        {pollCycle === 0 ? '—' : loopExited ? '1 (fresh read!)' : '0 (stale)'}
                      </strong>
                    </div>
                    <div className="kv-row">
                      <span style={{ color: 'var(--text-muted)' }}>Bus reads performed</span>
                      <strong className="mono">{pollCycle === 0 ? 0 : useVolatile ? pollCycle : 1}</strong>
                    </div>
                    <div className="kv-row">
                      <span style={{ color: 'var(--text-muted)' }}>Loop outcome</span>
                      <strong className="mono" style={{ color: loopExited ? 'var(--ok)' : !useVolatile && pollCycle >= 4 ? 'var(--danger)' : 'var(--text-muted)' }}>
                        {loopExited ? 'Clean exit!' : !useVolatile && pollCycle >= 4 ? 'HUNG FOREVER' : 'Spinning...'}
                      </strong>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </CustomLab>
  );
}
