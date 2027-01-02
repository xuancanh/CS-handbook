import type { Module } from '@/types/content';
import { watchdogsAndDualBankFotaTopic } from './watchdogsAndDualBankFota';
import { trustZoneSignedBootAndTamperTopic } from './trustZoneSignedBootAndTamper';

export const embModule08FotaWatchdogSec: Module = {
  id: '08-fota-mcuboot-watchdogs-trustzone',
  number: 8,
  title: 'FOTA, MCUboot, Watchdogs & TrustZone-M Security',
  subtitle:
    'Independent vs. windowed watchdogs, dual-bank A/B flash updates with MCUboot, atomic trailer flags, anti-rollback counters, ARM TrustZone-M isolation, signed bootloaders, and SWD/glitch defense.',
  prerequisites:
    'Chapter 6–7 (Flash memory layout, reset vectors, and brown-out-safe firmware operations).',
  status: 'ready',
  topics: [
    watchdogsAndDualBankFotaTopic,
    trustZoneSignedBootAndTamperTopic,
  ],
};
