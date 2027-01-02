import type { Module } from '@/types/content';
import { debugProbesTraceAndLogicTopic } from './debugProbesTraceAndLogic';
import { hardFaultPostmortemsAndHilTopic } from './hardFaultPostmortemsAndHil';

export const embModule10BringupHil: Module = {
  id: '10-bringup-swd-trace-hardfault-hil',
  number: 10,
  title: 'Bring-Up, SWD/ETM Trace, HardFaults & HIL CI',
  subtitle:
    'SWD/JTAG bring-up, SWO/ITM and Segger RTT streaming, ARM ETM instruction trace, logic-analyzer protocol decoding, Cortex-M HardFault postmortems (CFSR/HFSR/MMFAR), and Renode/QEMU HIL CI rigs.',
  prerequisites:
    'Chapter 6–9 (Cortex-M exception stacking, MPU guards, static stacks, and watchdogs).',
  status: 'ready',
  topics: [
    debugProbesTraceAndLogicTopic,
    hardFaultPostmortemsAndHilTopic,
  ],
};
