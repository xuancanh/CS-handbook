# CS Handbook — Self-Contained Remediation & Remaining-Catalog Tracker

> **Governing Standard:** Every single one of the **54 handbooks** must be **100% self-contained** (readable cold without external lookups, Google, Wikipedia, or reading another book first). Every technical term, acronym, symbol, and mathematical variable is defined **on-canvas (`visual`) before first use**, and every Chapter 1 / new subfield opens with a zero-jargon first-principles intuition slide + tiny worked example before architectural trade-offs or deep internals.

---

## Part 1 — Existing 33 Active Books: Self-Contained Audit & Remediation Waves (`335` Chapters)

| Wave | Scope | Books (`Subject ID`) | Chapters | Status | Verification Commit / Deploy |
|---|---|---|---:|---|---|
| **R1** | Tier-2 Systems & Eng (`5` books) | `sysprog` (`9`), `storage` (`10`), `dataeng` (`9`), `devtools` (`9`), `swe` (`9`) | 46 | **DONE** | Milestone R1 Verified & Deployed |
| **R2** | Core Systems & Networks (`6` books) | `os` (`12`), `arch` (`13`), `conc` (`10`), `parallel` (`10`), `net` (`10`), `dist` (`10`) | 65 | **DONE** | Milestone R2 (`os/04` < `500 kB`) |
| **R3** | Data, Arch & Software Quality (`7` books) | `db` (`12`), `ir` (`9`), `sysdesign` (`10`), `cloud` (`10`), `testing` (`7`), `perf` (`7`), `webdev` (`8`) | 63 | **DONE** | Milestone R3 Verified & Deployed |
| **R4** | Security, PL, AI & Quantum (`7` books) | `crypto` (`12`), `sec` (`12`), `compilers` (`11`), `plsem` (`8`), `ml` (`14`), `deeplearning` (`16`), `quantum` (`10`) | 83 | **DONE** | 54/54 Ship (Disk Complete) |
| **R5** | Math & Algo Theory (`8` books) | `discrete` (`9`), `linalg` (`8`), `probstat` (`9`), `optim` (`9`), `infotheory` (`8`), `ds` (`12`), `algo` (`15`), `formal` (`8`) | 78 | **DONE** | 54/54 Ship (Disk Complete) |

---

## Part 2 — Remaining 21 Tier-2 Books: Self-Contained Authoring Waves (`All 54 / 54 Active · 526 Chapters · 0 Planned`)

All remaining Tier-2 books are authored **self-contained from day 1** matching the unconstrained chapter scopes in [CURRICULUM_MISSING_CHAPTERS_AUDIT.md](CURRICULUM_MISSING_CHAPTERS_AUDIT.md):

| Wave | Books Included | Chapters | Status |
|---|---|---:|---|
| **F3** | **Artificial Intelligence** (`11`), **Natural Language Processing** (`10`), **Computer Vision** (`11`) *(completes Area 09 -> **36 Active · 367 Chapters · 18 Planned**)* | 32 | **DONE** |
| **F4** | **Data Science** (`8`), **Data Visualization** (`7`), **Ethics and Privacy** (`10`) | 25 | **DONE** |
| **F5** | **Calculus** (`8`), **Numerical Computing** (`8`), **Theory of Computation** (`8`) | 24 | **DONE** |
| **F6** | **Computational Geometry** (`8`), **Programming Fundamentals** (`8`), **Functional Programming** (`9`) | 25 | **DONE** |
| **F7** | **Object-Oriented Design** (`8`), **Digital Logic** (`9`), **Blockchain Systems** (`10`) | 27 | **DONE** |
| **F8** | **Human–Computer Interaction** (`8`), **Mobile Development** (`8`), **Signal Processing** (`10`) | 26 | **DONE** |
| **F9** | **Computer Graphics** (`11`), **Embedded Systems** (`10`), **Robotics** (`11`) | 32 | **DONE** |

---

## Part 3 — Cover-to-Cover Narrative Textbook Remediation (`N1–N8` Across All 54 Books)

> **Quantitative Narrative Gate (`scratch/audit_narrative_quality.mjs`):** Every handbook must read **cover-to-cover** like a cohesive textbook (*OSTEP* / *DDIA* / *Crafting Interpreters*) — explicit chapter transitions, concrete problem statements, full inline context, and flowing prose walkthroughs (`notes`):
> - **`avgWords >= 95`** prose words/slide in `notes` (2–4 connected paragraphs per teaching slide, zero bullet-only stubs)
> - **`tersePct <= 15%`**
> - **`coldOpenSections <= 1`** (every section opens with narrative bridge + problem framing + inline context)
> - **`thinSections === 0`** (`>= 3` slides on every foundational concept/mechanism section)

| Wave | Books Included | Status |
|---|---|---|
| **N1** | `ai`, `nlp`, `cv`, `datascience`, `dataviz`, `ethics` | Queued (after `F6–F9` & `54/54` ship) |
| **N2** | `calculus`, `numcomp`, `toc`, `compgeom`, `progfund`, `fp` | Queued |
| **N3** | `ood`, `dlogic`, `blockchain`, `hci`, `mobile`, `dsp` | Queued |
| **N4** | `graphics`, `embedded`, `robotics`, `sysprog`, `storage`, `dataeng` | Queued |
| **N5** | `os` *(keep `04-virtual-memory` `< 485 kB`)*, `arch`, `conc`, `parallel`, `net`, `dist` | Queued |
| **N6** | `db`, `ir`, `sysdesign`, `cloud`, `devtools`, `swe`, `webdev`, `testing` | Queued |
| **N7** | `compilers`, `plsem`, `ml`, `deeplearning`, `quantum`, `crypto` *(skip books already passing gate)* | Queued |
| **N8** | `algo`, `ds`, `formal`, `linalg`, `probstat`, `infotheory`, + any remaining book below gate (`discrete`, `optim`, `perf`, `sec`) | Queued |
