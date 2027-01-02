import type { Module } from '@/types/content';
import { rtosArchitecturesAndMemoryTopic } from './rtosArchitecturesAndMemory';
import { priorityProtocolsAndWcetTopic } from './priorityProtocolsAndWcet';

export const embModule06RtosWcet: Module = {
  id: '06-rtos-internals-priority-inheritance-wcet',
  number: 6,
  title: 'RTOS Internals, Priority Inheritance & WCET',
  subtitle:
    'Superloops vs. FreeRTOS/Zephyr vs. Rust Embassy, static memory pools, tickless idle sleep, Priority Inheritance and Ceiling Protocols, worst-case execution time (WCET), Response-Time Analysis, and stack watermarking.',
  prerequisites:
    'Chapter 1–5 (Microcontroller memory maps, interrupts, NVIC, timers, and DMA basics).',
  status: 'ready',
  topics: [
    rtosArchitecturesAndMemoryTopic,
    priorityProtocolsAndWcetTopic,
  ],
};
