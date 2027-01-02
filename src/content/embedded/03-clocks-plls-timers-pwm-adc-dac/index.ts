import type { Module } from '@/types/content';
import { clocksPllsAndTimersTopic } from './clocksPllsAndTimers';
import { adcDacCalibrationAndLabTopic } from './adcDacCalibrationAndLab';

export const embModule03TimersPwmAdc: Module = {
  id: '03-clocks-plls-timers-pwm-adc-dac',
  number: 3,
  title: 'Clocks, PLLs, Timers, PWM, ADC & DAC',
  subtitle:
    'Oscillators, PLL synthesis, Flash wait states, complementary dead-time motor PWM, SAR vs. ΔΣ ADCs, RC settling, DAC topologies, and VREFINT calibration.',
  prerequisites: 'Chapters 1–2 (Cortex-M architecture, GPIO/MMIO, volatile register access, interrupts)',
  status: 'ready',
  topics: [clocksPllsAndTimersTopic, adcDacCalibrationAndLabTopic],
};
