import type { Subject } from '@/types/content';
import { dlModule01CodesCmos } from './01-number-systems-codes-cmos-switches';
import { dlModule02BooleanKmaps } from './02-boolean-algebra-kmaps-minimization';
import { dlModule03CombHazards } from './03-combinational-blocks-hazards-glitches';
import { dlModule04ArithmeticCircuits } from './04-arithmetic-circuits-prefix-adders-multipliers';
import { dlModule05SequentialFlipFlops } from './05-sequential-latches-flipflops-counters';
import { dlModule06FsmDatapath } from './06-fsms-mealy-moore-datapath-controller';
import { dlModule07TimingCdc } from './07-timing-sta-metastability-cdc-fifos';
import { dlModule08MemoryFpga } from './08-memory-arrays-sram-tcam-fpga-fabrics';
import { dlModule09RtlSkidFormal } from './09-systemverilog-rtl-pipelines-formal-sva';

export const digitalLogicSubject: Subject = {
  id: 'digital-logic',
  title: 'Digital Logic',
  shortTitle: 'Digital Logic',
  description:
    'Complete 9-chapter Digital Logic course: Number Systems, Binary Codes & CMOS Switches (positional radix arithmetic, two\'s complement wraparound, BCD, Gray codes, Qm.n fixed-point, nMOS/pMOS switches, CMOS NAND/NOR sizing, noise margins & GAA power), Boolean Algebra, K-Maps & Logic Minimization (Huntington axioms, De Morgan duality, canonical SOP/POS, 2-5 variable K-Maps with don\'t-cares, Quine-McCluskey/Petrick/Espresso, NAND/NOR universality & AIG/e-graph synthesis), Combinational Blocks, Hazards & Glitches (muxes, Shannon expansion, decoders, priority encoders, barrel shifters, comparators, Static-1/0 & Dynamic hazards & consensus elimination), Arithmetic Circuits (ripple-carry, CLA, associative prefix operator, Kogge-Stone/Brent-Kung/Han-Carlson/Ling adders, 3:2 carry-save Wallace trees, Radix-4 Booth multipliers & ALU Z/N/C/V flags), Sequential Logic (SR/D latches, transparency races, master-slave D-FFs, setup/hold/recovery/removal timing, reset synchronizers, ripple/synchronous counters & LFSRs), FSMs & Datapath-Controller Partitioning (6-tuples, Mealy vs. Moore latency/glitches, binary/Gray/one-hot/Johnson encoding, state minimization & HLSM/FSMD), Static Timing Analysis, Metastability & CDC Async FIFOs (setup/hold inequalities, skew/jitter, multi-cycle/false paths, MTBF physics, 2-FF/toggle synchronizers & Cummings Gray-coded async FIFOs), Memory Arrays & FPGA Fabrics (ROM/PLA/PAL, 6T SRAM, 1T1C DRAM, CAM/TCAM, LUT-6, carry chains, BRAM/DSP & ASIC vs. FPGA PPA), and SystemVerilog RTL, Elastic Pipelines & Formal Verification (blocking vs. non-blocking semantics, inferred latch traps, ready/valid skid buffers, systolic arrays, Verilator, SVA, SymbiYosys & Chisel/CIRCT).',
  status: 'active',
  modules: [
    { ...dlModule01CodesCmos, number: 1 },
    { ...dlModule02BooleanKmaps, number: 2 },
    { ...dlModule03CombHazards, number: 3 },
    { ...dlModule04ArithmeticCircuits, number: 4 },
    { ...dlModule05SequentialFlipFlops, number: 5 },
    { ...dlModule06FsmDatapath, number: 6 },
    { ...dlModule07TimingCdc, number: 7 },
    { ...dlModule08MemoryFpga, number: 8 },
    { ...dlModule09RtlSkidFormal, number: 9 },
  ],
};
