# Curriculum: Compilers

> **Area:** 03 · Programming Languages · **Track:** Formal Grammars & Automata, SIMD Lexing/Parsing, Semantic Analysis & ABIs, SSA Middle-End Optimizations, Loop Transformations & Polyhedral Compilation, Graph-Coloring Backend, Tiered JITs & Concurrent GC, and AI/GPU Compilers (MLIR/Triton/XLA)  
> **Audience:** Graduate students & Staff/Principal Engineers  
> **Format:** 8 Chapters · 8 Bespoke Interactive Labs · Slide Mode (progressive 6-stage reveal) & Reference Mode

---

## Pedagogical Arc & Prerequisite DAG

```
Ch 1 Formal Grammars, Automata & Predictive Parsing
  └──► Ch 2 Zero-Copy Lexing, Pratt & LR Parsing, Lossless CSTs
         └──► Ch 3 Semantic Analysis, Static Types & ABI Data Layout
                └──► Ch 4 SSA IR, Dominance & Dataflow Optimizations
                       └──► Ch 5 Loop Transformations, Dependence Analysis & Polyhedral Compilation
                              └──► Ch 6 Instruction Selection, Register Allocation & Codegen
                                     ├──► Ch 7 Tiered JITs, Runtime Systems & Concurrent GC
                                     └──► Ch 8 AI Compilers (MLIR, XLA, Triton & WebAssembly)
```

---

## Chapter Breakdown & Interactive Labs

### Ch 1 · Formal Grammars, Automata & Predictive Parsing (`06-formal-grammars-automata-basics`)
- **Prerequisites:** None — Chapter 1 starts from formal languages, strings, and tree intuition.
- **Topics & Depth:** Chomsky Hierarchy & Pumping Lemma; Thompson Regex→NFA→Rabin–Scott DFA + Hopcroft Minimization; CFG ambiguity (dangling else/precedence), `FIRST`/`FOLLOW` sets, LL(1) predictive tables & linear-time `RE2`/Rust `regex` lazy DFAs defeating ReDoS.
- **Lab:** `GrammarAutomataParseLab`

### Ch 2 · Zero-Copy Lexing, Parsing & Lossless CSTs (`01-lexing-parsing-ast-lowering`)
- **Prerequisites:** Ch 1 (`comp-06-grammars-automata`)
- **Topics & Depth:** Hand-written zero-allocation scanners vs. DFA table generators (`re2c`/`Ragel`), UTF-8/SIMD scanning; **LL(k) / Pratt** top-down precedence vs. **LR(1)/LALR** shift-reduce; error recovery & Rowan lossless CSTs.
- **Lab:** `PrattAndLrParserLab`

### Ch 3 · Semantic Analysis, Static Types & ABI Data Layout (`07-semantic-analysis-types-abis`)
- **Prerequisites:** Ch 2 (`comp-01-frontend`)
- **Topics & Depth:** Lexical symbol tables & name resolution; static type checking ($\Gamma \vdash e : \tau$), bidirectional inference, subtyping variance; struct alignment/padding, System V AMD64 / `AAPCS64` ABIs, frame pointers (`perf`) & FFI stability.
- **Lab:** `TypeCheckingAndAbiLayoutLab`

### Ch 4 · SSA IR, Dominance Frontiers & Dataflow Optimizations (`02-ssa-ir-dataflow-optimizations`)
- **Prerequisites:** Ch 3 (`comp-07-semantic-types-abi`)
- **Topics & Depth:** Monotone dataflow lattices, **Static Single Assignment (`SSA`)**, Cooper–Harvey–Kennedy **Dominance Frontiers**, minimal $\phi$-placement, GVN, SCCP, LICM, SROA, TBAA & SLP vectorization.
- **Lab:** `SsaDominanceOptLab`

### Ch 5 · Loop Transformations, Dependence Analysis & Polyhedral Compilation (`08-loop-transformations-polyhedral`)
- **Prerequisites:** Ch 4 (`comp-02-ssa-opt`) & Computer Architecture (caches, SIMD)
- **Topics & Depth:** Canonical loop normal form (preheader, header, latch, dedicated exits, LCSSA), basic/derived induction variables & stride-$N$ cache thrashing; iteration space $\mathbb{Z}^d$, RAW/WAR/WAW loop-carried dependences, Distance/Direction vectors, **GCD Test**, **Banerjee Inequality**, & unimodular validity ($U\vec{d} \succ \vec{0}$); **SCEV**, OSR, Unroll-and-Jam, Interchange, Wavefront Skewing, **Loop Tiling**, Fusion/Fission & **Swing Modulo Scheduling** (`ResMII`/`RecMII`); **Polyhedral Compilation** (Farkas lemma, `ISL`) vs. $O(K^2)$ alias runtime guards; **2024–2026 SOTA** (MLIR `affine`/`transform` dialects, Halide/TVM schedule trees, LLVM `VPlan`); Clang `-Rpass-missed=loop-vectorize`, `__restrict__` alias-guard elimination & GEMM L1/L2 cache blocking.
- **Lab:** `LoopDependencePolyhedralLab`

### Ch 6 · Instruction Selection, Register Allocation & Codegen (`03-instruction-selection-regalloc-codegen`)
- **Prerequisites:** Ch 4–5 (`comp-02-ssa-opt`, `comp-08-loop-polyhedral`) & Computer Architecture
- **Topics & Depth:** Maximal Munch / BURS (`SelectionDAG`/`GlobalISel`), **Chaitin–Briggs** graph coloring vs. Linear Scan vs. SSA chordal allocation, ThinLTO, PGO & BOLT layout optimization.
- **Lab:** `GraphColorRegAllocLab`

### Ch 7 · Tiered JITs, Speculative Optimization & Concurrent GC (`04-tiered-jits-runtime-gc`)
- **Prerequisites:** Ch 4–6 (`comp-02`, `comp-08`, `comp-03`) & Concurrency
- **Topics & Depth:** Threaded dispatch, Inline Caches (V8 Shapes), Tiered Compilation + OSR & Deoptimization, Tri-color SATB GC vs. ZGC/Shenandoah concurrent load-barrier compaction.
- **Lab:** `TieredJitAndGcLab`

### Ch 8 · AI Compilers, MLIR, XLA, Triton & WebAssembly (`05-ai-compilers-mlir-triton-xla`)
- **Prerequisites:** Ch 4–6 (`comp-02`, `comp-08`, `comp-03`) & ML Systems
- **Topics & Depth:** **MLIR** progressive dialect lowering, XLA / `torch.compile` Operator Fusion & SRAM tiling, Triton block programming, and Wasm structured-CFG sandboxing in Cranelift.
- **Lab:** `MlirTritonFusionLab`
