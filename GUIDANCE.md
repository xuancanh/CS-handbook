# CS Handbook — Authoring & Architecture Guidance

Build a clean, from-scratch web application where **graduate CS students and Staff / Principal engineers** can both look up a topic quickly and study it to genuine systems-level mastery.

> **Fresh Start Rule:** This folder (`cs-handbook/`) is a clean-slate project. Do not copy legacy files, rigid Markdown DSLs, brittle tests, or article templates from the parent repository. Design every architectural and pedagogical decision from first principles.

---

## 1. Audience & Technical Bar

Write for experienced engineers who already know how to program and want to understand **how computer systems and CS theory actually work underneath**.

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
2. **Respect prerequisites strictly.** Early modules stay at the architectural and conceptual level so the reader builds an exact mental model of the whole system before diving into hardware registers, page-table bitfields, or lock-free memory ordering.
3. **Make direct lookup effortless.** Every section carries a clear depth tag (`Concept`, `Mechanism`, `Internals`, `State of the Art`) and explicit prerequisites, so:
   - A reader studying sequentially progresses smoothly from high-level intuition to kernel internals.
   - A Staff engineer looking up a specific low-level mechanism (e.g., x86-64 `KPTI` or Linux `EEVDF` lag math) can jump straight to that section without wading through introductory material.
4. **Cross-cutting topics live where their prerequisites are met.** For example, *System Calls* is introduced conceptually in Module 1 (user vs. kernel mode, trust boundary), while *Trap & Syscall Hardware Internals* (IDT/TSS, `swapgs`, KPTI, `copy_from_user` `.ex_table`) appears in a dedicated low-level section after Processes and Virtual Memory are understood.

---

## 3. Slide & Visual Design Principles

Present each section as a **structured visual deck** inside the shipped **3-Column Layout** (collapsible Left Subject/Chapter/Section nav tree, Center Slide/Reference Stage, collapsible Right "On This Page" TOC rail) that works equally well in **Slide Mode** (one focused idea per `1440×900` viewport with keyboard/step controls) and **Reference Mode** (continuous scannable reading view with instant search).

**Design every slide around the specific idea it teaches—never force every slide into one rigid template.**

- **One-screen slide ergonomics & visual diversity:** Keep the slide canvas focused and clean inside a `1440×900` viewport—no walls of prose, and never chain monotonous stretches of text-only `lab-grid-2`/`lab-grid-3` cards without visual anchors.
- **Progressive `<Fragment>` reveals & small worked walkthroughs:** Reveal multi-step causal chains beat-by-beat with `<Fragment>`, and walk through small concrete numbers/states before escalating to formal bounds, vendor structs, or interactive simulators.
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
