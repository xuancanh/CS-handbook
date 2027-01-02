# CS Handbook — Graduate & Staff / Principal Computer Science Reference

Live deployment: **[https://handbook.xuancanh.dev](https://handbook.xuancanh.dev)**

An interactive, 6-stage full-spectrum technical slide deck and reference web application built for **Graduate CS students and Staff / Principal engineers**. Combines first-principles basics, formal theory, kernel/silicon internals, interactive Predict–Observe–Explain (POE) simulators, 2024–2026 frontier research, and Staff-level production diagnostics across a **10-Area, 54-Handbook CS taxonomy**.

---

## Live Active Handbooks (**54 Active · 526 Chapters — 100% Complete** Across 10 Subject Areas)

- **`01 · Mathematics` (7 Active · Complete):** Discrete Mathematics (9 ch), Linear Algebra (8 ch), Calculus (8 ch), Probability & Statistics (9 ch), Numerical Computing (8 ch), Optimization (9 ch), Information Theory (8 ch)
- **`02 · Algorithms & Theory` (5 Active · Complete):** Data Structures (12 ch), Algorithms (15 ch), Theory of Computation (8 ch), Computational Geometry (8 ch), Formal Methods (8 ch)
- **`03 · Programming Languages` (5 Active · Complete):** Programming Fundamentals (8 ch), Programming Language Semantics (8 ch), Functional Programming (9 ch), Object-Oriented Design (8 ch), Compilers (11 ch)
- **`04 · Systems` (7 Active · Complete):** Digital Logic (9 ch), Computer Architecture (13 ch), Systems Programming (9 ch), Operating Systems (12 ch), Concurrency (10 ch), Parallel Computing (10 ch), Storage Systems (10 ch)
- **`05 · Networks & Distribution` (5 Active · Complete):** Computer Networks (10 ch), Distributed Systems (10 ch), System Design (10 ch), Cloud Computing (10 ch), Blockchain Systems (10 ch)
- **`06 · Data Management` (5 Active · Complete):** Databases & Storage Engines (12 ch), Data Engineering (9 ch), Information Retrieval (9 ch), Data Science (8 ch), Data Visualization (7 ch)
- **`07 · Software Engineering` (7 Active · Complete):** Developer Tools (9 ch), Software Engineering (9 ch), Software Testing (7 ch), Performance Engineering (7 ch), Human–Computer Interaction (8 ch), Web Development (8 ch), Mobile Development (8 ch)
- **`08 · Security & Privacy` (3 Active · Complete):** Cryptography (12 ch), Computer Security (12 ch), Ethics and Privacy (10 ch)
- **`09 · Artificial Intelligence` (5 Active · Complete):** Artificial Intelligence (11 ch), ML & Systems for AI (14 ch), Deep Learning & Large Language Models (16 ch), Natural Language Processing (10 ch), Computer Vision (11 ch)
- **`10 · Specialized Computing` (5 Active · Complete):** Signal Processing (10 ch), Computer Graphics (11 ch), Embedded Systems (10 ch), Robotics (11 ch), Quantum Computing (10 ch)

See [SUBJECT_ROADMAP.md](SUBJECT_ROADMAP.md), [CURRICULUM_DEPTH_AND_BASICS_AUDIT.md](CURRICULUM_DEPTH_AND_BASICS_AUDIT.md), [CURRICULUM_MISSING_CHAPTERS_AUDIT.md](CURRICULUM_MISSING_CHAPTERS_AUDIT.md), and [SELF_CONTAINED_REMEDIATION_TRACKER.md](SELF_CONTAINED_REMEDIATION_TRACKER.md) for the complete 54-handbook catalog, unconstrained syllabus scopes, and cover-to-cover narrative remediation tracker.

---

## Core Architecture & Features

- **Dual-Mode Deck Engine:**
  - **Slide Mode:** Single `1440×900` visual canvas with progressive `<Fragment>` beats (`Space` / `→` / `←`), Study Notes drawer (`N`), Visual Overview Grid (`O`), and Present Mode (`F`).
  - **Reference Mode:** Continuous zero-animation view exposing all fragments, labs, full notes, and references for `Ctrl+F` lookup and clean `@media print` export.
  - **Persistent 3-Column UI:** Collapsible Course Navigation Rail (Left), Stage (Center), Collapsible "On This Page" TOC Rail (Right), plus `Cmd+K` instant search and `localStorage` persistence.
- **6-Stage Full-Spectrum Standard & 4-Persona Audits ([REVIEW_GUIDANCE.md](REVIEW_GUIDANCE.md)):** Every handbook progresses from Basics & Formal Theory to Mechanisms/Internals, Advanced Trade-Offs, 2024–2026 SOTA, and Real-Life Staff/Principal Applications, audited independently by Tenured CS Prof / PhD Chair, Principal Consumer, Course Designer, and Systems Practitioner personas.

---

## Local Development, Build & Deploy

```bash
npm install
npm run dev       # http://127.0.0.1:5173
npm run build     # tsc --noEmit && vite build (zero errors, zero >500 kB chunk warnings)
npm run deploy    # builds ./dist and deploys SPA assets via Wrangler
```

Governance & methodology docs: [GUIDANCE.md](GUIDANCE.md) · [REQUIREMENTS.md](REQUIREMENTS.md) · [REVIEW_GUIDANCE.md](REVIEW_GUIDANCE.md) · [SUBJECT_ROADMAP.md](SUBJECT_ROADMAP.md)
