import type { Module } from '@/types/content';
import { ptraceBreakpointsAndWatchpointsTopic } from './ptraceBreakpointsAndWatchpoints';
import { dwarfSymbolsCfiAndSplitDwarfTopic } from './dwarfSymbolsCfiAndSplitDwarf';
import { triageCoreDumpsAndRrTimeTravelTopic } from './triageCoreDumpsAndRrTimeTravel';

export const devtoolsModule06DebuggersRr: Module = {
  id: '06-debuggers-dwarf-time-travel-rr',
  number: 6,
  title: 'Debuggers, Symbolization & Deterministic Time-Travel Replay (gdb/lldb/rr)',
  subtitle:
    'Process control via ptrace(PTRACE_ATTACH/SEIZE/SINGLESTEP), software INT3 (0xCC) patching vs. x86 DR0–DR3/DR7 hardware watchpoints, DWARF (.debug_info DIEs, -O2 location lists, .eh_frame CFI unwinding, -gsplit-dwarf/.dwp, debuginfod), gdb/lldb core-dump triage, and Mozilla rr deterministic record-and-replay (reverse-continue/reverse-watchpoint).',
  prerequisites:
    'Chapter 5 (Build Systems & Debug Prefix Mapping); ELF sections, CPU registers, and ptrace are introduced from first principles in Section 6.1.',
  status: 'ready',
  topics: [
    ptraceBreakpointsAndWatchpointsTopic,
    dwarfSymbolsCfiAndSplitDwarfTopic,
    triageCoreDumpsAndRrTimeTravelTopic,
  ],
};
