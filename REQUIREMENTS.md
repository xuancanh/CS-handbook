# CS Handbook — Product, Pedagogical & Technical Requirements

This document captures the canonical requirements established during the design and build of `cs-handbook/`. Every new chapter, interactive lab, and Phase 3 subject **must** satisfy all rules below, and every review or curriculum audit **must** follow [REVIEW_GUIDANCE.md](REVIEW_GUIDANCE.md).

---

## 1. Audience & Technical Bar

- **Target Readers & 6-Stage Full-Spectrum Mandate:** Graduate CS students and Staff / Principal engineers who want both a rapid production lookup reference and deep first-principles mastery. Every subject (existing and future) MUST provide unbroken **6-Stage Full-Spectrum Coverage**: **(1) Basics & First-Principles Intuition → (2) Foundations & Formal Theory → (3) Core Mechanisms & Internals → (4) Advanced Concepts & Deep Trade-Offs → (5) Latest Developments & 2024–2026 SOTA → (6) Real-Life Production Applications for Staff/Principal Engineers**. Graduate/Staff depth never justifies skipping Basics/Formal Theory or compressing major subfields into 2 slides.
- **No Fluff, No Artificial Chapter or Size Caps:** Plain, direct engineering prose. Zero chapter-count floors or ceilings, zero word-count limits, zero reading-time limits, and zero arbitrary slide-count caps — chapter count follows only what complete canonical coverage requires.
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

### Strict Prerequisite Closure, Self-Contained Standard & Zero Jargon Leaks
- **Golden Rule:** *No slide may use a technical term, acronym, symbol, or mechanism that has not been introduced earlier in that same handbook — readers must be able to read any handbook end-to-end with zero external lookups or cross-book tab switching.*
- **Self-Contained On-Canvas Mandate:**
  - **Define-Before-Use On-Canvas:** First-use definitions of acronyms, hardware/OS primitives, protocols, and cross-subject foundations (`WAL`, `RPO`, `ASLR`, `B+Tree`, `IOPS`, `CDC`, `MPP`, etc.) MUST appear in plain English **directly on the slide canvas (`visual`)** — never buried only in Study Notes (`notes`).
  - **Mandatory Opening On-Ramp:** Every Chapter 1 (and every chapter introducing a new major topic) opens with a zero-jargon intuition & tiny concrete worked example BEFORE architectural comparisons, dense SVGs, or failure cliffs.
  - **Self-Contained Math & Diagrams:** Define every mathematical variable inline beside the formula with small plugged-in numbers, and keep SVG labels strictly within terms already introduced on-canvas.
  - **Narrative Textbook & Context-First Standard:** Every chapter and section opens with an explicit **Introduction & Motivating Problem Statement** establishing real-world context, why naive solutions fail, and how it builds on earlier sections. Slide `notes` read as cohesive narrative textbook prose (**2–4 connected paragraphs**, walking through the diagram/code/example and bridging slide-to-slide — never bare bullet lists or 1-sentence stubs).
- **Clean Chapter 1 Ramp & Zero Chapter-Count Restrictions:** Every subject’s Chapter 1 starts strictly from Basics & First Principles (zero premature kernel/hardware internals or undefined acronyms). There are **no chapter-count floors or ceilings**: every handbook takes as many chapters as needed to teach its full canonical syllabus cleanly without compressing major subfields (e.g., SDN, Virtualization, Complexity Theory, Classical ML) into 2 slides inside a catch-all chapter. See [CURRICULUM_DEPTH_AND_BASICS_AUDIT.md](CURRICULUM_DEPTH_AND_BASICS_AUDIT.md) and [CURRICULUM_MISSING_CHAPTERS_AUDIT.md](CURRICULUM_MISSING_CHAPTERS_AUDIT.md).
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
1. **Guided Study View First (Visual + Inline Teaching Narrative Together):** Default solo reading shows the complete visual stage (zero blurred/dimmed fragments) paired immediately with its inline **Guided Explanation & Self-Study Walkthrough** (`notes`) so learners never hunt in hidden drawers or need a lecturer to explain diagrams. Beat-by-beat `<Fragment>` stepping remains cleanly available inside **Present Mode (`F`)**.
2. **Teachable Multi-Slide Arc (3–5 Slides per Foundational Section):** Never compress a foundational concept into a 1-slide cheat sheet. Every section teaches: *(1) Everyday problem & on-canvas vocabulary primer → (2) Mental model & guided diagram walkthrough → (3) Small-number worked trace → (4) Formal invariant, deep trade-offs, SOTA & Staff triage → (5) Lab & POE check*.
3. **Signaling & Spatial Contiguity:** Highlight the exact changing register, bit, code line, or state transition, placing crisp 1-line definitions adjacent to the visual (`visual` + SVG labels) and defining every mathematical variable inline beside equations.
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

The live registry organizes **54 handbooks (526 chapters · All 10 Subject Areas 100% Active · 0 planned)** (`01 Mathematics` → `10 Specialized Computing` — see [SUBJECT_ROADMAP.md](SUBJECT_ROADMAP.md) for the full breakdown). All **54 handbooks** (`29/29 P0` + `37/37 P1` gaps + `content/sheets` Staff gaps + Tier-2 Waves 1–9 closed) are live active today with **zero artificial chapter-count limits** tracked in [CURRICULUM_MISSING_CHAPTERS_AUDIT.md](CURRICULUM_MISSING_CHAPTERS_AUDIT.md):

| Area | Active Subjects | Blueprint | Status |
|---|---|---|---|
| `01 · Mathematics` | Discrete Math (9 ch), Linear Algebra (8 ch), Calculus (8 ch), Probability & Statistics (9 ch), Numerical Computing (8 ch), Optimization (9 ch), Information Theory (8 ch) | `curriculum/discrete-mathematics.md` etc. | Live · 7/7 Active |
| `02 · Algorithms & Theory` | Data Structures (12 ch), Algorithms (15 ch), Theory of Computation (8 ch), Computational Geometry (8 ch), Formal Methods (8 ch) | `curriculum/data-structures.md`, `algorithms.md`, `theory-of-computation.md` etc. | Live · 5/5 Active |
| `03 · Programming Languages` | Programming Fundamentals (8 ch), PL Semantics (8 ch), Functional Programming (9 ch), Object-Oriented Design (8 ch), Compilers (11 ch) | `curriculum/programming-fundamentals.md`, `compilers.md` etc. | Live · 5/5 Active |
| `04 · Systems` | Digital Logic (9 ch), Computer Architecture (13 ch), Systems Programming (9 ch), Operating Systems (12 ch), Concurrency (10 ch), Parallel Computing (10 ch), Storage Systems (10 ch) | `curriculum/digital-logic.md`, `operating-systems.md`, `storage-systems.md` etc. | Live · 7/7 Active |
| `05 · Networks & Dist` | Computer Networks (10 ch), Distributed Systems (10 ch), System Design (10 ch), Cloud Computing (10 ch), Blockchain Systems (10 ch) | `curriculum/computer-networks.md`, `blockchain-systems.md` etc. | Live · 5/5 Active |
| `06 · Data Management` | Databases & Storage Engines (12 ch), Data Engineering (9 ch), Information Retrieval (9 ch), Data Science (8 ch), Data Visualization (7 ch) | `curriculum/databases.md`, `data-science.md`, `data-visualization.md` etc. | Live · 5/5 Active |
| `07 · Software Engineering` | Developer Tools (9 ch), Software Engineering (9 ch), Software Testing (7 ch), Performance Engineering (7 ch), Human–Computer Interaction (8 ch), Web Development (8 ch), Mobile Development (8 ch) | `curriculum/developer-tools.md`, `human-computer-interaction.md`, `mobile-development.md` etc. | Live · 7/7 Active |
| `08 · Security & Privacy` | Cryptography (12 ch), Computer Security (12 ch), Ethics and Privacy (10 ch) | `curriculum/cryptography.md`, `computer-security.md`, `ethics-and-privacy.md` | Live · 3/3 Active |
| `09 · Artificial Intelligence` | Artificial Intelligence (11 ch), ML & Systems for AI (14 ch), Deep Learning & LLMs (16 ch), Natural Language Processing (10 ch), Computer Vision (11 ch) | `curriculum/artificial-intelligence.md`, `ml-systems.md`, `deep-learning-and-llms.md` etc. | Live · 5/5 Active |
| `10 · Specialized Computing` | Signal Processing (10 ch), Computer Graphics (11 ch), Embedded Systems (10 ch), Robotics (11 ch), Quantum Computing (10 ch) | `curriculum/signal-processing.md`, `computer-graphics.md`, `embedded-systems.md`, `robotics.md`, `quantum-computing.md` | Live · 5/5 Active |

All **54 handbooks** carry **unconstrained, syllabus-driven scopes** (with zero chapter-count caps or fixed chapter quotas) and undergo ongoing cover-to-cover narrative polish ([SELF_CONTAINED_REMEDIATION_TRACKER.md](SELF_CONTAINED_REMEDIATION_TRACKER.md)) and independent 4-persona audits.
