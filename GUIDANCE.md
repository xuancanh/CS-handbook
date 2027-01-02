# CS Handbook — Authoring & Architecture Guidance

Build a clean, from-scratch web application where **graduate CS students and Staff / Principal engineers** can both look up a topic quickly and study it to genuine systems-level mastery.

> **Fresh Start Rule:** This folder (`cs-handbook/`) is a clean-slate project. Do not copy legacy files, rigid Markdown DSLs, brittle tests, or article templates from the parent repository. Design every architectural and pedagogical decision from first principles.

---

## 1. Audience & Technical Bar

Write for experienced engineers who already know how to program and want to understand **how computer systems and CS theory actually work underneath**.

- **6-Stage Full-Spectrum Coverage (Mandatory Across Every Subject):** Even though the target audience is graduate CS students and Staff / Principal engineers, **every handbook (existing and future)** MUST deliver an unbroken chain across all six stages:
  1. **Basics & First-Principles Intuition:** Conceptual building blocks, concrete small worked examples, zero skipped undergraduate fundamentals.
  2. **Foundations & Formal Theory:** Formal definitions, mathematical models, invariants, proofs, impossibility results, lower bounds, and canonical taxonomies.
  3. **Core Mechanisms & Internals:** Algorithms, data structures, wire/on-disk/hardware layouts, state machines, and kernel/engine code paths.
  4. **Advanced Concepts & Deep Trade-Offs:** Concurrency, scaling walls, cross-layer interactions, subtle edge cases, and failure/security modes.
  5. **Latest Developments & State of the Art (2024–2026):** Landmark-to-frontier papers, modern open-source engines, protocols, and emerging silicon/standards.
  6. **Real-Life Production Applications for Staff / Principal Engineers:** End-to-end worked architectures/case studies, sizing & capacity math, live CLI/observability diagnostics, tuning cliffs, operational traps, CVEs/postmortems, and performance/security/cloud/HFT/AI lenses.
- **Anti-Skip & Anti-Compression Mandate:** Writing for graduate/Staff readers **never** justifies skipping Basics or Formal Theory, compressing a major subfield into 2 slides inside a catch-all chapter (e.g., SDN inside Cloud Overlays, Virtualization inside Containers, Complexity Theory inside Vector ANN, or Classical ML inside AI Systems), or omitting Staff-level real-world applications. Every major subfield gets dedicated room and explicit prerequisite closure.
- **Self-Contained / Zero-External-Lookup Standard (BINDING):** Every single handbook MUST be readable from Chapter 1 cleanly from start to finish **without opening Google, Wikipedia, or another handbook in the series**:
  1. **Define-Before-Use On-Canvas:** Every technical term, acronym, symbol, hardware/OS concept, or cross-subject term (`WAL`, `RPO`, `ASLR`, `PROT_NONE`, `B+Tree`, `ECDLP`, `IOPS`, `NCQ`, `MPP`, `CDC`, `p99`, etc.) MUST be defined in plain English **directly on the slide canvas** (`visual`) on first appearance in that book — NEVER hidden only in `notes` and NEVER assumed from another book.
  2. **Mandatory Zero-Jargon Opening On-Ramp:** Chapter 1 (Slide 1 of Section 1.1.1) and every chapter opening a major new subfield MUST open with a true first-principles intuition on-ramp (everyday problem motivation, concrete tiny hand-traceable worked example, and clean on-canvas vocabulary primer) BEFORE showing dense taxonomies, architectures, SVGs, or failure modes.
  3. **Zero Ungrounded Forward References:** Never drop Chapter 4–10 mechanisms cold into Chapter 1; either use an elementary self-contained example or define the exact intuition inline in 1–2 plain-English sentences.
  4. **Self-Contained Math & Diagrams:** Every equation defines all variables inline immediately beside the formula and plugs in small concrete numbers; every SVG diagram uses only terms already introduced or explained inside the diagram/slide.
  5. **Narrative Textbook & Context-First Standard (BINDING):** Write every handbook so it reads smoothly like a great textbook (*OSTEP* / *DDIA* / *Crafting Interpreters*) rather than a pile of slides or bullet cards:
     - **Explicit Introduction & Problem Statement:** Every chapter and every section opens by establishing the concrete real-world scenario, the exact problem being solved, why simpler approaches fail, and how this topic connects to what came before (with all context stated inline).
     - **Cohesive Flowing Narrative (`notes`):** Every teaching slide's `notes` must consist of **2–4 flowing paragraphs** (typically 70–180+ words of clear teaching prose — NEVER a 1-sentence stub plus terse bullet points!), bridging from the previous slide, walking step-by-step through the visual/worked example above, explaining *why* before *what*, and transitioning naturally into the next slide.
- **Explain the mechanism at the right level of depth:** Show the data structures, the state transitions that mutate them, and the invariants required for correctness.
- **Canonical academic rigor & formal precision:** Teach complete foundational layers (e.g., L1 Physical Layer, Digital Logic / IEEE 754, Broadcast Hierarchy, Relational Algebra) with formal definitions, explicit model hypotheses, key impossibility bounds/theorems, and clear separation between universal principles and vendor implementation details.
- **Explicit theory-to-practice causal bridges:** Never merely name-drop `Linux`, `PostgreSQL`, `Kubernetes`, or `vLLM`. Trace how theoretical invariants manifest in real production paths, pair mechanisms with live diagnostic CLI/observability counters (`perf`, `bpftrace`, `ss`, `EXPLAIN (ANALYZE, BUFFERS)`, `nsys`), and quantify latency, memory, cache-line, or tail-latency cliffs (races, livelock, thrashing, priority inversion, torn writes, TOCTOU, memory-ordering bugs, COW/XID/PFC traps).
- **Distinguish three layers of truth:**
  1. **Established principles** (hardware/theoretical fundamentals that remain true across decades).
  2. **Current production implementations** (what real systems—e.g., Linux 6.x, FreeBSD, PostgreSQL, modern x86-64/ARM64 CPUs—actually do today).
  3. **Recent research** (what landmark and modern papers propose, citing real authors, venues, and years).
  - **Strict factual integrity:** Never fabricate kernel versions, paper titles, venues, or benchmarks. Only cite real, verified systems and papers.
- **Plain, direct language:** Keep precise technical terms and define them crisply when first introduced. Avoid filler, metaphors, textbook fluff, and hype.

---

## 2. Progressive-Depth Organization (High Level → Deep Internals)

Do **not** cram an entire subject into one flat file, and do **not** dump low-level assembly or memory-ordering barriers into Chapter 1 before their prerequisites exist.

Organize every subject as a multi-level hierarchy:

```text
Subject (e.g., Operating Systems)
 └── Module / Part (ordered by conceptual dependencies)
      └── Topic (a cohesive concept, e.g., System Calls, Virtual Memory, CPU Scheduling)
           ├── Section 1 — Mental Model & Architecture  (High-level: why it exists, core abstraction, invariants)
           ├── Section 2 — Mechanisms & Data Structures (Core design: algorithms, tables, state machines, costs)
           ├── Section 3 — Hardware & Kernel Internals  (Deep dive: real registers, structs, C/asm, barriers, edge cases)
           └── Section 4 — Production & State of the Art (Modern Linux/BSD/hardware features, tuning, research)
```

### Key organizational rules
1. **A topic can span as many sections as it needs.** Split where the underlying ideas divide naturally. There is **no word-count cap, no reading-time limit, and no article-count limit**.
2. **Foundations-First Gate & Zero Chapter-Count Restrictions (All 6 Stages Mandatory):** There are **no minimum chapter floors and no maximum chapter caps** (alongside no word-count, reading-time, or slide-count caps) — every handbook includes **as many chapters as the canonical discipline genuinely requires** to satisfy all 6 stages cleanly. Every subject MUST build its basic and formal undergraduate-through-graduate core BEFORE introducing hardware tuning, SIMD/GPU micro-optimizations, or SOTA distributed variants (e.g., Linked Lists, Stacks, Queues, Binary Search Trees/AVL/Red-Black Trees, Binary Heaps, Tries, and Graph/Union-Find basics before `SwissTable`/`ART`/`HAMT`/`Prolly`; Cloud Regions, Object/Block/File Storage, L4/L7 LBs, Serverless, and IaC before `Nitro`/`eBPF CNI`; Storage Selection, Queues/Logs, and Worked Case Studies before `Shuffle Sharding`; Sorting/Binary Search/DFS-BFS before `FFT`/`HNSW`, and formal Turing/Hierarchy/Savitch/PH/IP/PCP/Fine-Grained Complexity after NP-completeness; Classical ML & Statistical Learning before Transformer/vLLM systems). Never skip foundational prerequisites or compress major subfields into 2-slide asides.
3. **Respect prerequisites strictly.** Early modules stay at the architectural and conceptual level so the reader builds an exact mental model of the whole system before diving into hardware registers, page-table bitfields, or lock-free memory ordering.
4. **Make direct lookup effortless.** Every section carries a clear depth tag (`Concept`, `Mechanism`, `Internals`, `State of the Art`) and explicit prerequisites, so:
   - A reader studying sequentially progresses smoothly from high-level intuition to kernel internals.
   - A Staff engineer looking up a specific low-level mechanism (e.g., x86-64 `KPTI` or Linux `EEVDF` lag math) can jump straight to that section without wading through introductory material.
5. **Cross-cutting topics live where their prerequisites are met.** For example, *System Calls* is introduced conceptually in Module 1 (user vs. kernel mode, trust boundary), while *Trap & Syscall Hardware Internals* (IDT/TSS, `swapgs`, KPTI, `copy_from_user` `.ex_table`) appears in a dedicated low-level section after Processes and Virtual Memory are understood.

---

## 3. Slide & Visual Design Principles

Present each section in **Guided Study View** inside the shipped **3-Column Layout** (collapsible Left Subject/Chapter/Section nav tree, Center Stage, collapsible Right "On This Page" TOC rail) so it teaches cleanly on its own for solo study, alongside **Reference Mode** (continuous scannable view + `@media print`) and optional **Present Mode (`F`)** (locked viewport with step-by-step `<Fragment>` reveals + optional Speaker Notes drawer).

**Design every slide as a self-contained teaching unit—never as a cryptic cheat sheet that requires a live lecturer:**

- **Guided Study View (Default) & Visual + Explanation Pairing:** By default, render both the visual stage AND the inline **Guided Explanation & Self-Study Walkthrough** (`notes`) together cleanly with zero blurred/dimmed half-screens. Write `notes` in clear, patient teacher prose that literally walks a solo learner step-by-step through the diagram above it and explains *why* every mechanism behaves as shown.
- **3–5 Slide Teachable Lesson Arc (Never 1-Slide Compression):** Every foundational section follows a natural progressive arc: *(1) Concrete problem & plain-English vocabulary primer (defining every new term/acronym on-canvas) → (2) Mental model & guided visual diagram → (3) Small-number worked walkthrough → (4) Formal invariant / deep mechanisms / trade-offs / 2024–2026 SOTA → (5) Interactive lab & Predict–Observe–Explain check*.
- **Progressive `<Fragment>` beats for Present Mode & small worked walkthroughs:** Still annotate multi-step visuals with `<Fragment>` + matching `fragments: N` so instructors or learners in Present Mode (`F`) can step beat-by-beat, while Guided Study and Reference modes show all pieces clearly together.
- **Custom diagrams** when spatial or structural relationships matter (SVG/Canvas layouts showing pointers, memory layouts, bitfields, queues, or hardware rings—not generic text boxes).
- **Step-by-step traces & interactive labs** when execution order or concurrent interleaving matters. Keep the relevant hardware/kernel state visible as it mutates, highlighting exact diffs at each step, and honor `useSlidePlayback().reducedMotion` in every `CustomLab`.
- **Active retrieval (`<CheckQuestion>`):** End key sections with a Mazur Predict–Observe–Explain (POE) diagnostic testing misconceptions strictly from previously taught slides.
- **Real, syntax-highlighted, line-annotated code** (C, assembly, Rust, SQL, pseudocode) when concrete code explains the mechanism better than prose.
- **Worked calculations & charts** when costs, crossovers, or scaling limits drive the design (e.g., TLB reach, copy vs. remap crossover, Little's Law, utilization bounds).
- **Rich, unrestricted study notes & strict callout kinds:** Multi-paragraph explanations, proofs, edge cases, primary citations, and `<Callout kind>` (`'invariant' | 'production' | 'pitfall' | 'research'`) live cleanly in Study Notes (`notes`) and Reference Mode—while keeping essential mental-model definitions visible on the slide canvas rather than hidden only in notes.

### Concrete visual benchmark (Page-Table Translation)
A static table listing "PML4, PDPT, PD, PT" is **not** enough. To teach address translation:
1. Show the 64-bit virtual address split visually into bit slices (`[47:39]`, `[38:30]`, `[29:21]`, `[20:12]`, `[11:0]`).
2. Step through a single virtual address as each 9-bit slice indexes into its table level, visually highlighting the selected entry and checking `P`, `R/W`, `U/S`, `PS`, and `NX` bits.
3. Combine the leaf physical frame number with the 12-bit offset to form the final physical address.
4. Let the reader flip a single bit (`P=0`, `R/W=0`, `U/S=0`, `NX=1`, or `PS=1` 2 MiB huge page) and watch the exact level where the walk terminates or raises `#PF` with its hardware error code.

---

## 4. Authoring & 4-Persona Review Workflow

1. **Blueprint first (`curriculum/<subject>.md`):** Finalize the subject's Module → Topic → Section tree with strict prerequisite closure and cross-subject ownership boundaries before writing slides.
2. **Build progressive chapters + split chunks:** Author typed TSX decks in `src/content/<subj>/<NN-chapter>/` with bespoke `labs/`, register the subject in `src/content/registry.ts`, and configure per-chapter `manualChunks` (`([0-9]{2}-[^/]+)`) in `vite.config.ts`.
3. **Pass the 4-Persona Independent Review Panel ([REVIEW_GUIDANCE.md](REVIEW_GUIDANCE.md)):** Every active subject is audited sequentially (never self-graded, and batched `≤ 3–4` agents to stay quota-safe) by four separate perspectives:
   - **Persona 1 — Tenured CS Professor / PhD PC Chair** (academic rigor, canonical layers, theorems/lower bounds, research lineage, principle vs. implementation).
   - **Persona 2 — Principal Engineer Consumer** (cold readability, zero jargon leaks, prerequisite closure, reference lookup utility, 2024–2026 frontier depth).
   - **Persona 3 — University Professor & Instructional / Course Designer** (`1440×900` slide craft, cognitive load, visual variety, scaffolding, `<Fragment>` pacing, worked examples, lab/POE alignment).
   - **Persona 4 — Production Systems Practitioner** (explicit theory-to-practice causal bridges, live CLI/observability diagnostics, tuning cliffs, operational traps, CVEs/postmortems).
4. **Mandatory Verification Gate:** `<Callout kind>` restricted to `'invariant' | 'production' | 'pitfall' | 'research'`; `npm run build` exits `0` with `0` TypeScript errors and `0` Rollup `>500 kB` chunk warnings; visually verify `1440×900` headless Chrome screenshots.
