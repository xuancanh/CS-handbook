# 4-Persona Independent Audit — P2 Expanded Engineering Subjects (`compilers 01..07`, `ir 01..06`, `webdev 01..07`, `perf 01..06`, `testing 01..06`, `parallel 01..06`)

> Generated independently per `REVIEW_GUIDANCE.md` (6-Stage Full-Spectrum Mandate).

---

## Persona 1 — Tenured CS Professor / PhD PC Chair

# Persona 1 Independent Audit Report — Tenured CS Professor / PhD PC Chair
**Audit Target:** `P2 Expanded Engineering Subjects` (`compilers 01..07`, `ir 01..06`, `webdev 01..07`, `perf 01..06`, `testing 01..06`, `parallel 01..06`)  
**Rubric:** `REVIEW_GUIDANCE.md §2` (6-Stage Full Spectrum, Canonical Stack, Anti-Compression, Formal Rigor, Impossibility/Lower Bounds, Landmark + Modern Research Lineage, Principle vs. Implementation Separation)

---

## Executive Summary & PhD Qual Grades

| Subject | Ch | PhD Qual Grade | Bottom-Missing / Middle-Compressed / Top-Missing Check | Core Verdict |
|---|---:|---|---|---|
| **Compilers (`compilers`)** | 7 | **A-** | **None** (Wave-1 Ch 1 `06` & Ch 3 `07` close the formal grammar & typing gaps cleanly) | Strong graduate compiler theory (Chomsky/Pumping, Thompson/Hopcroft, $\Gamma \vdash e : \tau$ + Progress/Preservation, Kildall lattices, Cytron/CHK dominance frontiers, Chaitin–Briggs, SSA chordal coloring, MLIR/Triton). Needs **P0** chapter/section renumbering + **P1** deduplication of Ch 2 (`01`) vs. Ch 3 (`07`) typing/ABI overlap and addition of Rice's theorem + Braun SSA / GLR-Earley bounds. |
| **Information Retrieval (`ir`)** | 6 | **A-** | **None** (Ch 1 `04`, Ch 4 `05`, Ch 5 `06` round out Boolean/VSM/Eval, Crawling/PageRank/HITS, and LTR) | Rigorous end-to-end coverage from Cranfield evaluation & Perron–Frobenius PageRank to Block-Max WAND, LambdaMART $|\Delta\text{NDCG}|$, IPS debiasing, ColBERT, and RRF. Needs **P0** renumbering of `01..03`, **P1** addition of **Zipf's Law & Heaps' Law** plus standalone **Query Likelihood / Dirichlet LM smoothing**, and a minor clarity note on `IDCG@3 = 8.893` in `ir/06`. |
| **Web Development (`webdev`)** | 7 | **B+** | **Minor Middle-Gap in Browser Security** (`CSRF`, `Clickjacking`, `XS-Leaks` missing from Ch 6 `04`) | Surprisingly rigorous systems-and-PL treatment (CSS cascade/BFC/stacking, LayoutNG/compositor, closures/promises/microtasks, Zhang–Shasha $O(n^3) \to O(n)$ VDOM, push-pull glitch-free Signals DAG, HTTP caching/SWR/Vary, Spectre/COOP/COEP, WebTransport/ICE/STUN/TURN). Needs **P0** renumbering of `01..04` + **P1** formal threat-model closure for `CSRF` / `frame-ancestors` / `XS-Leaks`. |
| **Performance Engineering (`perf`)** | 6 | **A-** | **None** (Ch 1 `04`, Ch 4 `05`, Ch 6 `06` close fundamentals, allocators/VM/IO, and continuous profiling) | Outstanding queueing & measurement rigor (Amdahl/Gustafson/USL, Little's Law, $M/M/1$, Kingman $G/G/1$, Pollaczek–Khinchin $M/G/1$, Erlang-C $M/M/c$, Coordinated Omission, HdrHistogram/DDSketch, Intel TMA, eBPF `.eh_frame`/ORC/SFrame, Mann–Whitney $U$ / E-Divisive). Needs **P0** renumbering of `01..03` & `05..06` and **P1** symbol disambiguation for $W$ (`sojourn time` in `04` vs. `queue wait time` in `01`). |
| **Software Testing (`testing`)** | 6 | **A-** | **None** (Ch 1 `04`, Ch 3 `05`, Ch 6 `06` cleanly bridge black-box foundations through DPOR & CI) | Deep formal & systems verification breadth (Dijkstra bound, RIP model, EP/BVA/t-wise, Chow FSM, coverage subsumption lattice, MC/DC $N+1$ vectors, Mutant Schemata + TCE, QuickCheck/Hypothesis choice-sequence shrinking, Böhme Markov fuzzing, DST/VOPR, TSan vector clocks, Flanagan–Godefroid DPOR). Needs **P0** renumbering of `01..03` and replacement of the concrete-looking `# CVE-2024-1042` placeholder comment in `testing/06`. |
| **Parallel Computing (`parallel`)** | 6 | **B+** | **None** (Ch 1 `04`, Ch 4 `05`, Ch 6 `06` close SIMD/MESI, OpenMP/NUMA/stencils/SpMV, and MPI/$\alpha$-$\beta$) | Excellent theoretical backbone (Work–Span DAGs, Brent's Theorem, Graham's anomaly, Blelloch scan, Cole's $O(\log n)$ merge sort, Chase–Lev weak-memory deque, Merrill–Garland Merge-Based SpMV, GPU SIMT/Roofline, Hockney $\alpha$-$\beta$ & Rabenseifner/Bruck). **P0 Prerequisite Inversion**: Ch 4 (`05`) explicitly lists Ch 5 (`03`) Roofline as a prerequisite! Also needs **P0** renumbering of `01..03` and **P1** Valiant **BSP** / Culler **LogP** model comparison. |

---

## Cross-Subject Systemic Findings (Verified Across All 6 Handbooks)

1. **Systemic P0 — Stale `Topic.number`, `Section.number`, `Module.prerequisites`, and Internal `"Chapter X"` References on Reordered Original Chapters:**  
   When Wave-1 P2 foundation/intermediate chapters (`compilers/06..07`, `ir/04..06`, `webdev/05..07`, `perf/04..06`, `testing/04..06`, `parallel/04..06`) were prepended/interleaved in `src/content/<subj>/index.ts`, the new chapters adopted the final `1..N` numbering, **but the original chapters (`01..03` / `01..05`) retained their pre-expansion numbers and prerequisite claims**. Every single subject currently has **duplicate `Topic 1.1` / `Section 1.1.1` numbering** across two different chapters, plus stale `"No prior chapters assumed"` prerequisites on Chapter 2:
   - `compilers`: `01-lexing-parsing-ast-lowering` is **Ch 2** in `src/content/compilers/index.ts`, yet still declares `prerequisites: '... No prior Compilers chapters assumed'` in `01-lexing-parsing-ast-lowering/index.ts` and `Topic.number: '1.1'` / `'1.2'`; `02-ssa-ir-dataflow-optimizations` (**Ch 4**) still uses `'2.1'`/`'2.2'` (and `01/cstRecoveryTypesAndLowering.tsx` slides `ast-to-typed-ir-cfg-lowering` & `check-lowering-and-frontend-synthesis` plus `AstToCfgLoweringSvg` still say `"Ch 2 SSA"`); `03` (**Ch 5**) uses `'3.1'`/`'3.2'`; `04` (**Ch 6**) uses `'4.1'`/`'4.2'` and `04-tiered-jits-runtime-gc/index.ts` says `"Chapters 2 & 3"`; `05` (**Ch 7**) uses `'5.1'`/`'5.2'` and `tritonWasmAndGuardPages.tsx` says `"completing Chapter 5"`.
   - `ir`: `01-text-analysis-inverted-indexes` (**Ch 2**) still declares `prereq=None (root chapter...)` in `01-text-analysis-inverted-indexes/index.ts` and `'1.1'`/`'1.2'`; `02` (**Ch 3**) uses `'2.1'`/`'2.2'` and `probabilisticRankingBm25.tsx` (`tfidf-vector-space-baseline`) still refers to `"In Chapter 1, Roaring Bitmaps..."`; `03` (**Ch 6**) uses `'3.1'`/`'3.2'` and `03-hybrid-vector-retrieval-eval/index.ts` omits Ch 4–5 (`ir-05`, `ir-06`) from prerequisites.
   - `webdev`: `01-browser-dom-layout-compositor` (**Ch 2**) declares `prereq=None` in `01-browser-dom-layout-compositor/index.ts` and `'1.1'`/`'1.2'`; `02` (**Ch 4**) uses `'2.1'`/`'2.2'` and `02-event-loop-v8-core-web-vitals/index.ts` omits Ch 3 (`webdev-06-js-execution-signals`); `03` (**Ch 5**) uses `'3.1'`/`'3.2'`; `04` (**Ch 6**) uses `'4.1'`/`'4.2'`.
   - `perf`: `01-tail-latency-hdrhistogram-omission` (**Ch 2**) declares `prereq=None — Chapter 1 starts from...` in `01-tail-latency-hdrhistogram-omission/index.ts` and `'1.1'`/`'1.2'`; `02` (**Ch 3**) uses `'2.1'`/`'2.2'` and cites `"Chapter 1"`; `05` (**Ch 4**) cites `"Chapters 1–2 (perf-01..., perf-02...)"` in `05-allocators-gc-disk-io-profiling/index.ts`; `03` (**Ch 5**) uses `'3.1'`/`'3.2'` and cites `"Chapters 1–2"`; `06` (**Ch 6**) cites `"Chapters 3 & 5 (perf-03..., perf-05...)"` in `06-load-testing-capacity-continuous-prof/index.ts` (reversed!).
   - `testing`: `01-test-pyramids-mutation-testing` (**Ch 2**) declares `"No prior Software Testing chapters assumed"` in `01-test-pyramids-mutation-testing/index.ts` and `'1.1'`/`'1.2'`; `02` (**Ch 4**) uses `'2.1'`/`'2.2'`; `03` (**Ch 5**) uses `'3.1'`/`'3.2'`.
   - `parallel`: `01-work-span-amdahl-usl` (**Ch 2**) declares `prereq=None within Parallel Computing (root chapter)` in `01-work-span-amdahl-usl/index.ts` and `'1.1'`/`'1.2'`; `02` (**Ch 3**) uses `'2.1'`/`'2.2'` (and `workSpanAndBrent.tsx` says `"In Chapter 2, we will see how Blelloch's..."`); `03` (**Ch 5**) uses `'3.1'`/`'3.2'`.

2. **Verified Zero Structural P0 Failures on Primitives & Citations:**  
   - **Zero** `<Fragment>` tags inside `notes` (verified across all 6 subjects).  
   - **Zero** `<Callout kind=...>` violations (all strictly `'invariant' | 'production' | 'pitfall' | 'research'`).  
   - **Zero** `fragments: N` vs. `<Fragment>` count mismatches on slides.  
   - **Zero** `revealAllByDefault={true}` on `<Derivation>` (all `<Derivation>` components default to `false` or explicitly pass `revealAllByDefault={false}`).  
   - **Zero** missing POE stems in interactive labs (all 38 labs include either `Predict:` buttons with a question stem directly above or `"Predict before stepping:"` prompts with option buttons, e.g., `PrattAndLrParserLab.tsx`).  
   - **Zero** SVG `viewBox` overflows detected in static geometry checks.  
   - **Zero** fabricated academic papers across `ReferenceItem[]` (all cited authors, titles, venues, and years—e.g., Rabin & Scott 1959, Hopcroft 1971, Kildall 1973, Cytron et al. 1991, Cooper-Harvey-Kennedy 2001, Wright & Felleisen 1994, Dunfield & Krishnaswami 2021, Ansel et al. ASPLOS 2024, Penedo et al. FineWeb NeurIPS 2024, Bruch et al. TOIS 2023, Khattab & Zaharia SIGIR 2020, Masson et al. DDSketch PVLDB 2019, Joshi et al. FAST 2024, Flanagan & Godefroid POPL 2005, Petrović et al. IEEE TSE 2021, Merrill & Garland SC'16, Lê et al. PPoPP 2013—are authentic). *One minor CVE-ID hygiene fix is flagged in `testing/06` below.*

---

## Subject-by-Subject Persona 1 Audit

### 1. Compilers (`src/content/compilers/` — 7 Chapters) — **Grade: A-**

#### Strengths (Academic Rigor)
- **Wave-1 P2 Foundations (`06`, `07`) Complete the Canonical Stack:** `06-formal-grammars-automata-basics` rigorously teaches the Chomsky Hierarchy, Pigeonhole Pumping Lemma proof for $\{ (^n )^n \}$ (`pumping-lemma-delimiter-proof`), formal 5-tuples $(Q, \Sigma, \delta, q_0, F)$, Thompson NFA $\le 2|R|$ invariant, Rabin–Scott $\epsilon$-closure + $2^{k+1}$ Myhill–Nerode lower bound (`hopcroft-dfa-minimization`, `rabin-scott-subset-and-blowup`), CFG ambiguity + Post's Correspondence Problem undecidability note (`grammar-ambiguity-and-dangling-else`), left-recursion elimination, and `FIRST`/`FOLLOW` fixed-point equations (`first-and-follow-sets`).
- **Formal Type Theory & ABI Rigor (`07`):** `07-semantic-analysis-types-abis` covers hash-stack vs. ribcage scope chains, formal typing judgments $\Gamma \vdash e : \tau$, **Wright & Felleisen (1994) Progress + Preservation** (`formal-typing-judgments-and-derivation`), Dunfield & Krishnaswami bidirectional typing (`bidirectional-type-checking`), subtyping variance (`structural-nominal-and-variance`), and exact natural-alignment/niche/vtable/SysV AMD64 vs. AAPCS64 contracts.
- **Middle-End, Backend, JIT & AI Compilers (`01..05`):** Kildall monotone meet semilattices (May $\cup$ vs. Must $\cap$ top-element initialization invariant), Cytron/CHK dominance frontiers, Hack-Grund-Goos (2006) SSA chordal graph theorem (`linear-scan-vs-ssa-chordal-coloring`), Chaitin–Briggs optimistic coloring, ZGC colored pointers, MLIR progressive dialect lowering, and Triton SRAM bank swizzling.

#### Verified Gaps & Exact Remediation Locations
- **P0 (Numbering & Stale Cross-References):** Renumber `Topic.number` and `Section.number` in `01` (`2.x`), `02` (`4.x`), `03` (`5.x`), `04` (`6.x`), `05` (`7.x`); fix stale `prerequisites` and `"Chapter 2"` / `"Chapter 3"` / `"Chapter 5"` text in:
  - `src/content/compilers/01-lexing-parsing-ast-lowering/index.ts` (still says `No prior Compilers chapters assumed`)
  - `src/content/compilers/01-lexing-parsing-ast-lowering/cstRecoveryTypesAndLowering.tsx` (`AstToCfgLoweringSvg` lines 226, 318; slides `ast-to-typed-ir-cfg-lowering` line 676 & 694; `check-lowering-and-frontend-synthesis` lines 834, 869)
  - `src/content/compilers/02-ssa-ir-dataflow-optimizations/index.ts` (missing `comp-07` in prereqs) and `dataflowAndSsaConstruction.tsx` (lines 285, 394)
  - `src/content/compilers/04-tiered-jits-runtime-gc/index.ts` & `tieredJitsAndSpeculativeOpt.tsx` (line 521)
  - `src/content/compilers/05-ai-compilers-mlir-triton-xla/tritonWasmAndGuardPages.tsx` (line 1122)
- **P1 (Redundancy / Prerequisite Inversion Between Ch 2 `01`, Ch 3 `07`, and Ch 5 `03`):**
  - `01-lexing-parsing-ast-lowering/cstRecoveryTypesAndLowering.tsx` (**Ch 2**) still contains slides `symbol-resolution-and-bidirectional-typing` and `hindley-milner-unification` *before* **Ch 3** (`07-semantic-analysis-types-abis/nameResolutionAndTypeSystems.tsx`) formally introduces AST decoration, symbol tables, $\Gamma \vdash e : \tau$, and `bidirectional-type-checking`. Move `hindley-milner-unification` (Algorithm W + occurs check) into Ch 3 (`07/nameResolutionAndTypeSystems.tsx`) and keep Ch 2 (`01`) focused cleanly on lossless CSTs, AST lowering, and CFG construction.
  - Similarly, `03-instruction-selection-regalloc-codegen/registerAllocationAndCodegen.tsx` (`abi-lowering-sysv-aapcs64-tailcall`) repeats System V AMD64 vs. AAPCS64 register tables already taught in Ch 3 (`07/dataLayoutAndCallingConventions.tsx`, `sysv-amd64-vs-aapcs64-abi`). Focus Ch 5's slide strictly on **register-allocator pre-coloring, call-clobber interference edges, shrink-wrapping, and TCO** rather than re-teaching the ABI register table.
- **P1 (Missing Canonical Theory / Lower Bounds for PhD Qual):**
  - Add **Rice's Theorem** explicitly in Ch 4 (`02-ssa-ir-dataflow-optimizations/dataflowAndSsaConstruction.tsx`, `why-dataflow-lattices-exist`) to formally ground *why* exact dead-code detection, constant propagation, and alias analysis (`may-alias` vs. `must-alias`) are undecidable, forcing sound monotone over-approximation.
  - Add **General CFG Parsing ($O(n^3)$ CYK / Earley / GLR)** contrast in Ch 2 (`01-lexing-parsing-ast-lowering/lexingAndParsing.tsx`, `pratt-vs-lr-architecture`) so students understand how C++ and ambiguous grammars escape $LL(k)/LR(1)$ constraints.
- **P2 (Modern Research Depth):** Briefly mention **Braun et al. (2013)** single-pass AST-to-SSA construction (used in Cranelift/V8) alongside Cytron/CHK in `02/dataflowAndSsaConstruction.tsx` (`cooper-harvey-kennedy-and-block-args`), and **Farkas Lemma / affine dependence polyhedra** in `05/mlirAndOperatorFusion.tsx` (`mlir-regions-block-args-lowering`).

---

### 2. Information Retrieval (`src/content/ir/` — 6 Chapters) — **Grade: A-**

#### Strengths (Academic Rigor)
- **Clean 6-Chapter Canonical Stack:** Ch 1 (`04`) establishes Boolean postings merge ($O(x+y)$), ascending $df$ planning, $\lfloor\sqrt{L}\rfloor$ skip pointers, VSM/TF-IDF cosine, Cranfield evaluation (`Precision`/`Recall`/`F1`, `MAP`, `MRR`, `NDCG@K`), `bpref` for unjudged pooling bias, and Team-Draft Interleaving. Ch 2 (`01`) covers ICU/stemming, `FOR`/`PFOR-DELTA`/`SIMD-BP128`, Lucene `FST`, and Roaring Bitmaps. Ch 3 (`02`) covers RSJ eliteness, BM25/BM25F, and `WAND`/`BMW` upper-bound invariants. Ch 4 (`05`) covers Mercator, MinHash/SimHash pigeonhole splitting, and formal PageRank Perron–Frobenius convergence + Kleinberg HITS ($A A^T$ / $A^T A$ eigenvectors). Ch 5 (`06`) covers BK-Tree/SymSpell, RM3/HyDE, RankSVM/RankNet/LambdaMART $|\Delta\text{NDCG}|$, and Joachims et al. (2017) IPS click debiasing. Ch 6 (`03`) covers Bi- vs. Cross-Encoders, Cormack et al. (2009) + Bruch et al. (2023) RRF, and ColBERTv2 MaxSim.

#### Verified Gaps & Exact Remediation Locations
- **P0 (Numbering & Stale Prerequisites):**
  - Update `Topic.number` and `Section.number` in `01-text-analysis-inverted-indexes` (`2.x`), `02-ranking-bm25-wand-pruning` (`3.x`), and `03-hybrid-vector-retrieval-eval` (`6.x`).
  - Fix stale `prerequisites` in `src/content/ir/01-text-analysis-inverted-indexes/index.ts` (currently `"None (root chapter...)"`, should cite Ch 1 `ir-04-boolean-tfidf`) and `src/content/ir/03-hybrid-vector-retrieval-eval/index.ts` (add Ch 4–5 prereqs); fix `"In Chapter 1, Roaring Bitmaps..."` in `02-ranking-bm25-wand-pruning/probabilisticRankingBm25.tsx` (`tfidf-vector-space-baseline`, line 362) and `01-text-analysis-inverted-indexes/textAnalysisAndPostings.tsx` (`ir-why-linear-scan-fails`, which repeats the linear-scan vs. inverted index motivation already covered in Ch 1 `04/booleanPostingsAndVsm.tsx` slide `ir04-unstructured-search-incidence`).
- **P1 (Missing Canonical Statistical Laws & Language Models for IR):**
  - **Zipf's Law** ($f_r \propto r^{-\alpha}$) and **Heaps' Law** ($|V| = k T^\beta$, $0.4 \le \beta \le 0.6$) are completely missing from Ch 1–2 (`04` & `01`). These two empirical laws are foundational in graduate IR: Zipf explains why stopword postings dominate index I/O and why `Roaring` bitmap containers switch between array/bitset/run encodings, while Heaps explains why vocabulary dictionaries (`FST`) grow unboundedly with corpus size $T$. Add to `src/content/ir/01-text-analysis-inverted-indexes/textAnalysisAndPostings.tsx` (`ir-inverted-index-anatomy`) or `04/booleanPostingsAndVsm.tsx`.
  - **Statistical Language Modeling / Query Likelihood with Dirichlet & Jelinek–Mercer Smoothing** (Ponte & Croft 1998; Zhai & Lafferty 2001) only appears briefly inside Step 2 of `RM3` (`06/queryUnderstandingAndAutocomplete.tsx`, `query-expansion-prf-rm3-hyde`, line 456). Add a brief formal comparison against RSJ/BM25 in `02-ranking-bm25-wand-pruning/probabilisticRankingBm25.tsx` (`rsj-eliteness-probabilistic-model`), showing Dirichlet smoothing $\mu$ acts similarly to BM25 length normalization!
- **P2 (Mathematical Clarity):**
  - In `src/content/ir/06-query-understanding-ltr-lambdamart/multiStageFunnelAndLambdaMart.tsx` (`lambdarank-and-lambdamart-ndcg`, line 386), Step 3 divides by `IDCG@3 = 8.893` without stating the worked list's relevance vector `[3, 2, 0]` (`7 + 3/log2(3) + 0 = 8.893`), which differs from `IDCG@4 = 9.393` (`[3, 2, 1, 0]`) in Ch 1 (`04`). State `labels = [3, 0, 2]` explicitly in Step 3.
  - Add formal **recall–latency / graph-navigation trade-off intuition** (small-world navigable graph degree vs. `efSearch` / quantization distortion) when referencing HNSW in `03-hybrid-vector-retrieval-eval/semanticRetrievalAndHybridFusion.tsx`.

---

### 3. Web Development (`src/content/webdev/` — 7 Chapters) — **Grade: B+**

#### Strengths (Academic Rigor)
- **Surpasses Typical Web Texts with Formal Systems & PL Models:**
  - Ch 1 (`05`) covers HTTP/URL wire contracts, CSS Cascade 5-stage total order, BFC/Stacking Contexts, Flexbox constraint resolution, and DOM 3-phase Capture→Target→Bubble propagation.
  - Ch 3 (`06`) teaches ECMAScript Lexical Environments, closures/retained heap graphs, V8 Hidden Classes, Promise/microtask operational semantics, **Zhang–Shasha (1989) $O(n^3)$ tree edit distance vs. $O(n)$ heuristic VDOM reconciliation**, and **2-phase Push–Pull glitch-free Signal DAGs** (`SignalDagPushPullSvg`).
  - Ch 4 (`02`) & Ch 5 (`03`) cover WHATWG Event Loop turn semantics, RFC 9111 HTTP caching (`Vary` cache-key algebra, `SWR`), and streaming SSR + selective hydration.
  - Ch 6 (`04`) formally connects **Spectre (Kocher et al. 2019)** hardware transient execution side channels to **Site Isolation (Reis et al. USENIX Security 2019)** and `COOP`/`COEP` cross-origin isolation.

#### Verified Gaps & Exact Remediation Locations
- **P0 (Numbering & Stale Prerequisites):**
  - Renumber `Topic.number` and `Section.number` in `01` (`2.x`), `02` (`4.x`), `03` (`5.x`), `04` (`6.x`).
  - Update `src/content/webdev/01-browser-dom-layout-compositor/index.ts` (remove `prereq=None`; depend on Ch 1 `webdev-05-html-css-dom`) and `02-event-loop-v8-core-web-vitals/index.ts` (depend on Ch 3 `webdev-06-js-execution-signals`, which introduces microtask queues and V8 closures).
- **P1 (Missing Browser Security Threat Pillars in Ch 6 `04`):**
  - While Ch 6 (`04-workers-storage-browser-security/browserSecurityAndIsolation.tsx`) covers `CSP strict-dynamic`, `Trusted Types`, and `Spectre`/`COOP`/`COEP`, it omits three foundational web security mechanisms governed by the **Same-Origin Policy (SOP)**:
    1. **Cross-Site Request Forgery (CSRF)** & modern defenses (`SameSite=Lax/Strict` cookies, **Fetch Metadata** `Sec-Fetch-Site` headers, anti-CSRF tokens).
    2. **Clickjacking / UI Redressing** (`CSP frame-ancestors 'none'` vs. legacy `X-Frame-Options`).
    3. **Cross-Origin Resource Sharing (CORS) Preflight Model** (simple vs. preflighted `OPTIONS` requests, why `Access-Control-Allow-Origin: *` + `Allow-Credentials: true` is forbidden by browsers) and **XS-Leaks** (cross-site timing/error/frame-count side channels).
  - *Remediation:* Add 1–2 crisp slides or expand `coop-coep-corp-isolation-triad` / add a `sop-cors-csrf-clickjacking` slide in `src/content/webdev/04-workers-storage-browser-security/browserSecurityAndIsolation.tsx`.
- **P2 (Formal Principle vs. Framework Separation):**
  - In `src/content/webdev/06-js-execution-closures-signals/stateSyncVdomSignalsCompiler.tsx`, clearly separate the universal **Incremental DAG Evaluation / Topological Marking** principle (applicable to spreadsheets, Salsa, Adapton, React, Solid) from React Fiber's specific linked-list implementation.
  - Note **RFC 9114 HTTP/3 QPACK** vs. HTTP/2 HPACK and QUIC connection migration in Ch 5/Ch 7 (`03`, `07`) where HTTP/2 & HTTP/3 multiplexing are contrasted.

---

### 4. Performance Engineering (`src/content/perf/` — 6 Chapters) — **Grade: A-**

#### Strengths (Academic Rigor)
- **Exceptional Quantitative & Queueing Rigor:** Covers Amdahl's Law ($1/(1-p)$ ceiling), Gustafson's scaled speedup, Gunther's USL retrograde peak $N^* = \lfloor \sqrt{(1-\alpha)/\beta} \rfloor$, Little's distribution-free conservation theorem ($L = \lambda W$), $M/M/1$ knee, **Kingman's $G/G/1$ VUT formula**, **Pollaczek–Khinchin $M/G/1$**, and **Erlang-C $M/M/c$** pooling (`perf/04`, `perf/03`).
- **Rigorous Measurement Theory:** Gil Tene's Coordinated Omission formal model (service time vs. response time under Poisson/open vs. closed-loop schedules), `HdrHistogram` logarithmic bucket + sub-bucket precision proof & **DDSketch (Masson et al., PVLDB 2019)** relative-error mergeable quantiles (`perf/01`, `perf/04`), Yasin's (2014) Top-Down Microarchitecture Analysis (TMA), and Mytkowicz et al. (PLDI 2010) profiler accuracy bias (`perf/02`).
- **Statistical Rigor for SOTA CI & Profiling (`perf/06`):** Binomial burst-detection probability at coprime $19\text{ Hz}$ sampling, eBPF `.eh_frame`/ORC/SFrame unwinding, and **Mann–Whitney $U$ + E-Divisive change-point detection** (Daly et al., ICPE 2020) for multi-tenant noisy VMs.

#### Verified Gaps & Exact Remediation Locations
- **P0 (Numbering & Reversed Prerequisites):**
  - Update `Topic.number` and `Section.number` in `01` (`2.x`), `02` (`3.x`), `03` (`5.x`).
  - Fix stale/reversed chapter numbers in:
    - `src/content/perf/01-tail-latency-hdrhistogram-omission/index.ts` (currently says `"None — Chapter 1 starts from..."`; now Ch 2 depending on `perf-04`).
    - `src/content/perf/02-flame-graphs-tma-ebpf/index.ts` (says `"Chapter 1"`, now Ch 3 depending on Ch 1–2).
    - `src/content/perf/05-allocators-gc-disk-io-profiling/index.ts` (Ch 4: says `"Chapters 1–2"`, now Ch 2–3).
    - `src/content/perf/03-microbenchmarks-backpressure/index.ts` (Ch 5: says `"Chapters 1–2"`, now Ch 2–3).
    - `src/content/perf/06-load-testing-capacity-continuous-prof/index.ts` (Ch 6: says `"Chapters 3 & 5 (perf-03..., perf-05...)"`, when `perf-05` is Ch 4 and `perf-03` is Ch 5).
- **P1 (Mathematical Notation Conflation Across Chapters):**
  - In `src/content/perf/04-latency-throughput-amdahl-basics/amdahlQueueingDiagnostics.tsx` (**Ch 1**, `Mm1QueueKneeSvg` lines 158, 209 & `mm1-queueing-knee-physics` line 637), $W$ denotes **total sojourn/response time** ($W = \frac{S}{1-\rho} = W_q + S$, matching Little's Law $L = \lambda W$), yet `Mm1QueueKneeSvg` line 209 writes `W = 2× S (half work, half queue wait)` and `perf/01-tail-latency-hdrhistogram-omission/tailLatencyAndOmission.tsx` (**Ch 2**, `ServiceVsResponseTimeSvg` line 140) defines $R = W + S$ where $W$ is **queue wait time ONLY**!
  - *Remediation:* Standardize notation across Ch 1–2 as **$R = W_q + S$** (or explicitly note $W_{\text{sys}} = W_q + S$ in Little's Law vs. $W_q$ wait time) in `perf/04/amdahlQueueingDiagnostics.tsx` (`littles-law-conservation`, `mm1-queueing-knee-physics`, `Mm1QueueKneeSvg`) and `perf/01/tailLatencyAndOmission.tsx`.
- **P2 (Theoretical Sharpness):**
  - In `perf/06/loadTestingAndCapacityPlanning.tsx`, note explicitly that **Erlang-C / $M/M/c$ pooling assumes homogeneous workers and ignores NUMA/cache-affinity penalties**, bridging cleanly to `perf/05`'s allocator/NUMA material and `perf/03`'s Little's Law concurrency limiters (`Gradient2` / `CoDel`).

---

### 5. Software Testing (`src/content/testing/` — 6 Chapters) — **Grade: A-**

#### Strengths (Academic Rigor)
- **Foundations Through Formal Verification Research:**
  - Ch 1 (`04`) grounds testing in Dijkstra's EWD249 impossibility (*presence, not absence of bugs*), Ammann & Offutt's **RIP/RIPR fault-error-failure model**, formal input-space partitioning ($E_i \cap E_j = \emptyset, \bigcup E_i = D$), Kuhn et al. (IEEE TSE 2004) combinatorial $t$-wise fault interaction empirical bound, 3-value BVA stencils, decision tables, and Chow (IEEE TSE 1978) FSM $0$-/$1$-switch testing.
  - Ch 2 (`01`) presents the formal **Coverage Subsumption Lattice** (highlighting the classic Condition $\not\implies$ Branch counterexample), $N+1$ MC/DC independence pairs (Chilenski & Miller 1994), and DeMillo-Lipton-Sayward (1978) **Coupling Effect & Competent Programmer Hypothesis** + **equivalent mutant undecidability** & Trivial Compiler Equivalence (Papadakis et al. ICSE 2015).
  - Ch 4 (`02`) covers QuickCheck/Hypothesis choice-sequence shrinking (MacIver & Donaldson ECOOP 2020), **Böhme et al. (ACM CCS 2016) Markov-chain greybox fuzzing**, Zeller & Hildebrandt (2002) Delta Debugging, and ASan $1:8$ shadow memory.
  - Ch 6 (`06`) derives the multinomial interleaving bound $\frac{(nk)!}{(k!)^n}$, **Flanagan & Freund (PLDI 2009) FastTrack/TSan vector clocks**, and **Flanagan & Godefroid (POPL 2005) Dynamic Partial Order Reduction (DPOR)**.

#### Verified Gaps & Exact Remediation Locations
- **P0 (Numbering, Stale Prerequisites & Hygiene):**
  - Update `Topic.number` and `Section.number` in `01` (`2.x`), `02` (`4.x`), `03` (`5.x`).
  - Fix `src/content/testing/01-test-pyramids-mutation-testing/index.ts` (currently says `"No prior Software Testing chapters assumed"`, now Ch 2 depending on Ch 1 `testing-04-foundations-bva`).
  - **Citation/CVE Hygiene:** In `src/content/testing/06-concurrency-security-ci-merge-queues/concurrencySanitizersAndSecurityRegression.tsx` line 277, `SECURITY_MATRIX_CODE` includes `# CVE-2024-1042 IDOR regression` on a synthetic `/v1/invoices/{target_tenant}_inv_99` example. Replace `CVE-2024-1042` with a clearly synthetic label like `INC-1042 (IDOR regression)` so no reader mistakes it for a real CVE ID.
- **P1 (Theoretical Completeness — Undecidability & Oracles):**
  - Explicitly connect **Equivalent Mutant Undecidability** (`01/coverageAndMutationTesting.tsx`) and **Complete Correctness Testing Impossibility** (`04/blackBoxPartitioningAndBva.tsx`) to the **Halting Problem / Rice's Theorem** and formalize the **Test Oracle Problem** (Barr et al., IEEE TSE 2015: specified vs. metamorphic vs. differential oracles—which directly motivates Ch 4's Property-Based Testing and Ch 5's Golden Snapshots).
- **P2 (CI Mathematics):**
  - In `src/content/testing/06-concurrency-security-ci-merge-queues/ciMergeQueuesAndProgressiveRollouts.tsx`, ensure the batching vs. bisection expected-cost math for **Speculative Merge Queues** explicitly states the independent failure probability $p$ and batch size $B$ assumption ($O(\log B)$ binary bisection on failure).

---

### 6. Parallel Computing (`src/content/parallel/` — 6 Chapters) — **Grade: B+**

#### Strengths (Academic Rigor)
- **Clean PRAM / Work–Span / Runtime Foundations:**
  - Ch 1 (`04`) teaches Flynn's Taxonomy, OS threads vs. tasks, Boehm (PLDI 2005) *"Threads Cannot Be Implemented as a Library"*, MESI coherence + Torrellas et al. (1994) False Sharing, and AoS vs. SoA SIMD vectorization.
  - Ch 2 (`01`) formally proves **Brent's Theorem** ($T_P \le \frac{T_1 - T_\infty}{P} + T_\infty$), Graham's (1969) greedy list-scheduling bound & timing anomaly, Work/Span Laws, Amdahl vs. Gustafson, and Gunther's USL.
  - Ch 3 (`02`) covers Ladner–Fischer (1980) / Blelloch (1990) $O(n)$ work, $O(\log n)$ span prefix scan, **Cole (1988) pipelined $O(\log n)$ span merge sort**, Merrill & Garland (2016) single-pass decoupled lookback scan, and **Lê et al. (PPoPP 2013) weak-memory Chase–Lev deque**.
  - Ch 4 (`05`) covers OpenMP/Rayon adaptive splitting, NUMA first-touch faults, Rivera & Tseng / Datta et al. 2D/3D spatial & temporal stencil tiling, and **Merrill & Garland (SC '16) Merge-Based SpMV**.
  - Ch 5 (`03`) & Ch 6 (`06`) cover GPU SIMT/ITS, 32-bank shared memory, Roofline, Ring/Double-Binary-Tree/NVLS collectives, and Hockney $\alpha$-$\beta$ derivations for Binomial Tree, Bruck (1997), Ring, and **Rabenseifner (2005)** collectives plus Dragonfly / Slingshot-11 / SHARP.

#### Verified Gaps & Exact Remediation Locations
- **P0 (Prerequisite Inversion + Numbering Mismatch):**
  - **Active Forward-Dependency Inversion:** In `src/content/parallel/05-openmp-rayon-stencils-sparse/stencilTilingAndSparseSpmv.tsx` line 321 (**Chapter 4**), `prerequisites` cites `'Chapter 3 (parallel-03-gpu-collectives): Roofline Operational Intensity (FLOP/B)'`—but `03-gpu-simt-roofline-collectives` is **Chapter 5** in `src/content/parallel/index.ts` (appearing *after* Ch 4)! Similarly, `src/content/parallel/05-openmp-rayon-stencils-sparse/stencilTilingAndSparseSpmv.tsx` line 50 quotes `Operational Intensity ≈ 0.21 FLOP/B` before Roofline is formally introduced in Ch 5 (`03/rooflineAndMultiGpuCollectives.tsx`).
    - *Remediation:* Either (a) define **Operational Intensity (FLOP/B)** self-containedly from first principles in Ch 4 (`05/stencilTilingAndSparseSpmv.tsx` slide `stencil-basics-and-intensity`) and swap the cross-link in `prerequisites` so Ch 5 (`03`) builds on Ch 4 (`05`), or (b) reorder `03` before `05` in `index.ts` (though keeping CPU shared-memory `05` before GPU `03` is pedagogically cleaner if Operational Intensity is introduced locally in Ch 4!).
  - **Stale Chapter/Section Numbers:** Update `Topic.number` and `Section.number` in `01` (`2.x`), `02` (`3.x`), `03` (`5.x`), and fix `01-work-span-amdahl-usl/index.ts` (`prereq=None...`), `01-work-span-amdahl-usl/workSpanAndBrent.tsx` (`"In Chapter 2, we will see..."` line 405), and `05-openmp-rayon-stencils-sparse/index.ts` / `06-distributed-mpi-collectives-topology/index.ts`.
- **P1 (Missing Canonical Parallel Machine Models):**
  - While PRAM (briefly in `02/parallelSortingAndWorkStealing.tsx`), Work–Span DAG (`01`), Roofline (`03`), and Hockney $\alpha$-$\beta$ (`06`) are covered, two canonical graduate parallel-computing models are missing: **Valiant's BSP (Bulk Synchronous Parallel, 1990)** (supersteps $W + hg + L$) and **Culler et al.'s LogP (1993)** ($L, o, g, P$ separating sender/receiver CPU overhead $o$ from gap $g$ and latency $L$). Add a concise model-comparison table/slide in `src/content/parallel/06-distributed-mpi-collectives-topology/collectivesAlphaBetaAndExascaleTopo.tsx` (`alpha-beta-hockney-model`) contrasting PRAM $\to$ BSP $\to$ LogP $\to$ Hockney $\alpha$-$\beta$.
- **P2 (Principle vs. Implementation):**
  - Explicitly distinguish **MESI** (4-state textbook protocol) from modern **MOESI / MESIF** (AMD/Intel forwarding state `F` / owned state `O`) and Apple Silicon's **128-byte** cache-line size (vs. x86 **64-byte** line) on-canvas in `04-threads-simd-memory-basics/threadsTasksAndFalseSharing.tsx` (`mesi-cache-line-basics`, currently only mentioned in references/notes).

---

## Consolidated Prioritized Remediation Plan (`P0 / P1 / P2`)

### P0 — Must-Fix Before Sign-Off
1. **Unify Chapter/Topic/Section Numbering & Prerequisites Across All 6 Subjects:** Update `Topic.number`, `Section.number`, `Module.prerequisites`, `Section.prerequisites`, and stale `"Chapter X"` prose/SVG labels across:
   - `compilers`: `01/`, `02/`, `03/`, `04/`, `05/`
   - `ir`: `01/`, `02/`, `03/`
   - `webdev`: `01/`, `02/`, `03/`, `04/`
   - `perf`: `01/`, `02/`, `03/`, `05/`, `06/`
   - `testing`: `01/`, `02/`, `03/`
   - `parallel`: `01/`, `02/`, `03/`, `05/`, `06/`
2. **Fix Prerequisite Inversion in `parallel`:** Remove the forward prerequisite on `parallel-03-gpu-collectives` (Ch 5) from `src/content/parallel/05-openmp-rayon-stencils-sparse/stencilTilingAndSparseSpmv.tsx` (Ch 4, line 321), and define `Operational Intensity (FLOP/B)` directly in `stencil-basics-and-intensity`.
3. **Replace Synthetic CVE ID in `testing/06`:** Change `# CVE-2024-1042 IDOR regression` in `src/content/testing/06-concurrency-security-ci-merge-queues/concurrencySanitizersAndSecurityRegression.tsx` (line 277) to `# INC-1042 IDOR regression`.

### P1 — High-Impact Academic Rigor Upgrades
1. **`compilers`:** Deduplicate Ch 2 (`01/cstRecoveryTypesAndLowering.tsx`: move HM unification to Ch 3 `07/nameResolutionAndTypeSystems.tsx`; keep Ch 2 focused on CST/AST/CFG), specialize Ch 5 (`03/registerAllocationAndCodegen.tsx` `abi-lowering-sysv-aapcs64-tailcall`) on RA pre-coloring/clobbering instead of repeating Ch 3's ABI table, and add **Rice's Theorem** (`02/dataflowAndSsaConstruction.tsx`) + **CYK/Earley/GLR** (`01/lexingAndParsing.tsx`).
2. **`ir`:** Add **Zipf's Law & Heaps' Law** (`01/textAnalysisAndPostings.tsx` or `04/booleanPostingsAndVsm.tsx`) and standalone **Query Likelihood + Dirichlet/Jelinek–Mercer smoothing** (`02/probabilisticRankingBm25.tsx`), and eliminate the duplicate linear-scan intro between `04` and `01`.
3. **`webdev`:** Add **CSRF (`SameSite`, `Sec-Fetch-Site`), Clickjacking (`frame-ancestors`), CORS preflight invariants, and XS-Leaks** to `04-workers-storage-browser-security/browserSecurityAndIsolation.tsx`.
4. **`perf`:** Disambiguate $W$ (total sojourn time $R = W_q + S$ in `04/amdahlQueueingDiagnostics.tsx` vs. queue wait time $W$ in `01/tailLatencyAndOmission.tsx`).
5. **`testing`:** Connect Equivalent Mutant / Complete Testing impossibility to **Halting / Rice's Theorem** and formalize the **Test Oracle Problem** in `04/blackBoxPartitioningAndBva.tsx` and `01/coverageAndMutationTesting.tsx`.
6. **`parallel`:** Add **Valiant's BSP** and **Culler et al.'s LogP** model comparison alongside Hockney $\alpha$-$\beta$ in `06-distributed-mpi-collectives-topology/collectivesAlphaBetaAndExascaleTopo.tsx`.

### P2 — Academic Polish
1. **`compilers`:** Add Braun et al. (2013) single-pass SSA note (`02`) and Farkas Lemma affine dependence intuition (`05`).
2. **`ir`:** Explicitly state `[3, 0, 2]` labels for `IDCG@3 = 8.893` in `06/multiStageFunnelAndLambdaMart.tsx` and HNSW recall-latency trade-offs in `03`.
3. **`webdev`:** Separate general Incremental DAG Evaluation from React Fiber in `06/stateSyncVdomSignalsCompiler.tsx`; note HTTP/3 QPACK vs. HPACK.
4. **`perf`:** Explicitly note $M/M/c$ homogeneous-worker / NUMA-locality assumptions in `06/loadTestingAndCapacityPlanning.tsx`.
5. **`parallel`:** Elevate MOESI/MESIF and 128 B Apple Silicon vs. 64 B x86 cache-line distinction onto slide canvas in `04/threadsTasksAndFalseSharing.tsx`.


---

## Persona 2 — Principal Engineer Consumer

# Persona 2 — Principal Engineer Consumer Audit: P2 Expanded Engineering Subjects
**Scope Audited:** `compilers (01..07)`, `ir (01..06)`, `webdev (01..07)`, `perf (01..06)`, `testing (01..06)`, `parallel (01..06)` + `curriculum/*.md`  
**Rubric:** `REVIEW_GUIDANCE.md §3` (Strict Prerequisite Closure & Jargon Leaks, 6-Stage / 4-Altitude Progression, Reference Ergonomics, Technical Accuracy & Zero Fabricated Citations, 2024–2026 Frontier Coverage, Consumer Grade + P0/P1/P2 Plan)

---

## 1. Consumer Verdict & Grades

| Subject | Ch | Grade | 6-Stage & Frontier Verdict | Primary Consumer Friction |
|---|---:|:---:|---|---|
| **Compilers** | 7 | **B+** | Full 6-stage coverage (Chomsky/Thompson → SIMD Lexing/Pratt/LR → Types/ABIs → SSA/Dominance → RegAlloc/BOLT → JIT/ZGC → MLIR/Triton/Wasm). | Ch 2 (`01`) teaches $\Gamma \vdash e : \tau$ bidirectional & HM inference *before* Ch 3 (`07`) introduces typing judgments; stale Ch 1–5 numbering. |
| **Information Retrieval** | 6 | **B+** | Strong end-to-end funnel (Boolean/TF-IDF/Cranfield → FST/PFOR/Roaring → BM25/BMW → Mercator/SimHash/PageRank/FineWeb → SymSpell/LambdaMART/IPS → ColBERT/RRF). | Redundant re-teaching of `NDCG@K` & `Team-Draft Interleaving` (Ch 1 `04` & Ch 6 `03`) and Multi-Stage Funnels (Ch 5 `06` & Ch 6 `03`); HNSW assumed without cross-link; stale Ch refs. |
| **Web Development** | 7 | **B** | Outstanding depth across modern web stack (CSS `@layer`/Grid/Subgrid → RenderingNG → Signals/React Compiler → V8/LoAF/CWV → Streaming SSR/RSC → OPFS/COOP/COEP → WCAG/tus/SSE/WebTransport). | **Dependency cycle** between Ch 3 (`06`) & Ch 4 (`02`): Ch 3 assumes Event Loop Microtask checkpoints & V8 contexts before Ch 4 defines them; stale Ch 1–4 numbering. |
| **Performance Engineering** | 6 | **B** | Staff-grade telemetry & capacity depth (Amdahl/USL/M/M/1 → HdrHistogram/CO → TMA/eBPF → Allocators/ZGC/`io_uring` → Mechanical Sympathy → Open-loop/N+2/Parca/E-Divisive). | **SVG label collision** in `Mm1QueueKneeSvg` (`perf/04`); forward ref to Ch 5 inside Ch 4 (`perf/05`); 3× duplication of Coordinated Omission & 2× duplication of USE/RED/Little's Law/Unwinding. |
| **Software Testing** | 6 | **A-** | Best-structured P2 progression (RIP/EP/BVA/AAA → Pyramid/MC/DC/Mutation → Testcontainers/Pact/Playwright → PBT/AFL++/ASan → DST/VOPR/Chaos → TSan/Loom/IDOR/Bazel TIA/Merge Queues). | Minor forward ref in Ch 3 (`05`) to Ch 5 (`DST`) and stale `Module 1/2/3` & `Ch 1..3` numbering in Ch 1 (`04`), Ch 2 (`01`), Ch 4 (`02`). |
| **Parallel Computing** | 6 | **B+** | Deep hardware-to-cluster arc (Flynn/MESI/False Sharing/SIMD → Work–Span/Brent/USL → Blelloch/Chase–Lev → OpenMP/Rayon/NUMA/Stencils/Merge-SpMV → GPU SIMT/Roofline/NCCL → MPI/α-β/Dragonfly/SHARP). | **Forward-dependency jargon leak**: Ch 4 (`05`) presupposes Roofline ridge point & GPU Shared-Memory tiling from Ch 5 (`03`); stale Ch 1–3 numbering. |

**Overall Panel Grade:** **B+** (Strong **A- / A** individual chapter craft and 2024–2026 frontier depth, pulled down to **B+** by systemic Wave-1 P2 module-reordering regressions—stale section numbers, duplicated topics, and 4 forward-dependency / jargon leaks).

### P0 Structural Hygiene Gate Verification
Across all 6 subjects (~150+ files, 38 bespoke `labs/*.tsx`):
- **`fragments: N` vs `<Fragment index={...}>` mismatches:** **0 verified** (all slides match).
- **`<Fragment>` inside `notes:`:** **0 verified**.
- **`<Derivation revealAllByDefault>`:** All instances either omit it (defaults `false`) or explicitly pass `revealAllByDefault={false}`.
- **`<Callout kind>` values:** All strictly within `'invariant' | 'production' | 'pitfall' | 'research'`.
- **POE stem directly above `Predict:` buttons in labs:** Verified present in all 38 labs across all 6 subjects.
- **Zero Bottom-Missing / Top-Missing:** Wave-1 P2 chapters (`compilers/06..07`, `ir/04..06`, `webdev/05..07`, `perf/04..06`, `testing/04..06`, `parallel/04..06`) cleanly fill Stage 1–2 foundations and Stage 5–6 SOTA/Staff applications. No major subfields are Middle-Compressed.

---

## 2. Strengths (Verified in Repository)

1. **Zero-Fluff Stage 1–6 Progression Within Individual Chapters:**
   - `compilers/06-formal-grammars-automata-basics` builds Chomsky Hierarchy → Pumping Lemma → Thompson NFA → Subset DFA → Hopcroft minimization → `FIRST`/`FOLLOW` → LL(1) → `RE2`/Rust lazy DFAs defeating ReDoS (`redos-vs-sota-re2-rust-regex`).
   - `compilers/07-semantic-analysis-types-abis` pairs formal typing judgments ($\Gamma \vdash e : \tau$), bidirectional inference, and variance cleanly with `repr(Rust)` niche packing, `pahole`, System V AMD64 vs. `AAPCS64` register/Red-Zone rules, and `-fno-omit-frame-pointer` fleet unwinding.
   - `webdev/07-accessibility-forms-realtime-webrtc` connects AOM/WCAG 2.2 AA and `<dialog>.showModal()` + `inert` with idempotent `tus`/S3 presigned chunking, HTTP/2–3 SSE for LLM token streaming, RFC 6455 WebSocket masking, ICE/STUN/TURN, and WebTransport.
   - `testing/06-concurrency-security-ci-merge-queues` delivers concrete Staff internals: TSan shadow memory & vector clocks, Loom/Shuttle DPOR, IDOR/SSRF tenant matrices, Bazel TIA (`rdeps`), and speculative merge queue bisection math.
   - `parallel/06-distributed-mpi-collectives-topology` derives Hockney $\alpha$–$\beta$ collective crossovers (Binomial, Bruck, Ring, Rabenseifner) alongside Dragonfly Slingshot-11, NVIDIA SHARP in-network reductions, and PCIe GPU-Direct RDMA (`PIX`) affinity.
2. **High Reference & Lookup Ergonomics:** `StateTrace`, `Derivation`, `BitField`, `CodeWalkthrough`, and `MetricChart` make scanning invariants fast in both Slide Mode and Reference Mode.
3. **Real, Verified Citations:** Spot-checked modern 2023–2024 citations (`PyTorch 2` ASPLOS 2024, `FineWeb` NeurIPS 2024, `Dolma` ACL 2024, `DataComp-LM` NeurIPS 2024, `I/O Passthru` FAST 2024, `TestGen-LLM` FSE 2024, `Daly et al.` ICPE 2020) are authentic.

---

## 3. Verified Gaps & Remediation Plan

### P0 Must-Fix (Broken Diagrams, Forward-Dependency Jargon Leaks & Dependency Inversions)

1. **`perf` · SVG Label Collision in `Mm1QueueKneeSvg`**
   - **Location:** `src/content/perf/04-latency-throughput-amdahl-basics/amdahlQueueingDiagnostics.tsx` (`Mm1QueueKneeSvg`, lines `163–196`, slide `mm1-queueing-knee` / Ch 1).
   - **Defect:** At `rho = 0.95`, `c.lbl` (`20.0×`) renders at `(x=420.6, y=56)`, colliding directly with the `"KNEE (> 75%)"` zone header at `(x=403.5, y=60)`.
   - **Fix:** Move `"KNEE (> 75%)"` label down inside the shaded band (e.g., `y={bottom - 14}`) or offset the `20.0×` label cleanly to the left (`x={c.x - 18}`).

2. **`webdev` · Inverted Dependency & Jargon Leak Between Ch 3 (`06`) and Ch 4 (`02`)**
   - **Locations:**
     - `src/content/webdev/index.ts` (places `webdevModule06JsExecutionSignals` at `number: 3` before `webdevModule02EventLoopCwb` at `number: 4`).
     - `src/content/webdev/06-js-execution-closures-signals/jsExecutionClosuresAsync.tsx` (section `async-promises-microtasks-abort`, line `936`: `prerequisites: ['Chapter 2 (Browser Event Loop & Microtasks)']`; slide `closures-heap-retention-and-dom-leaks` uses "Shared V8 Context"; slide `promises-and-microtask-ordering` teaches Microtask Queue draining).
     - `src/content/webdev/06-js-execution-closures-signals/stateSyncVdomSignalsCompiler.tsx` (uses V8 Hidden Classes, Inline Caches, and Long Animation Frames `LoAF` before Ch 4 defines them).
   - **Defect:** Reading cold sequentially hits Ch 3 assuming Event Loop Microtask checkpoints, V8 internals, and `LoAF` that aren't taught until Ch 4 (`02-event-loop-v8-core-web-vitals`).
   - **Fix:** Either reorder `webdev/index.ts` so `02-event-loop-v8-core-web-vitals` (`Event Loop & V8`) is Ch 3 (or split Event Loop/V8 basics before Promises/Signals) OR define the microtask checkpoint & V8 heap context cleanly in Ch 3 and remove the false `'Chapter 2 (Browser Event Loop & Microtasks)'` prerequisite.

3. **`compilers` · Misordered Typing Formalism & Duplicate Type Inference Between Ch 2 (`01`) and Ch 3 (`07`)**
   - **Locations:**
     - `src/content/compilers/01-lexing-parsing-ast-lowering/cstRecoveryTypesAndLowering.tsx` (Ch 2, slides `symbol-resolution-and-bidirectional-typing` lines `409–475` and `hindley-milner-unification` lines `478–577`, plus `check-rowan-and-hm-typing` lines `580–624`).
     - `src/content/compilers/07-semantic-analysis-types-abis/nameResolutionAndTypeSystems.tsx` (Ch 3, slides `why-semantic-analysis-ast-decoration`, `ribcage-and-hash-stack-symbol-tables`, `formal-typing-judgments-and-derivation`, `bidirectional-type-checking`).
   - **Defect:** Ch 2 (`01`) uses formal typing turnstile rules ($\Gamma \vdash x \Rightarrow \tau$, $\Gamma \vdash f \Rightarrow A \to B$) and teaches Symbol Resolution + Bidirectional Type Checking *before* Ch 3 (`07`) introduces what AST decoration, symbol tables, $\Gamma$, and $\vdash$ even mean!
   - **Fix:** Move/consolidate `hindley-milner-unification` into Ch 3 (`07-semantic-analysis-types-abis`) after `bidirectional-type-checking`, and slim Ch 2 (`01`) down to Lexing, Parsing, Panic Recovery/Rowan CSTs, and AST → HIR/CFG lowering (with a clean handoff to Ch 3 Semantic Analysis & Types).

4. **`parallel` · Forward-Dependency Jargon Leak (Ch 4 `05` Presupposes Ch 5 `03`)**
   - **Locations:**
     - `src/content/parallel/05-openmp-rayon-stencils-sparse/stencilTilingAndSparseSpmv.tsx` (Ch 4, lines `321`, `360–366` slide `stencil-basics-and-intensity`, line `442` slide `spatial-tiling-working-set-derivation`, and slide `spmv-code-and-staff-sizing`).
   - **Defect:** Ch 4 explicitly lists `prerequisites: ['Chapter 3 (parallel-03-gpu-collectives): Roofline Operational Intensity (FLOP/B)']` and invokes `"CPU Roofline ridge of ~10 FLOP/B!"` and `"GPU Shared-Memory tiling from Chapter 3"`—even though `parallel-03-gpu-collectives` is **Ch 5** in `src/content/parallel/index.ts`, *after* Ch 4!
   - **Fix:** Introduce Operational Intensity (`FLOP/B`) and the memory-bandwidth ceiling self-contained inside Ch 4 (`stencil-basics-and-intensity`) without citing GPU Shared-Memory tiling or Ch 5's Roofline chapter, and remove `parallel-03-gpu-collectives` from Ch 4's `prerequisites`.

---

### P1 High-Impact (Systemic Stale Chapter/Section Numbering, Duplicate Coverage & Prerequisite Closure)

5. **Systemic Stale Chapter/Topic/Section Numbering Across All 6 Reordered Subjects:**
   When Wave-1 P2 chapters (`04..07`) were inserted ahead of or between original chapters (`01..03/05`) in each subject's `index.ts`, internal `Topic.number`, `Section.number`, `prerequisites`, `tag`, SVG captions, lab badges, and `notes` cross-references were left at their old chapter numbers:
   - **`compilers` (`index.ts` order: `06→01→07→02→03→04→05`):**
     - `01-lexing-parsing-ast-lowering/index.ts` claims `"No prior Compilers chapters assumed"` (now Ch 2); uses `1.1`/`1.2`; `cstRecoveryTypesAndLowering.tsx:226,318,650,676,694-695,834,869` + `AstToCfgLoweringSvg` cite `"Ch 2 SSA"` (now Ch 4).
     - `02-ssa-ir-dataflow-optimizations` (Ch 4) uses `2.1`/`2.2`, cites `Chapter 1` (`01`), `Ch 3` (`03`).
     - `03-instruction-selection-regalloc-codegen` (Ch 5) uses `3.1`/`3.2`, cites `Chapter 2` (`02`).
     - `04-tiered-jits-runtime-gc` (Ch 6) `index.ts` cites `Chapters 2 & 3` (actually 4 & 5); uses `4.1`/`4.2`; `concurrentGcAndBarriers.tsx:817` points to `"Chapter 5: AI Compilers"` (now Ch 7).
     - `05-ai-compilers-mlir-triton-xla` (Ch 7) uses `5.1`/`5.2`; `tritonWasmAndGuardPages.tsx:1122` says `"completing Chapter 5"` (now Ch 7).
     - `06-formal-grammars-automata-basics/cfgAndPredictiveParsing.tsx:545` says `"foreshadowing Chapter 2!"` for dataflow fixed-point (now Ch 4).
   - **`ir` (`index.ts` order: `04→01→02→05→06→03`):**
     - `01-text-analysis-inverted-indexes` (Ch 2) `index.ts` claims `"None (root chapter)"` and uses `1.1`/`1.2`.
     - `02-ranking-bm25-wand-pruning` (Ch 3) uses `2.1`/`2.2`, cites `Chapter 1` for `01` (Ch 2) and `Chapter 3` for `03` (Ch 6).
     - `06-query-understanding-ltr-lambdamart` (Ch 5) `queryUnderstandingAndAutocomplete.tsx:305` says `"In Chapter 2, we saw how Okapi BM25..."` (BM25 is Ch 3).
     - `03-hybrid-vector-retrieval-eval` (Ch 6) uses `3.1`/`3.2`.
   - **`webdev` (`index.ts` order: `05→01→06→02→03→04→07`):**
     - `01-browser-dom-layout-compositor` (Ch 2) uses `1.1`/`1.2`; `layoutPaintCompositorAndSota.tsx:953` cites `"Chapter 2"` for Event Loop (Ch 4).
     - `02-event-loop-v8-core-web-vitals` (Ch 4) uses `2.1`/`2.2`; `CoreWebVitalsLab.tsx:469` says `POE Simulator · Ch 2`; `eventLoopAndFrameBudgets.tsx:836` cites `"Chapter 4"` for Web Workers (Ch 6).
     - `03-http-caching-ssr-hydration` (Ch 5) uses `3.1`/`3.2`; `HttpCacheHydrationLab.tsx:558` says `POE Simulator · Ch 3`.
     - `04-workers-storage-browser-security` (Ch 6) uses `4.1`/`4.2`; `workersAndStorage.tsx:650` cites `"Chapter 3"` for HTTP caching (Ch 5).
   - **`perf` (`index.ts` order: `04→01→02→05→03→06`):**
     - `01-tail-latency-hdrhistogram-omission` (Ch 2) `index.ts` claims `"None — Chapter 1 starts from..."`; uses `1.1`/`1.2`; `hdrHistogramInternals.tsx:679` cites `"Chapter 2"` for Gregg's Flame Graphs (Ch 3).
     - `02-flame-graphs-tma-ebpf` (Ch 3) uses `2.1`/`2.2`, cites `Ch 1` for `01` (Ch 2).
     - `05-allocators-gc-disk-io-profiling` (Ch 4) `vmFaultsAndDiskIoProfiling.tsx:763` cites `"Chapter 3's bounded..."` backpressure (which is **Ch 5**, a future chapter!).
     - `03-microbenchmarks-backpressure` (Ch 5) uses `3.1`/`3.2`; `useRedAndBackpressure.tsx:635` says `"all three chapters of Performance Engineering unify here"`.
   - **`testing` (`index.ts` order: `04→01→05→02→03→06`):**
     - `04-testing-basics-bva-unit-anatomy/unitTestAnatomyAndTestability.tsx:498,574,589-597` (Ch 1) still calls `01` `"Module 1"`, `02` `"Module 2"`, `03` `"Module 3"`.
     - `01-test-pyramids-mutation-testing` (Ch 2) uses `1.1`/`1.2`; `coverageAndMutationTesting.tsx:779` cites `"Chapter 2"` for PBT/Fuzzing (Ch 4).
     - `05-integration-contracts-e2e-playwright` (Ch 3) `ephemeralIntegrationAndContracts.tsx:361` cites `Module 1` (Ch 2) and `playwrightE2eAndFlakeTriage.tsx:383` cites `"Module 3 (Deterministic Simulation Testing)"` (Ch 5, a future chapter!).
     - `02-property-testing-coverage-fuzzing` (Ch 4) uses `2.1`/`2.2`; `coverageGuidedFuzzingAndSanitizers.tsx:928-955` cites `Chapter 1/2/3`.
     - `03-deterministic-simulation-chaos` (Ch 5) uses `3.1`/`3.2`.
   - **`parallel` (`index.ts` order: `04→01→02→05→03→06`):**
     - `04-threads-simd-memory-basics/threadsTasksAndFalseSharing.tsx:1066` (Ch 1) says `"Gunther's Universal Scalability Law (Chapter 1 of this series)"` (USL is Ch 2).
     - `01-work-span-amdahl-usl` (Ch 2) `index.ts` claims `"None within Parallel Computing (root chapter)"`; uses `1.1`/`1.2`; cites `Chapter 2` for work-stealing (Ch 3).
     - `02-parallel-primitives-work-stealing` (Ch 3) uses `2.1`/`2.2`; `prefixScanAndCompaction.tsx:558` cites `"Chapter 3"` for 32-bank padding (Ch 5).
     - `03-gpu-simt-roofline-collectives` (Ch 5) uses `3.1`/`3.2`; cites `Chapter 1/2` (`01`/`02`).

6. **Duplicate Topic Teaching Across Merged Old + Wave-1 P2 Chapters:**
   - **`ir`:** `NDCG@K` and `Team-Draft Interleaving` are taught from scratch in both Ch 1 (`04/cranfieldEvalAndStaffOps.tsx`, slides `ir04-ndcg-worked-derivation`, `ir04-position-bias-team-draft-interleaving`) AND Ch 6 (`03/lateInteractionAndRankingEval.tsx`, slides `offline-metrics-precision-mrr-ndcg`, `online-eval-interleaving-and-position-bias`). Multi-Stage Funnels are taught in both Ch 5 (`06/multiStageFunnelAndLambdaMart.tsx`, `multi-stage-funnel-sizing-math`) AND Ch 6 (`03/semanticRetrievalAndHybridFusion.tsx`, `multi-stage-reranking-waterfall`). Refactor Ch 6 to *build on* Ch 1/Ch 5 (e.g., ColBERT/Hybrid eval pitfalls & LLM-as-judge calibration) instead of re-deriving `DCG/IDCG` and `Team-Draft` from zero.
   - **`perf`:** Coordinated Omission (`CO`) appears in Ch 1 (`04/latencyThroughputPhysics.tsx`), Ch 2 (`01/tailLatencyAndOmission.tsx`), AND Ch 6 (`06/loadTestingAndCapacityPlanning.tsx`); USE/RED & Little's Law/$M/M/1$ knee are taught from scratch in both Ch 1 (`04/amdahlQueueingDiagnostics.tsx`) AND Ch 5 (`03/useRedAndBackpressure.tsx`); FP/DWARF/ORC stack unwinding appears in both Ch 3 (`02/samplingAndFlameGraphs.tsx`) AND Ch 6 (`06/continuousProfilingAndPerfCi.tsx`). Deduplicate Ch 5 and Ch 6 to focus on admission control/backpressure dynamics and fleet-scale eBPF unwinding (`SFrame`/`debuginfod`) while referencing Ch 1–3 foundations.
   - **`webdev`:** CSS Cascade / Specificity / `@layer` is taught in Ch 1 (`05/documentHtmlAndCssCascade.tsx`) and repeated in Ch 2 (`01/domCssomAndRenderTree.tsx`, `CssomCascadeAndRenderTreeSvg`). Tighten Ch 2 to focus on *CSSOM tree construction & render-blocking* rather than re-explaining `(a,b,c)` specificity.

7. **`ir` · Unexplained `HNSW` Dependency in Ch 5 & Ch 6:**
   - **Locations:** `src/content/ir/03-hybrid-vector-retrieval-eval/semanticRetrievalAndHybridFusion.tsx` (`bi-encoder-vs-cross-encoder`, `multi-stage-reranking-waterfall`) and `src/content/ir/06-query-understanding-ltr-lambdamart/multiStageFunnelAndLambdaMart.tsx` (`multi-stage-funnel-sizing-math`).
   - **Defect:** Slides reference `"HNSW ANN (~4-8 ms for 10M docs)"` and `"Sub-linear graph hops"` without briefly explaining Hierarchical Navigable Small World navigable multi-layer skip-graphs or explicitly cross-linking to the `Databases & Storage Engines` Vector ANN chapter. Add a 1-paragraph mechanism recap + explicit cross-subject link.

---

### P2 Polish (Citation Precision & Minor Cross-Links)

8. **`perf/06` · Minor Citation Venue / Author Precision Fixes:**
   - **Locations:** `src/content/perf/06-load-testing-capacity-continuous-prof/continuousProfilingAndPerfCi.tsx`:
     - Line `243`: Google-Wide Profiling (`Ren et al., 2010`) lists venue as `'IEEE Micro / OSDI'` — GWP was published in **IEEE Micro**, Vol. 30, No. 4 (2010), not OSDI.
     - Lines `341–345`: Lists `'Continuous Profiling with eBPF DWARF Unwinding'` by `'Javier Honduvilla Coto, Frederic Branczyk'` (`FOSDEM 2023`). The actual FOSDEM 2023 talk was titled **"Walking native stacks in BPF without frame pointers"** by **Javier Honduvilla Coto & Vaishali Thakkar**.
9. **`webdev/05` · Forward Mention of `AOM` in Ch 1:**
   - **Location:** `src/content/webdev/05-html-css-layout-dom-basics/documentHtmlAndCssCascade.tsx` (`SemanticVsDivSoupSvg`, lines `81–113`).
   - **Fix:** Briefly define `Accessibility Object Model (AOM)` in one crisp phrase on that Ch 1 slide or defer deep AOM details cleanly with a forward note to Ch 7 (`aom-accessibility-tree-pipeline`).

---

## 4. Exact Remediation Locations Summary

| Priority | Subject | Exact Files / Lines to Edit |
|---|---|---|
| **P0** | `perf` | `src/content/perf/04-latency-throughput-amdahl-basics/amdahlQueueingDiagnostics.tsx:163-196` (fix `Mm1QueueKneeSvg` `20.0×` vs `KNEE (> 75%)` overlap) |
| **P0** | `webdev` | `src/content/webdev/index.ts`, `06-js-execution-closures-signals/jsExecutionClosuresAsync.tsx:936`, `stateSyncVdomSignalsCompiler.tsx` (resolve Ch 3↔Ch 4 Event Loop / V8 dependency inversion) |
| **P0** | `compilers` | `src/content/compilers/01-lexing-parsing-ast-lowering/cstRecoveryTypesAndLowering.tsx:409-624` & `07-semantic-analysis-types-abis/nameResolutionAndTypeSystems.tsx` (move/dedup $\Gamma \vdash e : \tau$ & HM unification out of Ch 2 into Ch 3) |
| **P0** | `parallel` | `src/content/parallel/05-openmp-rayon-stencils-sparse/stencilTilingAndSparseSpmv.tsx:321,360-366,442` (remove Ch 5 Roofline/GPU prereq & forward leak from Ch 4) |
| **P1** | All 6 | Update `Topic.number`, `Section.number`, `prerequisites`, `tag`, lab badges, and `Chapter X` / `Module X` refs in `compilers/{01..06}`, `ir/{01..03,06}`, `webdev/{01..04,06}`, `perf/{01..03,05}`, `testing/{01..05}`, `parallel/{01..04}` to match `index.ts` module numbers `1..6/7` |
| **P1** | `ir`, `perf`, `webdev` | Deduplicate `NDCG/Interleaving/Funnel` (`ir/03`), `CO/USE-RED/Unwinding` (`perf/03,06`), and `Specificity/@layer` (`webdev/01`); add HNSW mechanism recap/cross-link in `ir/03` & `ir/06` |
| **P2** | `perf`, `webdev` | `src/content/perf/06-load-testing-capacity-continuous-prof/continuousProfilingAndPerfCi.tsx:243,341-345` (fix GWP venue & FOSDEM 2023 title/authors); `src/content/webdev/05-html-css-layout-dom-basics/documentHtmlAndCssCascade.tsx:81-113` (1-line AOM gloss) |


---

## Persona 3 — University Professor & Instructional / Course Designer

## Persona 3 — University Professor & Instructional / Course Designer Audit
**Audit Scope:** Wave-1 P2 Expanded Engineering Subjects (`compilers 01..07`, `ir 01..06`, `webdev 01..07`, `perf 01..06`, `testing 01..06`, `parallel 01..06` — 38 chapters, 38 bespoke interactive labs, and `curriculum/*.md` blueprints)  
**Rubric:** `REVIEW_GUIDANCE.md` §4 (Sweller Cognitive Load & `1440×900` Slide Ergonomics, Mayer Visual Design & Component Diversity, Narrative Flow & Spiral Scaffolding, `<Fragment>` Pacing & Worked Examples, Step-0 POE Lab Alignment & `<CheckQuestion>` Retrieval Practice)

---

### 1. Overall Pedagogy Grade & Course-Designer Verdict

- **Overall Pedagogy Grade:** **`B+`**
  - Per-subject breakdown: **IR (`A-`)**, **Testing (`B+`)**, **Compilers (`B+`)**, **Parallel (`B+`)**, **Perf (`B`)**, **WebDev (`B`)**.
- **6-Stage & Anti-Compression Verdict (Bottom-Missing / Middle-Compressed / Top-Missing):**
  - **Bottom-Missing:** **Resolved** across all 6 subjects by Wave-1 P2 foundational chapters (`compilers/06`, `ir/04`, `webdev/05`, `perf/04`, `testing/04`, `parallel/04`), which introduce formal languages/automata, Boolean/TF-IDF/Cranfield, semantic HTML/CSS/DOM, latency/throughput/Amdahl/M/M/1, EP/BVA/AAA, and Flynn/threads/false-sharing/SIMD before advanced engines.
  - **Middle-Compressed:** **Resolved** — dedicated mid-tier chapters (`compilers/07` Semantic Analysis & ABIs, `ir/05..06` Crawling/PageRank/SimHash & Query Understanding/LTR, `webdev/06` JS Closures/Signals, `perf/05` Allocators/GC/Disk I/O, `testing/05` Integration/Contracts/Playwright, `parallel/05` OpenMP/Rayon/Stencils/SpMV) give each pillar full 2-topic, 12–17 slide room plus its own simulator.
  - **Top-Missing:** **Resolved** — every subject reaches 2024–2026 SOTA and Staff/Principal diagnostics (`webdev/07` WCAG 2.2/tus/SSE/WebTransport, `perf/06` continuous eBPF profiling/`N+2`, `testing/06` Loom/DPOR/speculative merge queues, `parallel/06` $\alpha$-$\beta$ MPI collectives/exascale topologies, `compilers/05` MLIR/Triton/Wasm, `ir/03` ColBERT/RRF/hybrid).
- **Why not `A` yet:** While individual slide craft, `<Fragment>` discipline, and Step-0 POE labs are exceptionally consistent, inserting the Wave-1 P2 chapters ahead of and between the original modules in `src/content/<subj>/index.ts` left **systemic P0 chapter/section numbering collisions in the live UI across all 6 subjects**, **stale `Chapter N` cross-references and backwards prerequisites** (including `Ch 4 → Ch 5` in `parallel` and `Ch 3 → Ch 4` in `webdev`), **1 verified P0 SVG text collision** (`parallel/06`), and **6 dark-mode SVG `#ffffff` contrast defects**.

---

### 2. Verified Strengths (Across the 38-Chapter Corpus)

1. **Zero `<Fragment>` / `<Derivation>` / `<Callout>` Structural Bugs (100% Automated Gate Pass):**
   - **0 `fragments: N` vs. `<Fragment index={...}>` mismatches** and **0 `<Fragment>` tags inside `notes`** across all 38 chapters.
   - **100% of `<Derivation>` primitives** pass `revealAllByDefault={false}` (e.g., `compilers/07/.../nameResolutionAndTypeSystems.tsx:688`, `perf/06/.../loadTestingAndCapacityPlanning.tsx:343`, `testing/06/.../ciMergeQueuesAndProgressiveRollouts.tsx:263`).
   - **100% of `<Callout>` primitives** use valid kinds (`'invariant' | 'production' | 'pitfall' | 'research'`).
2. **Step-0 Predict–Observe–Explain (POE) Labs & Reduced-Motion Hygiene (38 / 38 Labs):**
   - Every `labs/*.tsx` file honors `useSlidePlayback().reducedMotion` and renders an explicit question stem directly above its `Predict:` buttons before revealing step traces or verdicts.
3. **High Visual Diversity & Custom Inline SVGs:**
   - Nearly every conceptual/mechanism slide pairs `lab-grid-2`/`lab-grid-3` beats with a bespoke `*Svg` diagram (e.g., Chomsky Hierarchy, Thompson NFA templates, Dangling-Else trees, BVA 6-point stencil, System V AMD64 stack frame, Closed- vs. Open-Loop arrival clocks) or interactive `StateTrace`/`CodeWalkthrough`/`MetricChart`.
4. **Balanced `<CheckQuestion>` Retrieval Options & Conceptual Transfer:**
   - `correctId` distribution across `a / b / c / d` is nearly uniform in every subject:
     - `compilers` (28 CQs): `7 / 7 / 7 / 7`
     - `ir` (27 CQs): `7 / 7 / 7 / 6`
     - `webdev` (30 CQs): `8 / 8 / 7 / 7`
     - `perf` (24 CQs): `6 / 6 / 6 / 6`
     - `testing` (26 CQs): `6 / 8 / 6 / 6`
     - `parallel` (24 CQs): `6 / 6 / 6 / 6`
   - Questions consistently test misconception transfer (`RIP` model, `M/M/1` knee, `LambdaMART` $|\Delta\text{NDCG}|$, `Rowan` Green–Red reuse, `Pact` vs. `SAVEPOINT` MVCC) rather than trivial term recall.
5. **Strong Small-Number Worked Examples:**
   - Concrete traces abound: `10 VUs vs. 200 RPS` during a `200 ms` STW GC pause (`perf/06/.../loadTestingAndCapacityPlanning.tsx#co-formal-worked-example`), `4-doc AP` with missed hit at rank 4 (`ir/04/.../cranfieldEvalAndStaffOps.tsx#ir04-pr-curve-map-mrr`), `struct Bad { bool a; u64 b; u8 c; }` byte offsets (`compilers/07/.../dataLayoutAndCallingConventions.tsx#natural-alignment-and-padding-rules`), and batch `B=8, p=5%` merge-queue bisection (`testing/06/.../ciMergeQueuesAndProgressiveRollouts.tsx#speculative-merge-queues-math`).

---

### 3. Verified Gaps (`P0 Must-Fix` / `P1 High-Impact` / `P2 Polish`)

#### P0 — Must-Fix (Course Architecture, Numbering Collisions & Visual Overlap)

1. **P0 · Systemic Chapter / Topic / Section Numbering Collisions Across ALL 6 Subjects (`DeckViewer.tsx` + `SubjectPage.tsx`):**
   - `DeckViewer.tsx:432,448,463` and `SubjectPage.tsx:77,93,108` render `Ch {mod.number}` alongside hardcoded `topic.number` and `§{section.number}`. Because Wave-1 P2 chapters were reordered in `src/content/<subj>/index.ts` without updating `module.number`, `topic.number`, and `section.number` inside the original chapter files, **every single subject displays duplicate/out-of-order section numbers in the navigation tree and slide headers**:
     - **Compilers:** Ch 1 (`06`) renders `1.x` AND **Ch 2 (`01`) also renders `1.x / §1.1.1`–`§1.2.2`**; Ch 3 (`07`) renders `3.x` AND **Ch 5 (`03`) also renders `3.x / §3.1.1`–`§3.2.2`**; Ch 4 (`02`) renders `2.x`; Ch 6 (`04`) renders `4.x`; Ch 7 (`05`) renders `5.x`.
     - **IR:** Ch 1 (`04`) AND **Ch 2 (`01`)** both render `1.x / §1.1.1`; Ch 3 (`02`) renders `2.x`; Ch 6 (`03`) renders `3.x`.
     - **WebDev:** Ch 1 (`05`) AND **Ch 2 (`01`)** both render `1.x`; Ch 3 (`06`) AND **Ch 5 (`03`)** both render `3.x`; Ch 4 (`02`) renders `2.x`; Ch 6 (`04`) renders `4.x`.
     - **Perf:** Ch 1 (`04`) AND **Ch 2 (`01`)** both render `1.x`; Ch 3 (`02`) renders `2.x`; Ch 5 (`03`) renders `3.x`.
     - **Testing:** Ch 1 (`04`) AND **Ch 2 (`01`)** both render `1.x`; Ch 3 (`05`) AND **Ch 5 (`03`)** both render `3.x`; Ch 4 (`02`) renders `2.x`.
     - **Parallel:** Ch 1 (`04`) AND **Ch 2 (`01`)** both render `1.x`; Ch 3 (`02`) renders `2.x`; Ch 5 (`03`) renders `3.x`.

2. **P0 · Backwards Prerequisite Cycles & Stale `Chapter N` Cross-References (Spiral Scaffolding Breaks):**
   - **Backwards Dependency in `parallel`:** `src/content/parallel/05-openmp-rayon-stencils-sparse/stencilTilingAndSparseSpmv.tsx:321,364,442` (**Chapter 4**) explicitly declares `'Chapter 3 (parallel-03-gpu-collectives): Roofline Operational Intensity (FLOP/B)'` as a prerequisite and references `"GPU Shared-Memory tiling from Chapter 3"`, even though `03-gpu-simt-roofline-collectives` is **Chapter 5** (taught *after* Chapter 4).
   - **Backwards Dependency in `webdev`:** `src/content/webdev/06-js-execution-closures-signals/jsExecutionClosuresAsync.tsx:936` (**Chapter 3**, `§3.1.3`) lists `'Chapter 2 (Browser Event Loop & Microtasks)'` as a prerequisite, even though Event Loop & Microtasks (`02-event-loop-v8-core-web-vitals`) is **Chapter 4**.
   - **Duplicate/Out-of-Order Topic in `compilers`:** `src/content/compilers/01-lexing-parsing-ast-lowering/cstRecoveryTypesAndLowering.tsx` (**Chapter 2**) teaches Bidirectional / Hindley–Milner type inference in `rowan-csts-and-type-inference` *before* `src/content/compilers/07-semantic-analysis-types-abis/nameResolutionAndTypeSystems.tsx` (**Chapter 3**) introduces lexical scope chains, formal typing judgments (`Γ ⊢ e : τ`), and bidirectional type checking. Additionally, `compilers/01-lexing-parsing-ast-lowering/index.ts:12` still claims `"No prior Compilers chapters assumed"` (ignoring Ch 1 `06`), `cstRecoveryTypesAndLowering.tsx:226,318,650,676,694,869` refers to SSA as `Ch 2` (now **Ch 4**), and `06-formal-grammars-automata-basics/cfgAndPredictiveParsing.tsx:545` foreshadows dataflow analysis as `Chapter 2` (now **Ch 4**).
   - **Other Stale `Chapter N` / `module.prerequisites` Texts:**
     - `ir/01-text-analysis-inverted-indexes/index.ts` (Ch 2) claims `"None (root chapter)"`; `ir/06-query-understanding-ltr-lambdamart/queryUnderstandingAndAutocomplete.tsx:305` cites BM25 as `Chapter 2` (now **Ch 3**); `ir/06/.../multiStageFunnelAndLambdaMart.tsx:824` claims Ch 5 completes the stack (Ch 6 is Hybrid Vector).
     - `perf/01-tail-latency-hdrhistogram-omission/index.ts:12` (Ch 2) claims `"None — Chapter 1 starts from basic systems intuition"`; `perf/05/.../vmFaultsAndDiskIoProfiling.tsx:763` cites `Chapter 3` for bounded in-flight concurrency (now **Ch 5**); `perf/06/.../index.ts:12` cites `'Chapters 3 & 5'` (now **Ch 5 & Ch 4**); `perf/03/.../useRedAndBackpressure.tsx:749,751` titles its final synthesis check `Chapter 3 Synthesis` (now **Ch 5**).
     - `testing/01-test-pyramids-mutation-testing/index.ts` (Ch 2) claims `"No prior Software Testing chapters assumed"`; `testing/04/.../unitTestAnatomyAndTestability.tsx:498,574` cites Mutation Testing as `Chapter 1` (now **Ch 2**); `testing/02/.../coverageGuidedFuzzingAndSanitizers.tsx:947–955` lists `Chapters 1, 2, 3` instead of `Ch 2, 4, 5`.
     - `parallel/04/.../threadsTasksAndFalseSharing.tsx:1066` cites USL as `Chapter 1` (now **Ch 2**); `parallel/01/.../index.ts` (Ch 2) claims `"None within Parallel Computing (root chapter)"`.

3. **P0 · SVG Text Collision (`parallel`):**
   - `src/content/parallel/06-distributed-mpi-collectives-topology/mpiMessagePassingAndGhostHalos.tsx:307–309` (`DomainDecompSvg()`): inside the **B. 2D Pencil** panel (`x=284..536`, center `x=410`), the subtitle `<text x="680" y="186">` (`"3D Fast Fourier Transforms (P ≤ N²)"`) uses `x="680"` instead of `x="410"`, causing it to render directly on top of **C. 3D Block**'s caption `"Optimal surface-to-volume (5.3× less @ P=64)"` at `(680, 186)` (line 337).

---

#### P1 — High-Impact (Contrast, `1440×900` Density, Visual Diversity & Retrieval Spacing)

1. **P1 · Dark-Mode SVG Contrast Violations (`fill="#ffffff"` on `var(--accent)` / `var(--ok)`):**
   - In `src/styles/tokens.css`, dark-mode `--accent` is `#60a5fa`, `--ok` is `#34d399`, and `--danger` is `#f87171`. Six labs place `fill="#ffffff"` SVG text directly on those fills (< 2.6:1 contrast in dark mode):
     - `src/content/compilers/01-lexing-parsing-ast-lowering/labs/PrattAndLrParserLab.tsx:717`
     - `src/content/compilers/04-tiered-jits-runtime-gc/labs/TieredJitAndGcLab.tsx:788`
     - `src/content/compilers/05-ai-compilers-mlir-triton-xla/labs/MlirTritonFusionLab.tsx:1136`
     - `src/content/ir/02-ranking-bm25-wand-pruning/labs/Bm25WandPruningLab.tsx:748`
     - `src/content/ir/06-query-understanding-ltr-lambdamart/labs/QueryIntentAndLtrLab.tsx:684`
     - `src/content/testing/01-test-pyramids-mutation-testing/labs/MutationCoverageLab.tsx:817`

2. **P1 · `1440×900` Slide Cramming & Missing Progressive `<Fragment>` Beats:**
   - `src/content/webdev/03-http-caching-ssr-hydration/httpCachingAndCdnShielding.tsx` (`#cache-control-directives-matrix`, lines 415–505): packs a 6-row × 4-column table plus a 3-card `lab-grid-3` (~214 visible words), risking vertical overflow at `1440×900`.
   - `src/content/webdev/01-browser-dom-layout-compositor/layoutPaintCompositorAndSota.tsx` (`#forced-synchronous-layout-thrashing`, lines 515–603): `fragments: 0` dumps two side-by-side `<pre>` code blocks AND a 5-step `<StateTrace>` simultaneously.
   - `src/content/perf/04-latency-throughput-amdahl-basics/latencyThroughputPhysics.tsx`:
     - `#core-units-definitions` (lines 270–338) stacks two `lab-grid-2` rows (4 `panel-box`es, ~184 words) with zero visual diagram.
     - `#fanout-tail-amplification-derivation` has `fragments: 0` with a `<Derivation>` plus comparison cards underneath.
   - `src/content/testing/05-integration-contracts-e2e-playwright/ephemeralIntegrationAndContracts.tsx` (`#sota-2026-and-staff-integration`, lines 1010–1060): combines a summary banner, 12-line raw `<pre><code>` block, and dense multi-bullet card (~206 words) with no `CodeWalkthrough` or visual diagram.

3. **P1 · Visual Diversity — True Grid-Only Slides & Back-to-Back Streaks:**
   - `src/content/perf/05-allocators-gc-disk-io-profiling/vmFaultsAndDiskIoProfiling.tsx`: 3 grid-only slides (`#linux-psi-memory-and-io`, `#o-direct-and-io-uring-sota`, `#staff-memory-gc-io-playbook`), including a back-to-back streak of 2 (`#o-direct-and-io-uring-sota` → `#staff-memory-gc-io-playbook`) with zero SVG/diagram anchor.
   - `src/content/webdev/05-html-css-layout-dom-basics/layoutEnginesAndDomEvents.tsx`: 3 text-card-only slides (`#container-queries-has-sota`, `#stoppropagation-preventdefault-passive`, `#staff-diagnostics-cascade-layout-events`).

4. **P1 · Retrieval Spacing (`<CheckQuestion>` Bunching & Unchecked Sections):**
   - **Perf:** `04-latency-throughput-amdahl-basics` (`§1.1.1`–`1.1.2`, `§1.2.1`–`1.2.2` have `0` CQs while `§1.1.3` and `§1.2.3` bundle `2` CQs each) and `03-microbenchmarks-backpressure/useRedAndBackpressure.tsx` (`§3.2.1`–`3.2.2` have `0` CQs; `§3.2.3` bundles `2` CQs). Moving 1 CQ into the earlier Concept/Mechanism sections improves Bjork spaced retrieval.
   - **WebDev / Testing / Parallel:** Sections lacking end-of-section `<CheckQuestion>`: `webdev` `§1.1.3`, `§1.2.2`, `§7.1.1`, `§7.2.1`; `testing` `§2.2.2`; `parallel` `§1.1.3`, `§2.2.2`.

---

#### P2 — Polish

1. **P2 · `CodeWalkthrough` Missing JS/TS Grammar (`webdev/05` & `webdev/06`):**
   - `src/primitives/CodeWalkthrough.tsx:28` only accepts `'c' | 'nasm' | 'rust' | 'bash' | 'python' | 'sql'`, forcing `webdev/06-js-execution-closures-signals/stateSyncVdomSignalsCompiler.tsx:475–476` to render a React hooks snippet with `filename="polling-badge.c" language="c"`, and `jsExecutionClosuresAsync.tsx:541,791,1061` and `webdev/05/.../layoutEnginesAndDomEvents.tsx:693` to display `C · click highlighted lines to jump` over JavaScript code.
2. **P2 · Under-Fragmented Multi-Panel Slides (`webdev/07`):**
   - `src/content/webdev/07-accessibility-forms-realtime-webrtc/a11yFormsAndResilientUploads.tsx` (`#first-rule-of-aria-accessible-name`, `#aria-live-ai-streaming-regions`) and `realtimeWebTransportAndWebrtc.tsx` (`#backpressure-mobile-handoff-thundering-herd`) use `fragments: 1` across 4–6 panels; splitting into `fragments: 2` or `3` improves cognitive pacing.
3. **P2 · Probability Exponent Typo (`testing/06`):**
   - `src/content/testing/06-concurrency-security-ci-merge-queues/ciMergeQueuesAndProgressiveRollouts.tsx:325` (`notes`): writes `1 - 0.98 = 15%` instead of `1 - 0.98^8 ≈ 15%`.

---

### 4. Exact Remediation Plan & Locations

| Priority | Subject / Scope | Exact File(s) & Slide/Line Targets | Concrete Fix |
|---|---|---|---|
| **P0** | All 6 subjects | `src/content/{compilers,ir,webdev,perf,testing,parallel}/**/index.ts` & `*.tsx` (`topic.number`, `section.number`, `module.prerequisites`, `Ch N` prose/notes) | Reconcile `module.number`, `topic.number` (`X.Y`), `section.number` (`X.Y.Z`), `prerequisites`, and all `Chapter N` cross-references to match the final `1..6/7` order in each subject's `index.ts`. |
| **P0** | `parallel` | `src/content/parallel/05-openmp-rayon-stencils-sparse/stencilTilingAndSparseSpmv.tsx:321,364,442` | Remove backwards Ch 5 (`parallel-03-gpu-collectives`) prerequisite from Ch 4; define CPU operational intensity locally or frame GPU Shared-Memory symmetry as a forward link to Ch 5. |
| **P0** | `webdev` | `src/content/webdev/06-js-execution-closures-signals/jsExecutionClosuresAsync.tsx:936` | Replace backwards Ch 4 (`Event Loop & Microtasks`) prerequisite in Ch 3 `§3.1.3` with self-contained microtask queue framing + forward link to Ch 4. |
| **P0** | `compilers` | `01-lexing-parsing-ast-lowering/cstRecoveryTypesAndLowering.tsx` (Ch 2) vs. `07-semantic-analysis-types-abis/nameResolutionAndTypeSystems.tsx` (Ch 3) | Trim Ch 2's bidirectional/HM slide to a motivating preview of AST lowering, keeping formal typing judgments (`Γ ⊢ e : τ`) and bidirectional checking anchored in Ch 3 after lexical scope resolution. |
| **P0** | `parallel` | `src/content/parallel/06-distributed-mpi-collectives-topology/mpiMessagePassingAndGhostHalos.tsx:307` | Change `x="680"` to `x="410"` on `"3D Fast Fourier Transforms (P ≤ N²)"` inside `DomainDecompSvg()`. |
| **P1** | `compilers`, `ir`, `testing` | `PrattAndLrParserLab.tsx:717`, `TieredJitAndGcLab.tsx:788`, `MlirTritonFusionLab.tsx:1136`, `Bm25WandPruningLab.tsx:748`, `QueryIntentAndLtrLab.tsx:684`, `MutationCoverageLab.tsx:817` | Replace `fill="#ffffff"` on `--accent`/`--ok` solid fills with `*-soft` backgrounds + matching semantic stroke/text vars or `var(--bg-stage)` for dark-mode AA+ contrast. |
| **P1** | `webdev`, `perf`, `testing` | `httpCachingAndCdnShielding.tsx#cache-control-directives-matrix`, `layoutPaintCompositorAndSota.tsx#forced-synchronous-layout-thrashing`, `latencyThroughputPhysics.tsx#core-units-definitions`, `ephemeralIntegrationAndContracts.tsx#sota-2026-and-staff-integration` | Split `cache-control-directives-matrix` or condense the 3-card row; add `<Fragment index={1}>` to `forced-synchronous-layout-thrashing`; add a small `1 ns → 70 ms` / units SVG or `CodeWalkthrough` to replace stacked card/pre blocks. |
| **P1** | `perf`, `webdev` | `vmFaultsAndDiskIoProfiling.tsx` (`#o-direct-and-io-uring-sota` → `#staff-memory-gc-io-playbook`), `layoutEnginesAndDomEvents.tsx` | Add an `O_DIRECT` vs. `io_uring` SQ/CQ ring SVG in `perf/05` and a `@container` vs. `@media` SVG in `webdev/05` to break card-only streaks. |
| **P1** | `perf`, `webdev`, `testing`, `parallel` | `perf/04` (`§1.1.3`, `§1.2.3`), `perf/03` (`§3.2.3`), `webdev/05,07`, `testing/02`, `parallel/02,04` | Redistribute 1 `<CheckQuestion>` per section in `perf` and add missing end-of-section `<CheckQuestion>` slides in `webdev`/`testing`/`parallel` unchecked sections. |
| **P2** | `CodeWalkthrough` + `webdev`, `testing` | `src/primitives/CodeWalkthrough.tsx:28`, `stateSyncVdomSignalsCompiler.tsx:475`, `jsExecutionClosuresAsync.tsx:541,791,1061`, `layoutEnginesAndDomEvents.tsx:693`, `ciMergeQueuesAndProgressiveRollouts.tsx:325` | Import `prism-javascript` / `prism-typescript` in `CodeWalkthrough.tsx`, rename `polling-badge.c` → `PollingBadge.tsx`, and fix `1 - 0.98^8 ≈ 15%` in `testing/06`. |

---

## Persona 4 — Production Systems Practitioner

## Persona 4 — Production Systems Practitioner Audit: P2 Expanded Engineering Subjects

**Target Group:** `compilers 01..07`, `ir 01..06`, `webdev 01..07`, `perf 01..06`, `testing 01..06`, `parallel 01..06` (38 chapters, 38 interactive labs, 651 slides verified across `curriculum/*.md` and `src/content/**`)  
**Rubric:** `REVIEW_GUIDANCE.md §5` (Explicit Theory-to-Practice Causal Bridges, Live CLI & Observability Diagnostics, Tuning Cliffs & Operational Traps, Case Studies/Incidents/CVEs across Engineering Lenses, "Apply Tomorrow" Sizing Math, Practitioner Grade + P0/P1/P2 Plan)

---

### Executive Verdict & Subject Grades

Across the 6 expanded engineering subjects, the **Wave-1 P2 chapters (`compilers/06..07`, `ir/04..06`, `webdev/05..07`, `perf/04..06`, `testing/04..06`, `parallel/04..06`)** dramatically strengthen Stage 1–2 fundamentals and Stage 6 production bridges (CLI workflows, sizing math, tuning cliffs, and capacity proofs). Across all **651 slides** and **38 labs**, automated & manual checks confirm:
- **Zero** `fragments: N` vs. `<Fragment index={k}>` mismatches
- **Zero** `<Fragment>` tags inside `notes`
- **Zero** `<Derivation>` components missing `revealAllByDefault={false}`
- **Zero** `<CustomLab>` instances missing `useSlidePlayback().reducedMotion` or missing POE question stems above `Predict:` buttons
- **Zero** `Bottom-Missing` or `Middle-Compressed` chapters across all 6 subjects

However, direct file inspection and CLI/CVE verification uncovered **5 P0 Must-Fix defects** (1 SVG coordinate overlap causing colliding text, and 4 non-existent/invalid CLI flags/event names across `perf`, `testing`, and `parallel`) plus **1 misleading CVE tag** and targeted **P1/P2 live-CLI, tuning-cliff, and postmortem gaps** concentrated primarily in the older Phase-1/2 chapters (`compilers/01..02`, `ir/01..03`, `webdev/01,03`, `testing/01,03`, `parallel/02..03`).

| Subject | Ch | Practitioner Grade | Primary Practitioner Assessment |
|---|---:|---|---|
| **Compilers** (`compilers 01..07`) | 7 | **B+** | Wave-1 Ch 1 (`06`, ReDoS/RE2/`regex-cli`) & Ch 3 (`07`, `pahole`, `-fno-omit-frame-pointer` eBPF unwind, `abidiff`) plus Ch 5 (`bolt`) & Ch 7 (`ncu`, `TORCH_LOGS`) are strong; Ch 2 (`01`) & Ch 4 (`02`) lack live compiler diagnostic CLI flags (`-Rpass-missed`, `opt -print-after-all`). |
| **Information Retrieval** (`ir 01..06`) | 6 | **B+** | Wave-1 Ch 1 (`04`, `explain=true`, `dfs_query_then_fetch`), Ch 4 (`05`, 10B-page RAM/socket sizing & tarpits), & Ch 5 (`06`, IPS debiasing, PSI feature skew, L2 circuit breaker) are great; Ch 2 (`01`), Ch 3 (`02`), & Ch 6 (`03`) lack live engine CLI/profiling (`_analyze`, `_search?profile=true`, `vmtouch`) and HNSW pre/post-filter cardinality collapse. |
| **Web Development** (`webdev 01..07`) | 7 | **A-** | Outstanding end-to-end production bridges across `curl`, `PerformanceObserver`/LoAF, `react-compiler-healthcheck`, CSP/Trusted Types, `48 KiB/socket` & 64k ephemeral port math, `ws.bufferedAmount`, `tus`; minor gaps in Ch 2 (`01`, GPU layer VRAM math/headless CDP tracing), Ch 5 (`03`, SSR event-loop stall & cross-request singleton leak), and named CVEs. |
| **Performance Engineering** (`perf 01..06`) | 6 | **A-** (B+ w/ P0 flags) | Exceptional causal depth (`HdrHistogram`, `wrk2`/`k6`, TMA, `runqlat`/`biolatency -Q`, `iostat`/`blktrace`, `jemalloc`/`GOMEMLIMIT`/ZGC, `O_DIRECT`/`io_uring`, N+2 AZ, Mann–Whitney U/E-Divisive); **2 broken Parca CLI flags in Ch 6 (`06`)** must be fixed immediately. |
| **Software Testing** (`testing 01..06`) | 6 | **A-** (B+ w/ P0 flag) | Strong Staff practice (`SAVEPOINT` vs MVCC `TRUNCATE`, `pact-broker can-i-deploy`, `buf breaking`, `playwright show-trace`/`merge-reports`, `cargo test`/`TSan`/`Loom`/`osv-scanner`); **1 non-existent Bazel flag (`--sandbox_block_network`)** in Ch 6 (`06`) and **1 real WordPress CVE (`CVE-2024-1042`) misused as an invoice IDOR placeholder** must be fixed. |
| **Parallel Computing** (`parallel 01..06`) | 6 | **B+** (B w/ P0 bugs) | Deep hardware-to-cluster realism (`perf c2c`, `numastat -p`, `numactl -H`, CXL Tier-3, `MergePath` CSR floor, `nvidia-smi topo -m`, `ibstat`, `osu_allreduce`, 1,024-GPU math); **1 P0 SVG text overlap** in Ch 6 (`06`) and **1 invalid `perf stat` event (`numa_migrations`)** in Ch 4 (`05`) must be fixed. |

---

### Verified Strengths (By Persona 4 Dimension)

1. **Explicit Theory-to-Practice Causal Bridges:**
   - `compilers/07-semantic-analysis-types-abis/dataLayoutAndCallingConventions.tsx` (`staff-cache-line-packing-and-pahole`, `frame-pointers-fleet-profiling-and-tco`): Explicitly traces how struct padding, System V AMD64 Red Zone (`-mno-red-zone`), and `-fno-omit-frame-pointer` determine cache-line `HITM` stalls, kernel interrupt safety, and in-kernel eBPF `bpf_get_stackid` `< 1 µs` unwinding.
   - `ir/06-query-understanding-ltr-lambdamart/multiStageFunnelAndLambdaMart.tsx` (`trap-position-bias-ips-debiasing`, `trap-feature-skew-and-circuit-breaker`): Bridges Position-Based Model theory to clipped Inverse Propensity Scoring (`1 / max(p_k, 0.15)`), serve-time feature logging (`PSI > 0.1`), and RPC deadline-driven L2 GPU circuit breaking (`80 ms` SLA).
   - `perf/05-allocators-gc-disk-io-profiling/vmFaultsAndDiskIoProfiling.tsx` (`iostat-await-svctm-aqu-sz`, `blktrace-q2d-vs-d2c-ebpf`): Connects Little's Law (`aqu-sz = IOPS * await`) directly to Linux multi-queue NVMe `iostat` lies and separates `Q2D` (`cgroup io.max`, `mq-deadline`) from `D2C` (`block_rq_issue -> complete`).
   - `webdev/07-accessibility-forms-realtime-webrtc/realtimeWebTransportAndWebrtc.tsx` (`sticky-lb-vs-stateless-edge-sizing`, `backpressure-mobile-handoff-thundering-herd`): Links TCP 4-tuple ephemeral port exhaustion (`<= 64,511`), `permessage-deflate` LZ77 memory bloat, `ws.bufferedAmount`, and `1001 Going Away` staggered drains.
2. **Sizing Math & Decision Heuristics:**
   - `compilers/06` (`redos-vs-sota-re2-rust-regex`): `1 KiB/state` Lazy DFA cache sizing (`2 MiB ≈ 2,048` hot states).
   - `ir/05` (`crawl-production-sizing-and-failures`): 10B-page memory/socket sizing (`500 TB` HTML → `80 GB` SimHash → `12.5 GB` Bloom; `3,858 pages/s × 0.30 s RTT ≈ 1,157` concurrent TCP sockets).
   - `perf/06` (`co-formal-worked-example`, `load-shedding-and-n2-az-sizing`, `sampling-detection-probability-math`): Exact `200 ms` GC pause math, N+1 (`85.2% > 70% knee`) vs. N+2 (`56.8%`) AZ failover proof, and `19 Hz × 200 cores × 40 ms = 152` burst sample math.
   - `parallel/05` (`spmv-code-and-staff-sizing`) & `parallel/06` (`halo-surface-to-volume-derivation`, `staff-cluster-diagnostics-sizing`): `12·nnz + 4M` CSR Roofline floor (`31.7 ms` on `380 GB/s`), 3D vs. 1D halo `5.33×` reduction (`N=512, P=64`), and 1,024-GPU AllReduce budget.

---

### Verified Gaps & Bugs (P0 Must-Fix / P1 High-Impact / P2 Polish)

#### P0 Must-Fix (Broken Flags, SVG Overlaps, Factual Errors)

1. **[P0 SVG Text Overlap] `src/content/parallel/06-distributed-mpi-collectives-topology/mpiMessagePassingAndGhostHalos.tsx` (lines 307–309 & 337–339, slide `domain-decomposition-halo-ratio`, `DomainDecompSvg`):**
   - Inside the `{/* 2D Pencil */}` card (`x=284..536`), line 307 places `<text x="680" y="186" ...>3D Fast Fourier Transforms (P ≤ N²)</text>` at `x="680"` instead of `x="410"`. This renders directly on top of line 337's `<text x="680" y="186" ...>Optimal surface-to-volume (5.3× less @ P=64)</text>` inside `{/* 3D Block */}`.
2. **[P0 Broken CLI Event] `src/content/parallel/05-openmp-rayon-stencils-sparse/openmpRayonAndNumaFirstTouch.tsx` (line 905, slide `staff-numa-sota-and-cli`):**
   - Runs `perf stat -e LLC-load-misses,numa_migrations ./solver_bin`. `numa_migrations` is **not** a valid `perf stat -e` event (it is a `/proc/<pid>/sched` / `memory.stat` counter). Replace with valid `perf stat` events (`perf stat -e LLC-load-misses,node-load-misses` or `perf stat -a --per-node`) plus `grep numa_migrations /proc/$(pgrep -n solver_bin)/sched` or `bpftrace -e 'kprobe:migrate_misplaced_page { @[comm] = count(); }'`.
3. **[P0 Non-Existent CLI Command & Broken Flag] `src/content/perf/06-load-testing-capacity-continuous-prof/continuousProfilingAndPerfCi.tsx`:**
   - **Lines 506–507 (slide `differential-flame-graphs`):** `parca-debug export --query='cpu:samples{version="v4.17"}' --format=folded > before.folded` — `parca-debug` is not a valid CLI (`parca-debuginfo` only extracts/uploads debug symbols and has no `export --format=folded` subcommand). Replace with `perf script -i before.perf.data | stackcollapse-perf.pl > before.folded` (or `go tool pprof -raw` + `stackcollapse-go.pl`).
   - **Line 380 (slide `debuginfod-symbolization-jit`):** `parca-agent --sampling-ratio=19 ...` — the actual `parca-agent` flag for Hz CPU sampling frequency is `--profiling-cpu-sampling-frequency=19`.
4. **[P0 Non-Existent Bazel CLI Flag] `src/content/testing/06-concurrency-security-ci-merge-queues/ciMergeQueuesAndProgressiveRollouts.tsx` (lines 160, 181, 446, 719, slides `tia-bazel-hermetic-cache` & `check-final-ci-concurrency-architecture`) AND `src/content/testing/06-concurrency-security-ci-merge-queues/labs/CiMergeQueueAndSanitizerLab.tsx` (lines 294, 1010):**
   - Uses `--sandbox_block_network` as a CLI flag. Bazel's actual global CLI flag is `--nosandbox_default_allow_network` (or `--sandbox_default_allow_network=false`), paired with the `block-network` rule/execution tag (`tags = ["block-network"]`).
5. **[P1/P0 Factual Citation Misuse] `src/content/testing/06-concurrency-security-ci-merge-queues/concurrencySanitizersAndSecurityRegression.tsx` (line 277, slide `security-regression-harnesses`):**
   - Python test snippet tags a synthetic multi-tenant invoice IDOR assertion with `# CVE-2024-1042 IDOR regression`. Verified via NVD/Wordfence: `CVE-2024-1042` is a real WordPress **WP Radio** plugin missing-authorization vulnerability (`wp-radio <= 3.1.9`), not a Python invoice multi-tenant IDOR. Replace with a clearly synthetic incident ID (e.g., `INC-2024-1042` or `SEC-1042`) or an authentic API/SSRF CVE.

---

#### P1 High-Impact (Missing CLI Diagnostics, Tuning Cliffs & Real Incidents/CVEs)

1. **Compilers (`compilers 01..07`):**
   - **Ch 2 (`01-lexing-parsing-ast-lowering`) & Ch 4 (`02-ssa-ir-dataflow-optimizations`) lack live compiler CLI & remark tooling:** Add concrete diagnostic recipes in `02-ssa-ir-dataflow-optimizations/ssaMiddleEndOptimizations.tsx` (`check-ch2-synthesis` / `simd-loop-slp-and-memoryssa`) for inspecting vectorization/LICM/TBAA failures: `clang -O3 -Rpass=loop-vectorize -Rpass-missed=loop-vectorize -Rpass-analysis=loop-vectorize`, `opt -passes='default<O3>' -print-after-all`, `-fno-strict-aliasing`, and `RUSTFLAGS="-C remark=all"`.
   - **Ch 6 (`04-tiered-jits-runtime-gc`):** `concurrentGcAndBarriers.tsx` (`zgc-shenandoah-concurrent-compaction` / `gc-pause-vs-throughput-metrics`) uses `java -XX:+UseZGC -XX:+ZGenerational -Xlog:gc*` without noting JDK 23+ deprecated `-XX:+ZGenerational` (generational ZGC became default in JEP 474 and non-generational ZGC was removed in JDK 24 JEP 490) and lacks `-Xlog:safepoint` TTSP diagnostics plus V8 `--perf-prof` / JVM `-XX:+DumpPerfMapAtExit` JIT symbolization.
   - **Ch 7 (`05-ai-compilers-mlir-triton-xla`):** Add `TRITON_PRINT_AUTOTUNING=1`, `TORCHINDUCTOR_CACHE_DIR` / `TORCH_COMPILE_DEBUG=1`, and Wasmtime Spectre mitigation flags in `tritonWasmAndGuardPages.tsx`.
2. **Information Retrieval (`ir 01..06`):**
   - **Original Ch 2 (`01-text-analysis-inverted-indexes`), Ch 3 (`02-ranking-bm25-wand-pruning`), & Ch 6 (`03-hybrid-vector-retrieval-eval`) lack live CLI/API diagnostics:**
     - Add `_analyze` API token-stream inspection & `vmtouch` / `GET /_cat/segments?v` page-cache residency checks in `ir/01-text-analysis-inverted-indexes/compressionFstAndBitmaps.tsx` (`ir-sota-segments-mmap-bkd`).
     - Add `_search?profile=true` (`Lucene_BlockMaxWAND` / `advance` vs. `nextDoc` timing breakdown) in `ir/02-ranking-bm25-wand-pruning/queryExecutionAndWandPruning.tsx` (`production-pruning-cliffs`).
     - Add **HNSW pre-filtering vs. post-filtering cardinality collapse** and `ef_search` vs. `recall@K` tail-latency cliff in `ir/03-hybrid-vector-retrieval-eval/semanticRetrievalAndHybridFusion.tsx` (`multi-stage-reranking-waterfall`).
   - **Crawler SSRF Security Lens (`ir/05-web-crawling-pagerank-simhash/crawlingFrontierAndSimHash.tsx`, `crawl-production-sizing-and-failures`):** Currently covers Slow-Loris tarpits and CDN `429`s, but omits **crawler SSRF** (302 redirects / DNS rebinding resolving to `169.254.169.254` or RFC 1918 internal subnets—requiring post-DNS-resolution IP validation on the connected socket).
3. **Web Development (`webdev 01..07`):**
   - **Ch 2 (`01-browser-dom-layout-compositor/layoutPaintCompositorAndSota.tsx`):** Add GPU compositor layer VRAM sizing math (`width × height × 4 B × DPR²`, e.g., why promoting 200 mobile cards with `will-change: transform` causes mobile tab OOM crashes) and headless CLI/CDP `Tracing.start` / `Performance.getMetrics` CI checks.
   - **Ch 5 (`03-http-caching-ssr-hydration/ssrStreamingHydrationAndState.tsx`):** Add Node.js SSR production failure modes: synchronous `renderToString` blocking the server event loop (`monitorEventLoopDelay` CLI check) and **cross-request singleton state leakage** in SSR module scopes.
   - **Named CVEs / Postmortems:** Add concrete real-world dissections—e.g., Prototype Pollution gadgets in Ch 3 (`06-js-execution-closures-signals/jsExecutionClosuresAsync.tsx`) and SSR/CDN header/cache-poisoning incidents (e.g., `Vary` / `x-middleware-subrequest` `CVE-2025-29927`) in Ch 5 (`03-http-caching-ssr-hydration/`).
4. **Performance Engineering (`perf 01..06`):**
   - **Ch 3 (`02-flame-graphs-tma-ebpf/tmaAndEbpfProbes.tsx`):** Add concrete `perf stat --topdown` / `perf stat -M TopdownL1` CLI invocation on slide `tma-pmu-slot-derivation` or `tma-level2-drilldown-and-traps` so practitioners can run TMA directly.
   - **Ch 5 (`03-microbenchmarks-backpressure/microbenchmarksAndSympathy.tsx`):** Add HFT / ultra-low-latency Linux kernel tuning bridge (`isolcpus`, `nohz_full`, `/dev/cpu_dma_latency`, `mlockall(MCL_CURRENT | MCL_FUTURE)`) alongside `64 B` cache alignment and THP.
5. **Software Testing (`testing 01..06`):**
   - **Ch 2 (`01-test-pyramids-mutation-testing/coverageAndMutationTesting.tsx`):** Add concrete mutation CLI commands (`cargo mutants --in-diff`, `npx stryker run`, `mvn org.pitest:pitest-maven:mutationCoverage`) and CI mutant-budget sizing math (`N_mutants × T_test`).
   - **Ch 5 (`03-deterministic-simulation-chaos/snapshotsChaosAndGameDays.tsx`):** Add live fault-injection CLI commands (`tc qdisc add dev eth0 root netem delay 120ms 30ms loss 2%`, Toxiproxy CLI) and DST deterministic `--seed=<u64>` CI replay workflow.
6. **Parallel Computing (`parallel 01..06`):**
   - **Ch 5 (`03-gpu-simt-roofline-collectives/rooflineAndMultiGpuCollectives.tsx` & `gpuSimtAndMemoryHierarchy.tsx`):** Add concrete GPU/NCCL observability CLI flags (`ncu --metrics l1tex__data_bank_conflicts_pipe_lsu_mem_shared_op_ld.sum`, `nsys profile`, `NCCL_DEBUG=INFO NCCL_ALGO=Ring,Tree`) and **RoCEv2 PFC deadlock / AllToAll incast collapse** operational trap.
   - **Ch 3 (`02-parallel-primitives-work-stealing/parallelSortingAndWorkStealing.tsx`, `production-work-stealing-sota`):** Add concrete observability for work-stealing spin/imbalance (`tokio-console`, `perf record` detecting `steal` spin-loops).

---

#### P2 Polish (Cross-Chapter Consistency & De-Duplication)

1. **`compilers/01-lexing-parsing-ast-lowering/cstRecoveryTypesAndLowering.tsx`:** Callout `[invariant] Bridge to Chapter 2 (SSA & Dominance)` still refers to SSA as "Chapter 2", whereas in `src/content/compilers/index.ts` and `curriculum/compilers.md` SSA is now **Chapter 4** (`02-ssa-ir-dataflow-optimizations`), and `cstRecoveryTypesAndLowering.tsx` partially overlaps Ch 3 (`07-semantic-analysis-types-abis/nameResolutionAndTypeSystems.tsx`) on symbol resolution and bidirectional typing. Update the chapter cross-reference to Chapter 4.
2. **`ir/04-boolean-ir-tfidf-eval-basics/cranfieldEvalAndStaffOps.tsx` vs. `ir/03-hybrid-vector-retrieval-eval/lateInteractionAndRankingEval.tsx`:** Both Ch 1 (`04`) and Ch 6 (`03`) teach NDCG@K and Team-Draft Interleaving basics; trim the duplicate derivation in Ch 6 (`03`) in favor of RAG faithfulness / HNSW filtered-recall evaluation.

---

### Exact Remediation Locations Checklist

| Priority | File Path | Slide / Component | Exact Fix |
|---|---|---|---|
| **P0** | `src/content/parallel/06-distributed-mpi-collectives-topology/mpiMessagePassingAndGhostHalos.tsx` | `DomainDecompSvg` (L307, `domain-decomposition-halo-ratio`) | Change `x="680"` to `x="410"` on `<text x="680" y="186">3D Fast Fourier Transforms (P ≤ N²)</text>` so it stays inside the 2D Pencil card (`x=284..536`) and stops overlapping 3D Block text. |
| **P0** | `src/content/parallel/05-openmp-rayon-stencils-sparse/openmpRayonAndNumaFirstTouch.tsx` | `staff-numa-sota-and-cli` (L905) | Replace invalid `perf stat -e LLC-load-misses,numa_migrations` with `perf stat -e LLC-load-misses,node-load-misses` (or `bpftrace -e 'kprobe:migrate_misplaced_page ...'` / `/proc/<pid>/sched`). |
| **P0** | `src/content/perf/06-load-testing-capacity-continuous-prof/continuousProfilingAndPerfCi.tsx` | `debuginfod-symbolization-jit` (L380) & `differential-flame-graphs` (L506–507) | Replace `--sampling-ratio=19` with `--profiling-cpu-sampling-frequency=19`; replace non-existent `parca-debug export ... --format=folded` with `perf script` + `stackcollapse-perf.pl` (or `go tool pprof -raw` + `stackcollapse-go.pl`). |
| **P0** | `src/content/testing/06-concurrency-security-ci-merge-queues/ciMergeQueuesAndProgressiveRollouts.tsx` & `labs/CiMergeQueueAndSanitizerLab.tsx` | L160, 181, 446, 719; Lab L294, 1010 | Replace `--sandbox_block_network` with `--nosandbox_default_allow_network` (and note `tags = ["block-network"]`). |
| **P1** | `src/content/testing/06-concurrency-security-ci-merge-queues/concurrencySanitizersAndSecurityRegression.tsx` | `security-regression-harnesses` (L277) | Replace `# CVE-2024-1042 IDOR regression` (real WP Radio plugin CVE) with a synthetic incident ID (`INC-2024-1042`) or an authentic API IDOR CVE. |
| **P1** | `src/content/compilers/02-ssa-ir-dataflow-optimizations/ssaMiddleEndOptimizations.tsx` | `simd-loop-slp-and-memoryssa` / `check-ch2-synthesis` | Add `-Rpass=loop-vectorize`, `-Rpass-missed=loop-vectorize`, `opt -print-after-all`, `-fno-strict-aliasing`, `RUSTFLAGS="-C remark=all"`. |
| **P1** | `src/content/compilers/04-tiered-jits-runtime-gc/concurrentGcAndBarriers.tsx` | `zgc-shenandoah-concurrent-compaction` | Note JDK 23+ default GenZGC (JEP 474/490 deprecation of `-XX:+ZGenerational`), add `-Xlog:safepoint` and `-XX:+DumpPerfMapAtExit` / `--perf-prof`. |
| **P1** | `src/content/ir/01..03` & `ir/05` | `compressionFstAndBitmaps.tsx`, `queryExecutionAndWandPruning.tsx`, `semanticRetrievalAndHybridFusion.tsx`, `crawlingFrontierAndSimHash.tsx` | Add `_analyze`, `vmtouch`, `_search?profile=true`, HNSW pre/post-filter cardinality collapse + `ef_search` cliff, and crawler SSRF socket-IP validation. |
| **P1** | `src/content/webdev/01..03` & `06` | `layoutPaintCompositorAndSota.tsx`, `ssrStreamingHydrationAndState.tsx`, `jsExecutionClosuresAsync.tsx` | Add GPU layer VRAM math (`w*h*4*DPR^2`), SSR `monitorEventLoopDelay` & singleton leak, and named Prototype Pollution / SSR-CDN cache-poisoning CVEs (`CVE-2025-29927`). |
| **P1** | `src/content/perf/02..03`, `testing/01,03`, `parallel/02..03` | `tmaAndEbpfProbes.tsx`, `microbenchmarksAndSympathy.tsx`, `coverageAndMutationTesting.tsx`, `snapshotsChaosAndGameDays.tsx`, `rooflineAndMultiGpuCollectives.tsx` | Add `perf stat --topdown`, HFT `isolcpus`/`nohz_full`/`/dev/cpu_dma_latency`, `cargo mutants --in-diff`, `tc netem`, `ncu`/`nsys`/`NCCL_DEBUG=INFO` & RoCEv2 PFC deadlock cliffs. |
| **P2** | `src/content/compilers/01-lexing-parsing-ast-lowering/cstRecoveryTypesAndLowering.tsx` | `ast-to-typed-ir-cfg-lowering` notes | Update `"Bridge to Chapter 2 (SSA & Dominance)"` → `"Bridge to Chapter 4 (SSA & Dominance)"`. |

---
