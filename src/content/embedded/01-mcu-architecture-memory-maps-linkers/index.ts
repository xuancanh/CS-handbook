import type { Module } from '@/types/content';
import { mcuArchitectureAndMemoryMapsTopic } from './mcuArchitectureAndMemoryMaps';
import { elfSectionsLinkerScriptsAndCrt0Topic } from './elfSectionsLinkerScriptsAndCrt0';

export const embModule01McuLinkerStartup: Module = {
  id: '01-mcu-architecture-memory-maps-linkers',
  number: 1,
  title: 'MCU Architecture, Memory Maps & Linker Startup',
  subtitle:
    'Harvard vs. Von Neumann bus matrices, fixed Cortex-M 4 GB memory maps vs. RISC-V SoCs, Flash wait-states & ART prefetching, dual stack pointers (MSP/PSP) with MSPLIM/PSPLIM, ELF sections & VMA/LMA relocation, GNU ld linker scripts, Reset_Handler/crt0, interactive boot simulator, flip-link/MPU guards, CHERIoT, and staff boot triage.',
  prerequisites:
    'Basic C pointers, binary/hex arithmetic, and familiarity with CPU registers and the call stack.',
  status: 'ready',
  topics: [
    mcuArchitectureAndMemoryMapsTopic,
    elfSectionsLinkerScriptsAndCrt0Topic,
  ],
};
