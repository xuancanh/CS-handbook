import type { Module } from '@/types/content';
import { physicalSignalingUartSpiI2cTopic } from './physicalSignalingUartSpiI2c';
import { canFdArbitrationAndLabTopic } from './canFdArbitrationAndLab';

export const embModule05SerialBusesCan: Module = {
  id: '05-serial-buses-uart-spi-i2c-canfd',
  number: 5,
  title: 'Serial Buses: UART, SPI, I2C & CAN-FD',
  subtitle:
    'Push-pull, open-drain & differential physics, UART drift & RS-485 turnaround, SPI CPOL/CPHA modes, I2C 9-pulse recovery, CAN-FD arbitration, BRS bit timing, CAN XL & 10BASE-T1S',
  prerequisites: 'Ch. 1–4 (MCU GPIO, clocks, timers, DMA & interrupts)',
  status: 'ready',
  topics: [physicalSignalingUartSpiI2cTopic, canFdArbitrationAndLabTopic],
};
