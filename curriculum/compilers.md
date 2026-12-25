# Curriculum: Compilers

> **Area:** 03 · Programming Languages · **Track:** Frontends, SSA Middle-End Optimizations, Graph-Coloring Backend, Tiered JITs & Concurrent GC, and AI/GPU Compilers (MLIR/Triton/XLA)  
> **Audience:** Graduate students & Staff/Principal Engineers  
> **Format:** 5 Chapters · 5 Bespoke Interactive Labs · Slide Mode (progressive 4-altitude reveal) & Reference Mode

---

## Pedagogical Arc & Prerequisite DAG

```
Ch 1 Lexing, Parsing & Typed AST Lowering
  └──► Ch 2 SSA IR, Dominance & Dataflow Optimizations
         └──► Ch 3 Instruction Selection, Register Allocation & Codegen
                ├──► Ch 4 Tiered JITs, Runtime Systems & Concurrent GC
                └──► Ch 5 Polyhedral / AI Compilers (MLIR, XLA, Triton & Wasm)
```

---

## Chapter Breakdown & Interactive Labs

### Ch 1 · Lexing, Parsing & Semantic AST Lowering (`01-lexing-parsing-ast-lowering`)
- **Prerequisites:** Finite automata / Grammars & Data Structures (trees, hash tables)
- **Topics & Depth:**
  - Hand-written zero-allocation scanners vs. DFA table generators (`re2c`/`Ragel`), UTF-8/SIMD string scanning.
  - **LL(k) / Recursive Descent** + **Pratt Top-Down Operator Precedence Parsing** (why `rustc`/`clang`/`go` avoid parser generators) vs. **LR(1)/LALR** shift-reduce tables + conflict resolution.
  - Error recovery (panic-mode synchronization & Rowan lossless CSTs), Symbol Resolution, **Bidirectional / Hindley–Milner** type checking, and lowering AST → Typed High-Level IR + Control-Flow Graph (**CFG**).
- **Lab:** `PrattAndLrParserLab` — Step-0 POE Pratt binding-power precedence climbing vs. Shift-Reduce stack-and-lookahead conflict resolver.

### Ch 2 · SSA IR, Dominance Frontiers & Dataflow Optimizations (`02-ssa-ir-dataflow-optimizations`)
- **Prerequisites:** Ch 1 (`comp-01-frontend`)
- **Topics & Depth:**
  - Monotone **Dataflow Analysis Lattices** (Reaching Definitions, Live Variables, Available Expressions) and worklist fixed-point convergence.
  - **Static Single Assignment (SSA)** vs. CPS/Sea-of-Nodes: Dominator trees, Lengauer–Tarjan / Cooper–Harvey–Kennedy **Dominance Frontiers**, minimal **$\phi$-node placement**, and block arguments (`Cranelift`/`MLIR`).
  - Core Middle-End Passes: **GVN** (Global Value Numbering), **SCCP** (Sparse Conditional Constant Propagation), **LICM**, **Escape Analysis** / **SROA** (Scalar Replacement of Aggregates), Alias Analysis (`TBAA`), and Vectorization (**SLP** & Loop).
- **Lab:** `SsaDominanceOptLab` — Step-0 POE Dominator Tree + Dominance Frontier $\phi$ insertion & SCCP dead-branch pruning trace.

### Ch 3 · Instruction Selection, Register Allocation & Codegen (`03-instruction-selection-regalloc-codegen`)
- **Prerequisites:** Ch 2 (`comp-02-ssa-opt`) & Computer Architecture (ISAs, ABI, pipelining)
- **Topics & Depth:**
  - **Instruction Selection**: Maximal Munch tree-tiling vs. BURS DP (`ISel` DAGs in LLVM `SelectionDAG`/`GlobalISel`) & instruction scheduling for latency.
  - **Register Allocation**: Liveness interference graphs, **Chaitin–Briggs** graph coloring (`Simplify → Spill → Select` coalescing & rematerialization) vs. **Linear Scan** (JIT speed vs. `-O3` throughput) vs. **SSA Puzzle / Register-File Allocation** (chordal graphs!).
  - Target Lowering: **System V AMD64 / AAPCS64 ABIs**, tail-call optimization, **Link-Time Optimization (`LTO` / `ThinLTO`)**, **PGO & BOLT** binary layout optimization, and DWARF debug preservation.
- **Lab:** `GraphColorRegAllocLab` — Step-0 POE Chaitin–Briggs 4-color / 3-register Simplify-Spill-Select graph coloring & coalescing simulator.

### Ch 4 · Tiered JITs, Speculative Optimization & Concurrent GC (`04-tiered-jits-runtime-gc`)
- **Prerequisites:** Ch 2–3 (`comp-02`, `comp-03`) & Concurrency
- **Topics & Depth:**
  - Interpreter dispatch (switch vs. **threaded code** / computed `goto`), **Inline Caching (Monomorphic / Polymorphic / Megamorphic)** & **V8 Hidden Classes / Shapes**.
  - **Tiered Compilation** (Ignition → Sparkplug → Maglev → TurboFan; HotSpot C1/C2): **OSR** (On-Stack Replacement), speculative type-guard assumptions & **Deoptimization** stack-frame reconstruction.
  - **Tracing Garbage Collection**: Tri-color marking invariant, generational write barriers (card tables), **ZGC / Shenandoah** concurrent colored-pointer & load-barrier compaction achieving sub-millisecond pauses vs. Reference Counting + Cycle Collectors.
- **Lab:** `TieredJitAndGcLab` — Step-0 POE V8 Inline-Cache specialization + OSR deoptimization bailout & Tri-Color SATB Write-Barrier trace.

### Ch 5 · AI Compilers, MLIR, XLA, Triton & WebAssembly (`05-ai-compilers-mlir-triton-xla`)
- **Prerequisites:** Ch 2–3 (`comp-02`, `comp-03`) & ML Systems (FlashAttention / GPUs)
- **Topics & Depth:**
  - **MLIR (Multi-Level Intermediate Representation)** (Lattner et al. 2021): extensible Dialects (`linalg`, `scf`, `affine`, `nvgpu`), progressive lowering preventing the $N \times M$ frontend-backend matrix explosion.
  - **Tensor Graph & Polyhedral Optimization**: **XLA / `torch.compile` (TorchDynamo + Inductor)** algebraic simplification, **Operator Fusion** (elementwise epilogue + SRAM tiling avoiding HBM round-trips), and **Loop Tiling / Skewing**.
  - **Triton Blocked-Programming Model** (Tillet et al. 2019): warp-level shared-memory layout synthesis, bank-conflict padding, and **WebAssembly (`Wasm`)** structured-CFG validation + **Wasmtime / Cranelift** sandbox bounds elimination (`Spectre`/guard pages).
- **Lab:** `MlirTritonFusionLab` — Step-0 POE MLIR Dialect Lowering (`linalg → scf → gpu`) & XLA/Inductor Operator Fusion SRAM vs. HBM bandwidth trace.
