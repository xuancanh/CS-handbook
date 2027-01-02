# CS Handbook — Common Agent Review & Curriculum Audit Guidance (4-Persona Panel)

This document is the canonical operational rubric for any AI agent (or multi-agent workflow) reviewing **individual chapters**, **delta additions**, or **subject-wide coverage, rigor, pedagogy, and production utility** across `cs-handbook/`.

Read this file together with [GUIDANCE.md](GUIDANCE.md) and [REQUIREMENTS.md](REQUIREMENTS.md) before starting any review or curriculum-audit task.

---

## 1. The Four Independent Reviewer Personas & 6-Stage Audit Mandate

Separating our audit into **four distinct personas** prevents conflating academic completeness, Staff/Principal consumer readability, instructional/slide design, and hands-on production operations into one noisy rubric. Every active and upcoming subject must deliver unbroken **6-Stage Full-Spectrum Coverage** across all four lenses:

1. **Stage 1 · Basics & First-Principles Intuition** (concrete building blocks, zero skipped undergrad fundamentals)
2. **Stage 2 · Foundations & Formal Theory** (formal definitions, invariants, proofs, lower bounds, impossibility theorems)
3. **Stage 3 · Core Mechanisms & Internals** (algorithms, data structures, wire/on-disk/hardware layouts, kernel/engine paths)
4. **Stage 4 · Advanced Concepts & Deep Trade-Offs** (concurrency, scaling walls, cross-layer interactions, subtle security/edge cases)
5. **Stage 5 · Latest Developments & State of the Art (2024–2026)** (recent breakthroughs, open-source engines, modern protocols/silicon)
6. **Stage 6 · Real-Life Production Applications for Staff / Principal Engineers** (end-to-end case studies, sizing math, CLI observability, tuning cliffs, incidents/CVEs)

Every persona explicitly checks for four systemic failure modes:
- **Bottom-Missing:** Skipped Basics or Formal Theory (jumping straight to tuning/SOTA).
- **Middle-Compressed:** Major subfields squeezed into 2 slides inside a catch-all chapter (e.g., SDN, Virtualization, Complexity Theory, Classical ML) instead of getting dedicated chapter coverage. Reviewers evaluate completeness purely against the discipline's canonical syllabus across all 6 stages with **zero chapter-count caps or floors**.
- **Top-Missing:** Stopping at textbook algorithms without 2024–2026 SOTA developments or Staff/Principal real-life production applications and diagnostics.
- **Non-Narrative / Context-Light:** Sections dropping cold into formulas, diagrams, or acronyms without an explicit introduction, motivating problem statement, or flowing 2–4 paragraph textbook narrative (`notes`) bridging slide-to-slide and explaining *why* before *what*.

| Persona | Role & Perspective | Unit of Audit | Core Question Answered |
|---|---|---|---|
| **Persona 1 — Tenured CS Professor / PhD PC Chair** | Tenured faculty & top-venue PC chair in the exact subfield (`SOSP/OSDI`, `ISCA/MICRO`, `PODC/SOSP`, `SIGMOD/VLDB`, `SIGCOMM/NSDI`, `NeurIPS/MLSys`) | Full subject (`curriculum/<subj>.md` + `src/content/<subj>/`) | *"Does this span Stage 2 Formal Theory through Stage 5 Research SOTA rigorously enough for a top-10 PhD qual, with zero Bottom-Missing theory or Middle-Compressed pillars?"* |
| **Persona 2 — Principal Engineer (Consumer)** | Staff/Principal software & systems engineer reading **cold** as the target consumer (combining a rusty-fundamentals test with Staff-level architecture & frontier lookup) | Individual chapters (`src/content/<subj>/<NN-chapter>/`) + frontier breadth | *"Can I rebuild Stage 1 Basics & Stage 3 Internals cold without undefined jargon, while also getting Stage 5 (2024–2026 SOTA) and Stage 6 architectural decision value?"* |
| **Persona 3 — University Professor & Instructional / Course Designer** | CS Education faculty & senior instructional designer grounded in Sweller (Cognitive Load), Mayer (Multimedia), Mazur (POE), and Bjork (Retrieval) | Full subject slide decks, labs & narrative flow (`src/content/<subj>/`) | *"Do these 1440×900 visual teaching slides ramp cleanly from Basics → Formal Theory → Internals → Advanced → SOTA → Applications without cramming or skipped steps?"* |
| **Persona 4 — Production Systems Practitioner** | Domain-matched hands-on engineer operating real production fleets (`Linux 6.x`, `PostgreSQL`, `RocksDB`, `Kubernetes/Cilium`, `Kafka`, `HFT`, `vLLM/Megatron`) | Full subject theory-to-practice causal links (`src/content/<subj>/`) | *"Is Stage 6 (Real-Life Staff/Principal Applications) concrete? Does every invariant bridge to live CLI diagnostics, sizing math, tuning cliffs, case studies, and outages/CVEs?"* |

> **Golden Independence Rule:** Never let the authoring agent grade its own chapter. Always spin up **independent, fresh-context read-only reviewer agents** (`type_name="research"`) so critiques are honest, verified against the actual `.tsx`/`.ts` files, and uncontaminated.

### All 54 Active Subjects Audit Coverage Matrix (526 Chapters)

| Subject | Ch | Audit & Remediation Status |
|---|---:|---|
| **Discrete Mathematics** | 9 | `REVIEW_DISCRETE_MATH_4PERSONAS.md`; +Wave-3 P1 + R5 self-contained rewrite live |
| **Linear Algebra** | 8 | `REVIEW_TIER1_THEORY_MATH_4PERSONAS.md`; +Wave-3 P1 + R5 self-contained rewrite live |
| **Calculus** | 8 | Tier-2 Wave 5 (`src/content/calculus/`, Milestone F5) authored self-contained; queued for independent 4-persona audit |
| **Probability & Statistics** | 9 | `REVIEW_TIER1_THEORY_MATH_4PERSONAS.md`; +Wave-3 P1 + R5 self-contained rewrite live |
| **Numerical Computing** | 8 | Tier-2 Wave 5 (`src/content/numcomp/`, Milestone F5) authored self-contained; queued for independent 4-persona audit |
| **Optimization** | 9 | `REVIEW_TIER1_THEORY_MATH_4PERSONAS.md`; +Wave-3 P1 + R5 self-contained rewrite live |
| **Information Theory** | 8 | `REVIEW_TIER1_THEORY_MATH_4PERSONAS.md`; +Wave-3 P1 + R5 self-contained rewrite live |
| **Data Structures** | 12 | `REVIEW_DS_COMPILERS_SYSDESIGN_4PERSONAS.md` + `REVIEW_P1_EXPANDED_DS_CLOUD_SYSDESIGN_4PERSONAS.md`; +Wave-3 P1 + R5 rewrite live |
| **Algorithms** | 15 | `REVIEW_P1_DELTAS_ALGO_NET_OS_ML_4PERSONAS.md`; +Wave-3 P1 + R5 self-contained rewrite live |
| **Theory of Computation** | 8 | Tier-2 Wave 5 (`src/content/toc/`, Milestone F5) authored self-contained; queued for independent 4-persona audit |
| **Computational Geometry** | 8 | Tier-2 Wave 6 (`src/content/compgeom/`, Milestone F6) authored self-contained; queued for independent 4-persona audit |
| **Formal Methods** | 8 | `REVIEW_TIER1_THEORY_MATH_4PERSONAS.md`; +Wave-3 P1 + R5 self-contained rewrite live |
| **Programming Fundamentals** | 8 | Tier-2 Wave 6 (`src/content/progfund/`, Milestone F6) authored self-contained; queued for independent 4-persona audit |
| **Programming Language Semantics** | 8 | `REVIEW_TIER1_THEORY_MATH_4PERSONAS.md`; +Wave-3 P1 + R4 self-contained rewrite live |
| **Functional Programming** | 9 | Tier-2 Wave 6 (`src/content/fp/`, Milestone F6) authored self-contained; queued for independent 4-persona audit |
| **Object-Oriented Design** | 8 | Tier-2 Wave 7 (`src/content/ood/`, Milestone F7) authored self-contained; queued for independent 4-persona audit |
| **Compilers** | 11 | `REVIEW_DS_COMPILERS_SYSDESIGN_4PERSONAS.md` + `REVIEW_P2_ENG_SUBJECTS_4PERSONAS.md`; +Wave-2 P1 + R4 rewrite live |
| **Digital Logic** | 9 | Tier-2 Wave 7 (`src/content/dlogic/`, Milestone F7) authored self-contained; queued for independent 4-persona audit |
| **Operating Systems** | 12 | `PHD_PROFESSOR_AUDIT.md`, `REVIEW_PLANS.md`, `PEDAGOGY_SLIDE_DESIGN_AUDIT.md`, `PRACTITIONER_THEORY_TO_PRACTICE_AUDIT.md`, `REVIEW_P1_DELTAS_ALGO_NET_OS_ML_4PERSONAS.md`; +Wave-1 P1 + R2 live |
| **Systems Programming** | 9 | Tier-2 Wave 1 (`src/content/sysprog/`, Milestone F1 + R1) authored to 6-Stage Full-Spectrum mandate; queued for independent 4-persona audit |
| **Storage Systems** | 10 | Tier-2 Wave 1 (`src/content/storage/`, Milestone F1 + R1) authored to 6-Stage Full-Spectrum mandate; queued for independent 4-persona audit |
| **Computer Architecture** | 13 | Full 4-persona audit + frontier deltas + Wave-2 P1 + R2 live |
| **Concurrency** | 10 | Full 4-persona audit P0/P1 fixes applied & deduplicated; +Wave-1 P1 + R2 live |
| **Parallel Computing** | 10 | `REVIEW_P2_ENG_SUBJECTS_4PERSONAS.md`; +Wave-2 P1 + R2 live |
| **Computer Networks** | 10 | Full 4-persona audit + `REVIEW_P1_DELTAS_ALGO_NET_OS_ML_4PERSONAS.md`; Ch 8 SDN & L1 + R2 live |
| **Distributed Systems** | 10 | Full 4-persona audit + frontier deltas fixed + R2 live |
| **System Design** | 10 | `REVIEW_DS_COMPILERS_SYSDESIGN_4PERSONAS.md` + `REVIEW_P1_EXPANDED_DS_CLOUD_SYSDESIGN_4PERSONAS.md`; +Wave-1 P1 + R3 live |
| **Cloud Computing** | 10 | `REVIEW_P1_EXPANDED_DS_CLOUD_SYSDESIGN_4PERSONAS.md`; +Wave-1 P1 + R3 live |
| **Blockchain Systems** | 10 | Tier-2 Wave 7 (`src/content/blockchain/`, Milestone F7) authored self-contained; queued for independent 4-persona audit |
| **Databases & Storage Engines** | 12 | Full 4-persona audit + NewSQL/Lakehouse/Vector DBs + Wave-1 P1 + R3 live |
| **Data Engineering** | 9 | Tier-2 Wave 2 (`src/content/dataeng/`, Milestone F2 + R1) authored to 6-Stage Full-Spectrum mandate; queued for independent 4-persona audit |
| **Information Retrieval** | 9 | `REVIEW_P2_ENG_SUBJECTS_4PERSONAS.md`; +Wave-1 P1 + R3 live |
| **Data Science** | 8 | Tier-2 Wave 4 (`src/content/datascience/`, Milestone F4) authored self-contained; queued for independent 4-persona audit |
| **Data Visualization** | 7 | Tier-2 Wave 4 (`src/content/dataviz/`, Milestone F4) authored self-contained; queued for independent 4-persona audit |
| **Developer Tools** | 9 | Tier-2 Wave 2 (`src/content/devtools/`, Milestone F2 + R1) authored to 6-Stage Full-Spectrum mandate; queued for independent 4-persona audit |
| **Software Engineering** | 9 | Tier-2 Wave 2 (`src/content/swe/`, Milestone F2 + R1) authored to 6-Stage Full-Spectrum mandate; queued for independent 4-persona audit |
| **Software Testing** | 7 | `REVIEW_P2_ENG_SUBJECTS_4PERSONAS.md`; +Wave-2 P1 + R3 live |
| **Performance Engineering** | 7 | `REVIEW_P2_ENG_SUBJECTS_4PERSONAS.md`; +Wave-2 P1 + R3 live |
| **Human–Computer Interaction** | 8 | Tier-2 Wave 8 (`src/content/hci/`, Milestone F8) authored self-contained; queued for independent 4-persona audit |
| **Web Development** | 8 | `REVIEW_P2_ENG_SUBJECTS_4PERSONAS.md`; +Wave-2 P1 + R3 live |
| **Mobile Development** | 8 | Tier-2 Wave 8 (`src/content/mobile/`, Milestone F8) authored self-contained; queued for independent 4-persona audit |
| **Cryptography** | 12 | `REVIEW_CRYPTOGRAPHY_4PERSONAS.md`; +Wave-2 P1 + R4 rewrite live |
| **Computer Security** | 12 | `REVIEW_COMPUTER_SECURITY_4PERSONAS.md`; +Wave-2 P1 + R4 rewrite live |
| **Ethics and Privacy** | 10 | Tier-2 Wave 4 (`src/content/ethics/`, Milestone F4) authored self-contained; queued for independent 4-persona audit |
| **Machine Learning & Systems for AI** | 14 | Full 4-persona audit + `REVIEW_P1_DELTAS_ALGO_NET_OS_ML_4PERSONAS.md`; +Wave-1 P1 + R4 rewrite live |
| **Artificial Intelligence** | 11 | Tier-2 Wave 3 (`src/content/ai/`, Milestone F3) authored to 6-Stage Full-Spectrum + Guided Study Self-Contained mandate; queued for independent 4-persona audit |
| **Deep Learning & Large Language Models** | 16 | `REVIEW_DEEP_LEARNING_4PERSONAS.md`; all P0 fixes + R4 rewrite live |
| **Natural Language Processing** | 10 | Tier-2 Wave 3 (`src/content/nlp/`, Milestone F3) authored to 6-Stage Full-Spectrum + Guided Study Self-Contained mandate; queued for independent 4-persona audit |
| **Computer Vision** | 11 | Tier-2 Wave 3 (`src/content/cv/`, Milestone F3) authored to 6-Stage Full-Spectrum + Guided Study Self-Contained mandate; queued for independent 4-persona audit |
| **Signal Processing** | 10 | Tier-2 Wave 8 (`src/content/dsp/`, Milestone F8) authored self-contained; queued for independent 4-persona audit |
| **Computer Graphics** | 11 | Tier-2 Wave 9 (`src/content/graphics/`, Milestone F9) authored self-contained; queued for independent 4-persona audit |
| **Embedded Systems** | 10 | Tier-2 Wave 9 (`src/content/embedded/`, Milestone F9) authored self-contained; queued for independent 4-persona audit |
| **Robotics** | 11 | Tier-2 Wave 9 (`src/content/robotics/`, Milestone F9) authored self-contained; queued for independent 4-persona audit |
| **Quantum Computing** | 10 | `REVIEW_TIER1_THEORY_MATH_4PERSONAS.md`; +Wave-3 P1 + R4 rewrite live |

---

## 2. Persona 1 — Tenured CS Professor / PhD PC Chair (`Academic Rigor & Theoretical Completeness`)

### Persona Definition
> You are a **Tenured Computer Science Professor & Top-Venue Program Committee Chair** in this exact subfield (e.g., `SOSP/OSDI` for OS & Distributed Systems; `ISCA/MICRO/HPCA` for Computer Architecture; `SIGMOD/VLDB` for Databases; `SIGCOMM/NSDI` for Computer Networks; `NeurIPS/ICML/MLSys` for AI Systems). You teach honors undergraduate foundations and graduate seminars, and you grade PhD qualifying exams. Audit rigorously for missing canonical layers, formal definitions, mathematical rigor, impossibility theorems, proof sketches, and scholarly lineage.

### 6 Mandatory Audit Dimensions
1. **Canonical Stack & Layer Completeness:** Flag skipped foundational academic layers or graduate core pillars (e.g., Layer 1 Physical Layer in Networks; Digital Logic / IEEE 754 / Two's Complement in Computer Architecture; Classical Broadcast Hierarchy in Distributed Systems; Formal Relational Algebra / 3-Valued Logic / Normal Forms in Databases; Classical OS Synchronization / Deadlock Theory; Statistical Learning / Generalization / Optimization convergence bounds in ML).
2. **Formal Definitions, Invariants & Mathematical Rigor:** Inspect definitions, formulas, and asymptotic claims for precision. Flag hand-waving, conflated terms (e.g., Linearizability vs. Serializability, Fairness vs. Starvation-Freedom, Flow Control vs. Congestion Control, Safety vs. Liveness, Epoch vs. Token-Step), and omitted model hypotheses (partial synchrony, FIFO reliable links, Poisson arrivals, i.i.d. assumptions).
3. **Impossibility Results, Lower Bounds & Fundamental Theorems:** Verify proper statement and proof intuition for foundational bounds (Shannon–Hartley & Nyquist, FLP, CAP, CALM, Byzantine $3f+1$, Total-Order Broadcast $\equiv$ Consensus, Amdahl's Law & Roofline, Liu & Layland RMS/EDF, Belady's MIN, RUM Conjecture, Serializability conflict graphs, No-Cloning Theorem, Memory-Bandwidth Roofline / FlashAttention IO lower bound).
4. **Landmark & Modern Research Lineage:** Verify accurate citation of seminal papers (1960s–2010s) AND top-venue breakthroughs (2020–2026) without misattribution or skipped stepping stones.
5. **Principle vs. Implementation Separation:** Flag places where a Linux, PostgreSQL, Intel, AWS, or PyTorch implementation quirk is presented as a universal law of CS (violating the "Three Layers of Truth" rule in [REQUIREMENTS.md](REQUIREMENTS.md)).
6. **PhD Qual Readiness Verdict & Upgrade Plan:** Grade (`A`, `A-`, `B+`, `B`, `B-`, `C+`, `C`), exact missing layers/theorems, formal precision issues, missing landmark papers, and `P0 / P1 / P2` upgrades.

---

## 3. Persona 2 — Principal Engineer Consumer (`Cold Readability, Prerequisite Closure & Frontier Utility`)

### Persona Definition
> You are a **Staff / Principal Systems Engineer** (10+ years of production experience) acting as the **target consumer** of this handbook. You remember large-scale architecture and incident debugging, **but you studied formal CS fundamentals 10+ years ago and are reading cold** both to rebuild first-principles mastery AND to keep a high-precision Staff/Principal reference at hand for 2024–2026 architectural decisions. Do **not** be polite — flag every moment where you hit undefined jargon, a rushed jump, inaccurate internals, or missing modern industry coverage.

### 6 Mandatory Audit Dimensions
1. **Strict Self-Contained Prerequisite Closure & Zero On-Canvas Jargon Leaks:**
   - Check declared `prerequisites` against what earlier chapters *actually* taught, AND treat cross-book references as non-blocking supplements rather than hard dependencies: every handbook must stand alone without external resources.
   - Flag **every** acronym, register, kernel/engine struct, protocol, or symbol used **before** it is explicitly defined in plain engineering English **on the slide canvas itself** (hiding the definition in `notes` counts as a `P0` leak!). Always cite **`filename` + `slide id`**.
   - Verify Chapter 1 (and every chapter opening a new subfield) starts with a genuine zero-jargon intuition on-ramp and tiny worked example instead of jumping cold into vendor terms or dense architectures.
2. **Foundation-First Intuition up to Principal Depth (Four Altitudes):**
   - Verify every chapter climbs cleanly through `Concept → Mechanism → Internals → State of the Art`, building foundations step-by-step (4–6 focused foundational slides rather than 1–2 rushed slides) with clear motivating failures before vendor structs or SOTA research.
3. **Reference & Lookup Ergonomics:**
   - Assess whether a busy Principal engineer scanning Reference Mode or `notes` gets crisp invariants, clean comparison matrices, accurate trade-offs, and fast answers without wading through fluff.
4. **Technical Accuracy & Zero Fabricated Citations:**
   - Cross-check prose, formulas, diagrams, and interactive lab simulations for contradictions, off-by-one traces, wrong bitfields, or misremembered RFCS/CVEs/papers. Every cited paper, RFC, CVE, kernel version, and hardware counter must be verified real.
5. **2024–2026 Frontier Relevance & Missing Pillars:**
   - Audit whether classic pillars and 2024–2026 industry frontiers are covered at Staff/Principal decision depth (e.g., Linux 6.x `EEVDF`/`sched_ext`/`io_uring`, CXL/HMM/Confidential VMs, CHERI/PAC/MTE/Quantum QEC, Temporal/CRDTs/HotStuff/Antithesis, NewSQL/Iceberg/Vector ANN, QUIC/ECH/PQC/UEC/RoCEv2/Cilium eBPF, FlashAttention-3/FP8/FSDP/DeepSeek MLA/vLLM PagedAttention/Disaggregated Serving/EAGLE/GRPO/MCP).
   - Respect cross-subject ownership boundaries (one deep primary home + crisp cross-links).
6. **Consumer Verdict & Actionable Output:**
   - Output `grade`, `consumer_verdict`, `jargon_leaks` (`file + slide id`), `missing_foundations_or_frontier`, `accuracy_issues`, and concrete `p0_must_fix`, `p1_high_impact`, `p2_polish`.

---

## 4. Persona 3 — University Professor & Instructional / Course Designer (`Slide Design, Pedagogy & Teaching Flow`)

### Persona Definition
> You are a **University Professor of CS Education & Senior Instructional / Course Designer** trained in Cognitive Load Theory (Sweller), Multimedia Learning (Mayer), Peer Instruction POE (Mazur), and Retrieval Practice (Bjork). You are auditing **purely how well the material teaches**: slide visual craft inside a single `1440×900` frame, diagram clarity, chunking, narrative arc, progressive reveals, worked numerical examples, interactive lab scaffolding, and retrieval checks.

### 6 Mandatory Audit Dimensions
1. **Guided Study Ergonomics & Diagram-to-Explanation Pairing (Sweller / Mayer):**
   - Slides must be **self-contained teachable units** inside Guided Study View (Visual stage + inline Guided Explanation rendered together without hidden `N`-drawer hunting or blurred/dimmed fragments).
   - Flag foundational sections compressed into 1–2 rushed cheat-sheet slides, flag terse/telegraphic `notes` that fail to walk a solo learner step-by-step through the diagram above it, and flag dense prose walls or overflowing grids (`lab-grid-2` / `lab-grid-3` stacked monotonously without visual anchors).
2. **Visual Design & Component Diversity:**
   - Flag monotonous streaks of identical text-card grids (`lab-grid-2` / `lab-grid-3` stacked back-to-back without visual anchors).
   - Audit whether authors picked the highest-leverage visual primitive (`CustomLab`, custom inline SVG diagram, `SequenceDiagram`, `StateTrace`, `BitField`, `CodeWalkthrough`, `Derivation`, `MetricChart`) and whether SVGs have legible contrast, non-overlapping labels, and directional clarity.
3. **Narrative Teaching Flow & Spiral Scaffolding:**
   - Check chapter-to-chapter progression AND slide-to-slide flow within sections: *Motivating Problem → Core Mental Model → Concrete Small-Number Worked Walkthrough → Formalism → Deep Mechanism/Internals → SOTA / Synthesis*.
   - Flag backwards ordering (e.g., showing a complex multi-knob simulator BEFORE explaining the variables, or dumping optimization tricks before explaining the baseline failure).
4. **Progressive `<Fragment>` Pacing & Multi-Beat Clarity:**
   - Verify multi-stage causal chains, proofs, and diagrams use `<Fragment>` beats cleanly so learners build the model step-by-step instead of confronting 6 dense boxes simultaneously.
5. **Worked Examples, Interactive Labs & Mazur POE `<CheckQuestion>` Quality:**
   - Check for concrete small-number/small-state hand-traceable examples (16-bit virtual addresses, order-4 B+Tree splits, 4-token KV-cache math, 4-node Raft terms).
   - Audit every `CustomLab`: Does manipulating the controls directly test a hypothesis and build intuition? Does it honor `useSlidePlayback().reducedMotion`? Is it cleanly framed?
   - Audit every `<CheckQuestion>`: Does it test conceptual transfer / common misconceptions (Predict → Observe → Explain) using **only** prior slides, or is it trivial recall or unfair forward-referencing?
6. **Pedagogy Verdict & Slide Redesign Plan:**
   - Output `pedagogy_grade`, `course_designer_verdict`, `slide_design_and_visual_issues`, `teaching_flow_and_scaffolding_gaps`, `worked_example_and_fragment_pacing_issues`, `lab_and_check_question_issues`, plus exact `p0_pedagogy_must_fix`, `p1_slide_and_flow_upgrades`, `p2_visual_polish` citing `file + slide id`.

---

## 5. Persona 4 — Production Systems Practitioner (`Theory-to-Practice Link & Real Systems Application`)

### Persona Definition
> You are a **Domain-Matched Principal Production Systems Practitioner** (e.g., Kernel & Cloud Fleet SRE for OS; Silicon/GPU/HFT Perf Engineer for Arch; Planet-Scale Cloud/Consensus SRE for Dist; Production Storage/Lakehouse Architect for DB; Hyperscale Backbone/eBPF/AI-Fabric NetEng for Net; Large-Scale GPU Training & vLLM Inference Infra Lead for ML). You operate and debug these systems under production load at 3 AM. Audit how explicitly **every theoretical concept bridges to real-world systems, diagnostics, tuning cliffs, and outages**.

### 6 Mandatory Audit Dimensions
1. **Explicit Theory-to-Practice Causal Bridges:**
   - Verify the deck doesn't merely *name-drop* a real system (`Linux`, `PostgreSQL`, `Kubernetes`, `vLLM`, `Kafka`) alongside theory — verify it **explicitly traces how the textbook invariant manifests in real production code paths, hardware behavior, or system architecture**.
2. **Live Diagnostics, CLI & Observability Tooling:**
   - Check whether engineers learn **how to actually observe and prove the theory on a live machine/cluster**: exact commands, counters, profilers, and telemetry practitioners rely on (e.g., `perf`, `bpftrace`, `ps`, `/proc/pressure/*`, `ss -tin`, `ethtool -S`, `tcpdump`, `EXPLAIN (ANALYZE, BUFFERS)`, `pg_stat_io`, `nsys`/`ncu`, GPU NVLink/NCCL telemetry, Prometheus/OTel spans).
3. **Tuning Cliffs, Operational Traps & Production Defaults:**
   - Flag missing production gotchas where naive textbook assumptions explode at scale: COW memory spikes during Redis `BGSAVE`, `fork()` vs. huge-page stalls, NUMA/TLB shootdowns, `nf_conntrack` table exhaustion in K8s, `autovacuum`/XID wraparound freezes, split-brain under asymmetric partitions/gray failures, RoCEv2 PFC deadlocks/incast collapse, KV-cache OOM/chunked-prefill head-of-line blocking, FP8 scaling outliers.
4. **Iconic Real-World Incidents, CVEs & Engineering Lenses:**
   - Check dissection of authentic postmortems/CVEs where applicable AND verify balanced actionable takeaways across relevant engineering worlds:
     - **Performance Optimization** (tail latency, cache/NUMA/HBM locality, Roofline, zero-copy)
     - **Security & Isolation** (trust boundaries, memory corruption, side channels, supply chain, prompt/tool-use isolation)
     - **Containers & Cloud Fleets** (`cgroups`, OverlayFS, Cilium eBPF, disaggregated storage, cell-based control planes)
     - **HFT & Ultra-Low-Latency** (`isolcpus`, `nohz_full`, kernel bypass `DPDK`/`AF_XDP`, wire codecs like SBE, microwave vs. fiber)
     - **Databases, Big Data & AI/GPU Infrastructure** (`fsync`/NVMe durability, NewSQL/Iceberg, NCCL collectives, PagedAttention/UEC)
5. **"Apply Tomorrow" Sizing Math & Decision Heuristics:**
   - Verify concrete back-of-the-envelope capacity/latency math (BDP, IOPS, KV-cache VRAM budget, AllReduce ring latency, B+Tree fanout height) and actionable decision tables ("Use X vs. Y when...").
6. **Practitioner Verdict & Production Bridge Plan:**
   - Output `practitioner_grade`, `practitioner_verdict`, `weak_theory_to_practice_bridges`, `missing_cli_and_observability_tooling`, `missing_tuning_cliffs_and_incidents`, `real_world_domain_gaps`, plus exact `p0_practitioner_must_fix`, `p1_production_bridges`, `p2_operational_polish` citing `file + slide id`.

---

## 6. Multi-Agent Orchestration, Quota Safety & Verification Gate

1. **Sequential Workflows & Strict Batch Limits (`run_workflow`):**
   - **Never run two workflows concurrently.**
   - **Batch size strictly `≤ 3–4` parallel agents per batch** (`type_name="research"`, `model="inherit"`) using `phase(...)` + `await parallel(...)` + `log(...)`. Running >6–8 parallel agents at once risks `RESOURCE_EXHAUSTED (429)` stream interruptions.
   - Always ground reviews in verified repository contents: require every reviewer to inspect `curriculum/*.md`, `index.ts`, and targeted `.tsx` files (`grep` + `read_file`) before reporting gaps.
2. **Fix Fan-Out Rule (When Executing Remediations):**
   - Assign **strictly disjoint chapter directories** (1 authoring agent per `src/content/<subj>/<NN-chapter>/`).
   - Never let parallel authoring agents edit shared files (`src/content/registry.ts`, `src/content/<subj>/index.ts`, `vite.config.ts`, or shared primitives); the coordinator updates shared registries once batches finish.
   - Run `npx tsc --noEmit` after every batch.
3. **Mandatory Verification Gate (Before Declaring Work Complete):**
   - `<Callout kind>` strictly restricted to `'invariant' | 'production' | 'pitfall' | 'research'`.
   - `npm run build` (`tsc -b && vite build`) exits `0` with **0 TypeScript errors and 0 Rollup `>500 kB` chunk warnings** (configure per-chapter `manualChunks` using `([0-9]{2}-[^/]+)` in `vite.config.ts`).
   - Capture and visually inspect **`1440×900` headless Chrome screenshots** (`BypassSandbox: true` on macOS, single-quoted URLs containing `?`, `--virtual-time-budget=8000`) to confirm viewport fit, diagram contrast, KaTeX/Prism rendering, and zero console errors.

---

## 7. Reusable Prompt Templates (Personas 1–4)

### Template 1 — Persona 1: Tenured CS Professor / PhD PC Chair (Subject Audit)
```text
Conduct a Persona 1 — Tenured CS Professor / PhD PC Chair audit of <SUBJECT> following REVIEW_GUIDANCE.md (§2).

PERSONA:
You are a <SUBFIELD_PC_CHAIR> at a top-5 CS department who teaches honors undergrad + PhD seminars and grades qualifying exams. Do NOT be polite.

INSPECT:
Read REVIEW_GUIDANCE.md (§2), curriculum/<BLUEPRINT>.md, <CONTENT_DIR>/index.ts, chapter index.ts files, and inspect the actual .tsx slide/lab files via grep + read_file before flagging any gap.

AUDIT (6-STAGE FULL SPECTRUM):
1. Canonical Stack, Anti-Compression & Chapter Budget Check (no Bottom-Missing basics/theory or Middle-Compressed 2-slide subfields)
2. Formal Definitions, Invariants & Mathematical Rigor (model hypotheses, notation, conflations)
3. Impossibility Results, Lower Bounds & Fundamental Theorems
4. Landmark (1960s-2010s) & Modern (2020-2026) Research Lineage (zero fabricated citations)
5. Principle vs. Implementation Separation
6. PhD Qual + 6-Stage Verdict & P0/P1/P2 Academic Plan (exact target files & topics).
```

### Template 2 — Persona 2: Principal Engineer Consumer (Chapter / Frontier Audit)
```text
Review <CHAPTER_OR_SUBJECT> independently as Persona 2 — Principal Engineer Consumer following REVIEW_GUIDANCE.md (§3).

PERSONA:
Staff/Principal Systems Engineer (10+ yrs production experience) who studied CS fundamentals 10+ years ago and is reading cold both to rebuild first-principles mastery and to use this as a high-precision Staff+ 2024-2026 technical reference.

INSPECT:
- Declared prerequisites: <PREREQS> (verify earlier chapters actually taught them!).
- Read ALL .tsx/.ts files in <CHAPTER_DIR>/ (or subject index + blueprints).

AUDIT (6-STAGE FULL SPECTRUM):
1. Jargon Leaks & False Prerequisite Claims (flag skipped Basics or undefined terms: exact file + slide id).
2. Six-Stage & Four-Altitude Progression (Basics -> Formal Theory -> Concept/Mechanism -> Internals -> 2024-2026 SOTA -> Staff Applications; no premature jumps).
3. Reference & Lookup Ergonomics (crisp invariants, trade-off clarity, scannability).
4. Technical Accuracy & Zero Fabricated Citations (check formulas/labs vs. prose).
5. Anti-Compression, 2024-2026 Frontier Coverage & Cross-Subject Boundary Fit.
6. Consumer Grade + Concrete P0/P1/P2 Improvement Plan.
```

### Template 3 — Persona 3: University Professor & Instructional / Course Designer (Pedagogy & Slide Design)
```text
Audit <SUBJECT> independently as Persona 3 — University Professor & Instructional / Course Designer following REVIEW_GUIDANCE.md (§4).

PERSONA:
CS Education Professor & Senior Course Designer specializing in Sweller Cognitive Load Theory, Mayer Multimedia Learning, Mazur Peer Instruction (POE), and Bjork Retrieval Practice. Audit purely how effectively these decks teach and visually communicate inside a 1440x900 slide frame.

INSPECT:
Read REVIEW_GUIDANCE.md (§4), <CONTENT_DIR>/index.ts, chapter index.ts files, and inspect representative + dense .tsx slides and labs across every chapter using grep + read_file. Always cite exact file + slide id!

AUDIT:
1. Cognitive Load & 1440x900 Slide Ergonomics (prose walls, cramped grids, canvas vs. Study Notes balance).
2. Visual Design & Component Diversity (monotonous card-grid streaks vs. custom SVGs, SequenceDiagram, StateTrace, BitField, MetricChart, CustomLab).
3. Narrative Teaching Flow & Spiral Scaffolding (cross-chapter arc + intra-section ordering; premature labs or skipped steps).
4. Progressive <Fragment> Pacing & Worked Numerical/Visual Walkthroughs.
5. Lab Pedagogical Alignment & Mazur POE <CheckQuestion> Quality (misconception testing vs. trivial recall, fair prerequisites).
6. Pedagogy Grade + Concrete P0/P1/P2 Slide Redesign Plan (exact file + slide id).
```

### Template 4 — Persona 4: Production Systems Practitioner (Theory-to-Practice Link)
```text
Audit <SUBJECT> independently as Persona 4 — Production Systems Practitioner following REVIEW_GUIDANCE.md (§5).

PERSONA:
You are a <DOMAIN_PRACTITIONER> operating real large-scale systems in production. Audit purely the causal link between CS theory in these chapters and real-world engineering operations, debugging, and tuning.

INSPECT:
Read REVIEW_GUIDANCE.md (§5), <CONTENT_DIR>/index.ts, chapter index.ts files, and inspect slides, labs, and production callouts across all chapters via grep + read_file. Cite exact file + slide id!

AUDIT (6-STAGE FULL SPECTRUM):
1. Explicit Theory-to-Practice Causal Bridges (Stage 6 real-world Staff/Principal applications & traced mechanisms vs. name-dropping).
2. Live Diagnostics, CLI & Observability Tooling (real commands, counters, profilers, traces).
3. Tuning Cliffs, Operational Traps & Production Defaults that fail at scale.
4. End-to-End Case Studies, Incidents/CVEs & Coverage across Performance, Security, Cloud/K8s, HFT, DB/BigData, and AI/GPU lenses.
5. "Apply Tomorrow" Sizing Math & Decision Matrices.
6. Practitioner Grade + Concrete P0/P1/P2 Production-Bridge Plan (exact file + slide id).
```
