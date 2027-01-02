import type { Module } from '@/types/content';
import { powerModesAndCoulombBudgetsTopic } from './powerModesAndCoulombBudgets';
import { wirelessProtocolsAndLwipTsnTopic } from './wirelessProtocolsAndLwipTsn';

export const embModule07PowerWireless: Module = {
  id: '07-low-power-energy-budgets-wireless-lwip',
  number: 7,
  title: 'Low-Power Design, Energy Budgets, Wireless & LwIP/TSN',
  subtitle:
    'Sleep, Deep-Sleep, and Shutdown modes, RTC wakeups, brown-out detection, battery coulomb budgets, BLE GATT duty cycles, Thread/Matter and LoRaWAN links, and zero-copy LwIP Ethernet with TSN.',
  prerequisites:
    'Chapter 6 (Tickless idle sleep, RTOS timers, and interrupt-driven wakeups).',
  status: 'ready',
  topics: [
    powerModesAndCoulombBudgetsTopic,
    wirelessProtocolsAndLwipTsnTopic,
  ],
};
