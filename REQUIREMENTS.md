# CS Handbook — Product, Pedagogical & Technical Requirements

This document captures the canonical requirements established during the design and build of `cs-handbook/`. Every new chapter, interactive lab, and Phase 3 subject **must** satisfy all rules below, and every review or curriculum audit **must** follow [REVIEW_GUIDANCE.md](REVIEW_GUIDANCE.md).

---

## 1. Audience & Technical Bar

- **Target Readers:** Graduate CS students and Staff / Principal engineers who want both a rapid production lookup reference and deep first-principles systems mastery.
- **No Fluff, No Artificial Caps:** Plain, direct engineering prose. No word-count limits, no reading-time limits, and no arbitrary slide-count caps.
- **Three Distinct Layers of Truth:**
  1. **Established principles** (hardware/theoretical invariants that endure across decades).
  2. **Current production implementations** (Linux 6.x, modern x86-64/ARM64/GPU silicon, Kubernetes, PostgreSQL, Kafka, Spanner, CockroachDB, Snowflake, Iceberg, Flink, etc.).
  3. **Landmark & modern research / latest industry frontier** (real papers with verified authors, venues, and years; every subject must include dedicated SOTA/frontier depth covering modern cloud-native, distributed, and AI-era systems—e.g., NewSQL, Lakehouses/Iceberg/Flink/Vector Indexes in Databases; UEC/AI GPU fabrics/QUIC/Post-Quantum TLS/eBPF in Networks).
- **Strict Factual Integrity:** Never fabricate kernel versions, paper titles, authors, venues, benchmarks, or hardware bit layouts.
- **Real-World Production Lenses & Operational Practice:** Explicitly trace causal links between theory and live production tooling (`perf`, `bpftrace`, `ss`, `EXPLAIN (ANALYZE, BUFFERS)`, `nsys`/`ncu`), tuning cliffs, operational traps, and engineering domains wherever relevant:
  - **Performance Optimization:** Cache/TLB/NUMA locality, Roofline bottlenecks, lock-free queues, tail latency.
  - **Security & Isolation:** Trust boundaries, TOCTOU, Spectre/Meltdown/Rowhammer, capabilities, LSMs/seccomp, confidential compute, constant-time crypto, LLM prompt/sandbox isolation.
  - **Containers & Cloud Fleets:** Kubernetes `cpu.max`/`GOMAXPROCS`, PID 1 reaping, OverlayFS copy-up, Cilium eBPF networking, cell-based resilience.
  - **HFT & Ultra-Low-Latency:** `isolcpus`, `nohz_full`, `/dev/cpu_dma_latency`, `mlockall`, static huge pages, `CMOV` branchless hot paths, SPSC rings, kernel bypass (`AF_XDP`/`DPDK`), wire codecs (SBE), microwave vs. fiber physics.
  - **Databases, Storage & AI/GPU Infrastructure:** `fsync`/NVMe `FLUSH`, COW/THP trade-offs, 2PC/Spanner/Raft, Iceberg/Flink, GPU SIMT coalescing, Tensor Cores, FlashAttention-3 SRAM tiling, DeepSeek MLA/FP8, vLLM PagedAttention, GRPO & MCP tool sandboxes.

---

## 2. Curriculum & Pedagogical Design (Learning Science)

### Strict Prerequisite Closure & Foundation-First Depth (Zero Jargon Leaks)
- **Golden Rule:** *No slide may use a technical term, acronym, or mechanism that has not been introduced earlier in the curriculum.*
- **Clean Chapter 1 Ramp:** Every subject’s Chapter 1 starts strictly from basic programming/intuition (zero premature kernel/hardware internals or acronyms).
- **Strong Theoretical Foundation Before Internals:** Never rush foundational `Concept` / opening `Mechanism` sections into 1–2 slides or jump straight into interactive calculators/kernel structs before defining the core objects. Every foundational section must build intuition step-by-step (typically **4–6 focused slides**):
  1. Concrete motivating problem / worked example showing why simpler approaches break.
  2. Explicit definition of every fundamental concept/object (e.g., Segment, Page, Frame, Page Table, TLB; Critical Section, Deadlock 4 Conditions, Condition Variable; Inode, Flash Erase Block; Direct-Mapped vs. Set-Associative Cache; Consensus Agreement/Validity/Termination).
  3. Step-by-step visual walkthrough of a concrete small example BEFORE escalating to `Internals` or `State of the Art`.
- **Causal Dependency Order:** Every chapter solves the exact problem left open by the previous chapter. System-wide synthesis, security deep dives, and observability/resilience capstones sit **at the end** once all underlying subsystems are mastered.
- **Four Explicit Depth Altitudes** (tagged on every section and filterable on every subject page):
  - `Concept` — Mental model, core abstraction, and system invariants.
  - `Mechanism` — Algorithms, data structures, state machines, and cost models.
  - `Internals` — Hardware registers, bitfields, kernel structs, assembly/C, and production edge cases.
  - `State of the Art` — Modern production implementations, fleet tuning, and recent research.

### Cognitive Load & Active Learning Principles
Grounded in **Sweller’s Cognitive Load Theory**, **Mayer’s Multimedia Learning Principles**, **Eric Mazur’s Predict–Observe–Explain (POE)**, and **Bjork’s Retrieval Practice**:
1. **Segmenting & Coherence (Progressive Fragments):** Never dump 4 dense cards or 200 words onto a slide at once. Reveal multi-part concepts beat-by-beat with `<Fragment>` (ghosted in place so layout never jumps; active beat highlighted; earlier beats subtly dimmed).
2. **Signaling & Spatial Contiguity:** Highlight the exact changing register, bit, code line, or state transition at the moment its explanation appears, placing annotations adjacent to the visual.
3. **Ruthless On-Slide Clarity + Unrestricted Study Notes:** Keep the slide canvas focused on diagrams, interactive labs, code walkthroughs, and a 1-line synthesis `takeaway` bar. Place multi-paragraph explanations, proofs, edge cases, callouts, and primary citations in the **Study Notes (`N`)** drawer and **Reference Mode**.
4. **Retrieval Checks (`<CheckQuestion>`):** End key sections with a realistic Staff-level diagnostic scenario (Predict → Observe → Explain) with instant feedback.

---

## 3. Dual-Mode Slide Engine & Motion UX

### Two First-Class Reading Modes (Seamless URL-Synced Toggle)
1. **Slide Mode (Default, `?slide=N`):**
   - **Viewport-Fitted Slide Canvas:** Fits cleanly on one `1440×900` screen without article-style scrolling (`margin: auto 0` safe vertical centering so tall labs never clip at the top).
   - **Unified Keyboard Navigation:** `Space` / `→` steps through `<Fragment>` beats first, then advances slides; `←` steps back; `Reveal All` lets experienced readers skim immediately.
   - **Study Notes Drawer (`N`):** Slide-over drawer showing unrestricted engineering notes, callouts, and references for the active slide.
   - **Visual Overview Grid (`O`):** `reveal.js`-style staggered GSAP thumbnail grid for jumping to any slide in the section.
   - **Full-Viewport Present Mode (`F` / `Esc`):** Hides top header and outline rail for distraction-free focus.
   - **GSAP Motion (`gsap` + `@gsap/react` + `Flip`):** Purposeful, fast (~220–420 ms) animations that clarify state changes (directional transitions, `Flip` layout morphs like `4 KiB ↔ 2 MiB` paging, animated CPU/packet tokens, elastic fault shakes). Strictly honors `prefers-reduced-motion`.
2. **Reference Mode (`?mode=reference`):**
   - Continuous, zero-animation, all-fragments-expanded vertical document showing every visual, lab, full study notes, and citations together for rapid `Ctrl+F` lookup and clean `@media print` output.

### Composable Visual Primitives (`src/primitives/`)
Never force every slide into one static template. Compose the right primitive for the concept:
- `CustomLab` — Bespoke interactive hardware/protocol simulators with live controls & fault injection.
- `CodeWalkthrough` — Prism syntax-highlighted C / Assembly / Rust / Bash with clickable line-stepped explanations.
- `StateTrace` — Register/struct/memory state table with automatic diff highlighting across steps.
- `BitField` — Hardware bit-range diagram with bit indices and interactive field inspector.
- `SequenceDiagram` — Actor timeline with step progression and cost badges.
- `Derivation` & `MathFormula` — Step-by-step KaTeX mathematical derivations.
- `MetricChart` — Toggleable `Log₁₀` / `Linear` quantitative comparison bars.
- `Fragment` & `CheckQuestion` — Progressive reveal beats and POE retrieval checks.

### Three-Column Deck Layout & Persistent Reading UX
- **3-Column Navigation & TOC:** Collapsible Left Course Navigation Rail (`Subject → Chapters → Topics → Sections` with active chapter auto-expanded), Center Stage (Slide / Reference Mode), and collapsible Right "On This Page" TOC Rail (depth badge, prerequisites, section slides).
- **Persistent Reading State (`localStorage`):** Remembers user's preferred reading mode (`slide` vs. `reference`), `lastVisited` section, and saved `bookmarks`.
- **Intentional Scroll Behavior:** Switching articles resets window, slide-body, and TOC scroll; switching `Reference → Slide` resets to top; switching `Slide → Reference` jumps smoothly to `#slide-<id>`.

### Discovery & Accessibility
- Instant **`Cmd+K` / `/`** command-palette search indexing every active subject, topic, section, slide, and technical term.
- Light and dark themes with strict **WCAG AA+** contrast tokens (`src/styles/tokens.css`), `JetBrains Mono` (`tabular-nums`) for addresses/registers/numbers, and responsive desktop/mobile layouts.

---

## 4. Architecture & Verification Requirements

- **Stack:** Vite + React 19 + TypeScript (`strict: true`, `noUnusedLocals`, `noUnusedParameters`), React Router, GSAP + `@gsap/react`, KaTeX, PrismJS (`prism-clike` imported before `prism-c`), Lucide icons.
- **Clean-Slate Isolation:** Fully self-contained inside `cs-handbook/` (`"browserslist": ["defaults"]` pinned in `package.json` so build tooling never walks into parent directories).
- **Modular Content & Code Splitting:**
  - Blueprints live in `curriculum/<subject>.md`.
  - Typed TSX decks live in `src/content/<subject>/<NN-chapter>/` with bespoke labs in `labs/`.
  - `vite.config.ts` splits vendors (`vendor-react`, `vendor-katex`, `vendor-prism`, `vendor-gsap`) and every chapter into its own Rollup chunk (zero >500 kB chunk warnings).
- **Mandatory Done Gate (Every Milestone):**
  1. `npm run build` (`tsc -b && vite build`) exits `0` with **0 TypeScript errors and 0 bundler warnings**.
  2. Live Vite dev server check + **1440×900 headless Chrome screenshots** visually inspected to verify single-screen slide fit, dark/light contrast, KaTeX/Prism rendering, and zero console/runtime errors.
  3. **Independent 4-Persona Review Sign-off** per [REVIEW_GUIDANCE.md](REVIEW_GUIDANCE.md): Persona 1 (Tenured CS Professor / PhD PC Chair), Persona 2 (Principal Engineer Consumer), Persona 3 (University Professor & Instructional / Course Designer), and Persona 4 (Production Systems Practitioner).

---

## 5. Subject Roadmap (10 Subject Areas · 54 Handbooks)

The live registry organizes **54 handbooks across 10 Subject Areas** (`01 Mathematics` → `10 Specialized Computing` — see [SUBJECT_ROADMAP.md](SUBJECT_ROADMAP.md) for the full breakdown). **12 flagship subjects (98 chapters)** are complete today:

| Area | Active Subject | Blueprint | Status |
|---|---|---|---|
| `02 · Algorithms & Theory` | Data Structures (6 Chapters) | `curriculum/data-structures.md` | Complete |
| `03 · Programming Languages` | Compilers (5 Chapters) | `curriculum/compilers.md` | Complete |
| `04 · Systems` | Operating Systems (10 Chapters) | `curriculum/operating-systems.md` | Complete |
| `04 · Systems` | Computer Architecture (10 Chapters) | `curriculum/computer-architecture.md` | Complete |
| `04 · Systems` | Concurrency & Parallel Computing (8 Chapters) | `curriculum/concurrency.md` | Complete |
| `05 · Networks & Dist` | Distributed Systems (10 Chapters) | `curriculum/distributed-systems.md` | Complete |
| `05 · Networks & Dist` | Computer Networks (9 Chapters) | `curriculum/computer-networks.md` | Complete |
| `05 · Networks & Dist` | System Design (4 Chapters) | `curriculum/system-design.md` | Complete |
| `06 · Data Management` | Databases & Storage Engines (10 Chapters) | `curriculum/databases.md` | Complete |
| `08 · Security & Privacy` | Cryptography (8 Chapters) | `curriculum/cryptography.md` | Complete |
| `08 · Security & Privacy` | Computer Security (8 Chapters) | `curriculum/computer-security.md` | Complete |
| `09 · Artificial Intelligence` | ML & Systems for AI (10 Chapters) | `curriculum/ml-systems.md` | Complete |

Next Phase 3 Priority Blueprints: **Algorithms** (`02 · Algorithms & Theory`), **Cloud Computing** (`05 · Networks & Dist`), **Information Retrieval** (`06 · Data Management`), and **Performance Engineering** / **Software Testing** (`07 · Software Engineering`).
