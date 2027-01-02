import type { Subject } from '@/types/content';
import { embModule01McuLinkerStartup } from './01-mcu-architecture-memory-maps-linkers';
import { embModule02MmioBarriers } from './02-mmio-volatile-memory-barriers-hal';
import { embModule03TimersPwmAdc } from './03-clocks-plls-timers-pwm-adc-dac';
import { embModule04NvicDmaCache } from './04-interrupts-nvic-dma-cache-coherency';
import { embModule05SerialBusesCan } from './05-serial-buses-uart-spi-i2c-canfd';
import { embModule06RtosWcet } from './06-rtos-internals-priority-inheritance-wcet';
import { embModule07PowerWireless } from './07-low-power-energy-budgets-wireless-lwip';
import { embModule08FotaWatchdogSec } from './08-fota-mcuboot-watchdogs-trustzone';
import { embModule09SafetyLockstep } from './09-safety-critical-iso26262-lockstep-ecc';
import { embModule10BringupHil } from './10-bringup-swd-trace-hardfault-hil';

export const embeddedSystemsSubject: Subject = {
  id: 'embedded-systems',
  title: 'Embedded Systems',
  shortTitle: 'Embedded',
  description:
    'Complete 10-chapter Embedded Systems course: MCU Architecture, Memory Maps & Linker Startup (Harvard vs. Von Neumann, Cortex-M 4 GB Memory Map vs. RISC-V SoCs, Flash Wait-States, MSP/PSP, ELF VMA/LMA, GNU ld, Reset_Handler/crt0 & flip-link/CHERIoT), MMIO, Volatile, Memory Barriers & Safe HALs (Atomic BSRR, Volatile Contract, DMB/DSB/ISB Barriers & Rust Type-State HALs), Clocks, PLLs, Timers, PWM, ADC & DAC (Oscillators, PLL Synthesis, Dead-Time Motor PWM, SAR vs. Sigma-Delta ADCs, RC Settling & VREFINT Calibration), Interrupts, NVIC, DMA & Cache Coherency (Hardware Stacking, Tail-Chaining, BASEPRI, Lock-Free SPSC Rings, Ping-Pong/Scatter-Gather DMA & 32-Byte L1 D-Cache Coherency), Serial Buses (Push-Pull/Open-Drain/Differential Physics, UART/RS-485, SPI CPOL/CPHA, I2C Recovery, CAN-FD Arbitration, BRS Bit Timing, CAN XL & 10BASE-T1S), RTOS Internals, Priority Inheritance & WCET (Superloops vs. FreeRTOS/Zephyr vs. Rust Embassy, Static Pools, Tickless Idle, PIP/PCP, WCET, Response-Time Analysis & Stack Watermarking), Low-Power Design, Energy Budgets, Wireless & LwIP/TSN (Sleep/Deep-Sleep/Shutdown, RTC Wakeups, BOD, Coulomb Budgets, BLE GATT, Thread/Matter, LoRaWAN & Zero-Copy LwIP/TSN), FOTA, MCUboot, Watchdogs & TrustZone-M Security (IWDG/WWDG, Dual-Bank A/B Updates, Atomic Trailers, Anti-Rollback, TrustZone-M, Signed Boot & SWD/Glitch Defense), Safety-Critical Systems (ISO 26262 ASIL, DO-178C DAL, Dual-Core Lockstep, SECDED ECC/Scrubbing, MISRA-C, Ferrocene Rust & Classic Postmortems), and Bring-Up, SWD/ETM Trace, HardFaults & HIL CI (SWD/JTAG, SWO/ITM, Segger RTT, ETM Trace, Logic Analyzers, CFSR/HFSR/MMFAR Postmortems & Renode/QEMU HIL Rigs).',
  status: 'active',
  modules: [
    { ...embModule01McuLinkerStartup, number: 1 },
    { ...embModule02MmioBarriers, number: 2 },
    { ...embModule03TimersPwmAdc, number: 3 },
    { ...embModule04NvicDmaCache, number: 4 },
    { ...embModule05SerialBusesCan, number: 5 },
    { ...embModule06RtosWcet, number: 6 },
    { ...embModule07PowerWireless, number: 7 },
    { ...embModule08FotaWatchdogSec, number: 8 },
    { ...embModule09SafetyLockstep, number: 9 },
    { ...embModule10BringupHil, number: 10 },
  ],
};
