# Curriculum: Compilers

> **Area:** 03 · Programming Languages · **Track:** Formal Grammars & Automata, SIMD Lexing/Parsing, Semantic Analysis & ABIs, SSA Middle-End Optimizations, Loop Transformations & Polyhedral Compilation, Interprocedural Analysis & Points-To Aliasing, Graph-Coloring Backend, Object Linking & Coroutine/Exception Lowering, E-Graphs & Formal Verification (`Alive2` / `Salsa`), Tiered JITs & Concurrent GC, and AI/GPU Compilers (MLIR/Triton/XLA)  
> **Audience:** Graduate students & Staff/Principal Engineers  
> **Format:** 11 Chapters · 11 Bespoke Interactive Labs · Slide Mode (progressive 6-stage reveal) & Reference Mode

---

## Pedagogical Arc & Prerequisite DAG

```
Ch 1 Formal Grammars, Automata & Predictive Parsing
  └──► Ch 2 Zero-Copy Lexing, Pratt & LR Parsing, Lossless CSTs
         └──► Ch 3 Semantic Analysis, Static Types & ABI Data Layout
                └──► Ch 4 SSA IR, Dominance & Dataflow Optimizations
                       ├──► Ch 5 Loop Transformations, Dependence Analysis & Polyhedral Compilation
                       │      └──► Ch 6 Interprocedural Analysis, Points-To Aliasing & Whole-Program Optimization
                       │             ├──► Ch 7 Instruction Selection, Register Allocation & Codegen
                       │             │      ├──► Ch 8 Object Emission, Linking, Exceptions & Coroutines
                       │             │      ├──► Ch 10 Tiered JITs, Runtime Systems & Concurrent GC
                       │             │      └──► Ch 11 AI Compilers (MLIR, XLA, Triton & WebAssembly)
                       │             └──► Ch 9 Equality Saturation (E-Graphs), Superoptimization & Formal Verification
                       └──► Ch 9 Equality Saturation (E-Graphs), Superoptimization & Formal Verification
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

### Ch 6 · Interprocedural Analysis, Points-To Aliasing & Whole-Program Optimization (`09-ipa-points-to-devirtualization`)
- **Prerequisites:** Ch 4–5 (`comp-02-ssa-opt`, `comp-08-loop-polyhedral`)
- **Topics & Depth:** Why intraprocedural SSA stalls across calls & heaps; Call-graph construction (`CHA`, `RTA`, `VTA`); **Andersen ($O(N^3)$ inclusion) vs. Steensgaard ($O(N\alpha(N))$ unification)** points-to lattices + **Abstract Interpretation** bridge (Galois connections, widening $\nabla$, narrowing $\Delta$); `k-CFA` vs. object & field sensitivity; IPCP/IPSCCP, inlining cost models, Whole-Program Devirtualization (`WPD`), Connection-Graph Escape Analysis; 32 KiB L1i cache bloat & ThinLTO summary precision boundaries; **2024–2026 SOTA** (`MLGO` ML-guided inlining & `FatLTO` dual-payload objects); auditing `-Rpass=inline`, `-Rpass=wholeprogramdevirt` & L1i misses in production.
- **Lab:** `IpaPointsToLab`

### Ch 7 · Instruction Selection, Register Allocation & Codegen (`03-instruction-selection-regalloc-codegen`)
- **Prerequisites:** Ch 4–6 (`comp-02-ssa-opt`, `comp-08-loop-polyhedral`, `comp-09-ipa-points-to`) & Computer Architecture
- **Topics & Depth:** Maximal Munch / BURS (`SelectionDAG`/`GlobalISel`), **Chaitin–Briggs** graph coloring vs. Linear Scan vs. SSA chordal allocation, ThinLTO, PGO & BOLT layout optimization.
- **Lab:** `GraphColorRegAllocLab`

### Ch 8 · Object Emission, Linking Mechanics, Zero-Cost Exceptions & Coroutine Lowering (`10-object-linking-exceptions-coroutines`)
- **Prerequisites:** Ch 7 (`comp-03-backend`) & Ch 3 (`comp-07-semantic-types-abi`)
- **Topics & Depth:** Assembly to relocatable ELF `.o` sections (`.text`, `.rodata`, `.data`, `.bss`, `.rela.text`); strong/weak symbols & `COMDAT` (`SHT_GROUP`) / ODR traps; `PIC`/`GOT`/`PLT` lazy binding vs. `-fno-plt` + Full `RELRO` (`BIND_NOW`); **`--gc-sections` / `lld` / `mold`** parallel linking; Itanium C++ ABI two-phase unwinding (**`.eh_frame` / LSDA**) & unwind-table bloat vs. `-fno-exceptions`; **`LLVM CoroSplit` & HALO** stackless coroutine lowering + heap-elision cliffs; **2024–2026 SOTA** (GNU `SFrame` `.sframe` O(1) unwinding & `musttail` symmetric transfer); `readelf` `.eh_frame` / `.plt` audits.
- **Lab:** `LinkingCoroLoweringLab`

### Ch 9 · Equality Saturation (E-Graphs), Superoptimization & Formal Verification (`11-egraphs-superopt-formal-verification`)
- **Prerequisites:** Ch 4 (`comp-02-ssa-opt`) & Ch 6 (`comp-09-ipa-points-to`)
- **Topics & Depth:** Phase-ordering paradox & silent miscompilation; Congruence closure & E-graph invariants; **Equality Saturation (`egg` deferred `rebuild()`, `egglog`)**, DAG extraction NP-hardness, enumerative CEGIS (`Souper`) & MCMC stochastic (`STOKE`) superoptimization; **`Alive2`** SMT translation validation ($T \sqsubseteq S$, `undef`/`poison`/UB & `nsw`/`nuw`/`freeze` traps); **Incremental Query Compilers (`Salsa` Red–Green / LSP)** architectural bridge; **2024–2026 SOTA** (Cranelift acyclic `aegraphs`, `egglog`, MLIR `eqsat`); isolating real LLVM miscompiles via `-opt-bisect-limit`, `llvm-reduce` & `alive-tv`.
- **Lab:** `EGraphAlive2Lab`

### Ch 10 · Tiered JITs, Speculative Optimization & Concurrent GC (`04-tiered-jits-runtime-gc`)
- **Prerequisites:** Ch 4, 5, 7 & 8 (`comp-02`, `comp-08`, `comp-03`, `comp-10`) & Concurrency
- **Topics & Depth:** Threaded dispatch, Inline Caches (V8 Shapes), Tiered Compilation + OSR & Deoptimization, Tri-color SATB GC vs. ZGC/Shenandoah concurrent load-barrier compaction.
- **Lab:** `TieredJitAndGcLab`

### Ch 11 · AI Compilers, MLIR, XLA, Triton & WebAssembly (`05-ai-compilers-mlir-triton-xla`)
- **Prerequisites:** Ch 4, 5, 7 & 9 (`comp-02`, `comp-08`, `comp-03`, `comp-11`) & ML Systems
- **Topics & Depth:** **MLIR** progressive dialect lowering, XLA / `torch.compile` Operator Fusion & SRAM tiling, Triton block programming, and Wasm structured-CFG sandboxing in Cranelift.
- **Lab:** `MlirTritonFusionLab`
