import type { Module } from '@/types/content';
import { rtlSemanticsAndSkidTopic } from './rtlSemanticsAndSkid';
import { systolicFormalAndChiselTopic } from './systolicFormalAndChisel';

export const dlModule09RtlSkidFormal: Module = {
  id: '09-systemverilog-rtl-pipelines-formal-sva',
  number: 9,
  title: 'SystemVerilog RTL, Elastic Pipelines & Formal Verification',
  subtitle:
    'Blocking (=) vs. non-blocking (<=) semantics, inferred latch traps, ready/valid elastic skid buffers, systolic array RTL, Verilator, SVA assertions, SymbiYosys formal equivalence, Chisel/CIRCT, and interactive skid buffer lab.',
  prerequisites:
    'Chapters 6–8 (FSMs, STA/CDC & FPGA/Memory Building Blocks).',
  status: 'ready',
  topics: [
    rtlSemanticsAndSkidTopic,
    systolicFormalAndChiselTopic,
  ],
};
