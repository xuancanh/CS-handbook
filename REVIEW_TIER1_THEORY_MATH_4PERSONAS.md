# 4-Persona Independent Audit — Tier-1 Theory & Math Existing Chapters (`formal/01..03`, `plsem/01..03`, `quantum/01..04`, `linalg/01..04`, `probstat/01..05`, `optim/01..03`, `infotheory/01..03`)

> Generated independently per `REVIEW_GUIDANCE.md` (6-Stage Full-Spectrum Mandate).

---

## Persona 1 — Tenured CS Professor / PhD PC Chair

# Persona 1 — Tenured CS Professor / PhD PC Chair Audit
**Target Group:** Tier-1 Theory & Math Existing Wired Chapters  
(`formal/01..03`, `plsem/01..03`, `quantum/01..04`, `linalg/01..04`, `probstat/01..05`, `optim/01..03`, `infotheory/01..03`)  
**Rubric:** `REVIEW_GUIDANCE.md §2` & `REQUIREMENTS.md` (6-Stage Full-Spectrum Coverage, `5–7 ch` math/theory floor, Anti-Compression, Formal Rigor, Lower Bounds/Impossibility Results, Landmark + Modern Research Lineage, Principle vs. Implementation Separation)

---

## Executive Summary & Program-Wide Verdict

| Subject | Wired Ch | Blueprint / Index Alignment | Overall PhD Qual Grade | Systemic Failure Mode |
|---|---:|---|---|---|
| **Formal Methods (`formal/01..03`)** | 3 | `src/content/formal/index.ts` & `curriculum/formal-methods.md` wire `01..03` only (`04..05` exist on disk unwired) | **B+** | **Bottom-Missing** (no FOL/propositional deduction, structural induction, or Knaster–Tarski fixed points) & **3-ch stub** |
| **PL Semantics (`plsem/01..03`)** | 3 | `src/content/plsem/index.ts` & `curriculum/programming-language-semantics.md` wire `01..03` only (`04..05` exist on disk unwired) | **A-** | **Bottom-Missing** (no BNF/SOS derivation trees/capture-avoiding induction Ch) & **Top-Missing** (effects/gradual typing/System Fω unwired) |
| **Quantum Computing (`quantum/01..04`)** | 4 | `src/content/quantum/index.ts` & `curriculum/quantum-computing.md` wire `01..04` (`05..06` exist on disk unwired) | **A-** | **Bottom-Missing** (complex vector spaces/Hermitian spectral basics assumed cold) & **Top-Missing** (NISQ/VQE/QAOA, QMA/BQP complexity, Holevo bound) |
| **Linear Algebra (`linalg/01..04`)** | 4 | `src/content/linalg/index.ts` & `curriculum/linear-algebra.md` wire `01..04` (`05..06` exist on disk unwired) | **A-** | **Bottom-Missing / Middle-Compressed** (determinants/Cramer/change-of-basis skipped) & **Top-Missing** (matrix calculus, Kronecker, CG/GMRES/Lanczos) |
| **Probability & Statistics (`probstat/01..05`)** | 5 | `src/content/probstat/index.ts` & `curriculum/probability-and-statistics.md` wire `01..05` (meets `5–7` floor) | **A-** | **Middle-Compressed / Top-Missing** (continuous PDFs/CDFs/Jacobians compressed; no MCMC/Gibbs/VI, Bootstrap, or Causal Do-Calculus) |
| **Optimization (`optim/01..03`)** | 3 | `src/content/optim/index.ts` & `curriculum/optimization.md` wire `01..03` only | **B+** | **3-ch stub**; **Top-Missing** (non-convex landscape/PL-condition/saddle escape, ADMM/Frank-Wolfe, SDP/SOCP, CG/Newton self-concordance) |
| **Information Theory (`infotheory/01..03`)** | 3 | `src/content/infotheory/index.ts` & `curriculum/information-theory.md` wire `01..03` only | **B+** | **3-ch stub**; **Middle-Compressed / Top-Missing** (no Differential Entropy/Gaussian converse, Rate-Distortion, Polar Codes, Network IT, or Kolmogorov/MDL) |

### Program-Wide Engine & Verification Gate Check (All 25 Wired Chapters)
- **`fragments: N` vs. `<Fragment>` count:** **PASS (0 mismatches).** (Note: `src/content/infotheory/03-channel-capacity-fec-ldpc/errorCorrectionAndModernFec.tsx` uses a `BitField` segment `id: 'd4'`, not a slide.)
- **`<Fragment>` inside `notes`:** **PASS (0 violations).**
- **`<Callout kind>` restriction:** **PASS (0 invalid kinds)** across all 25 chapters.
- **`<Derivation revealAllByDefault={false}>`:** **PASS (100% compliant)** across all `<Derivation>` instances.
- **`CustomLab` `useSlidePlayback().reducedMotion` & POE stem above `Predict:`:** **PASS (25/25 labs compliant).**
- **Fabricated / Inaccurate Citations Found (P0):** **5 verified citation inaccuracies** across `plsem/03`, `probstat/05`, `infotheory/02`, and `infotheory/03` (detailed below).

---

## 1. Cross-Subject P0 Must-Fix Findings (Citations & Formal Rigor Bugs)

### P0-1 · Author / Title / Venue Citation Inaccuracies (5 Verified Errors)
1. **`src/content/plsem/03-dispatch-ownership-borrows/ownershipLifetimesAndBorrows.tsx` (slide `tree-borrows-evolution`):**
   - Cites `Villani, N., Hostettler, J., Dreyer, D. & Jung, R. (2025): Tree Borrows [ACM PLDI (PACMPL 9)]`.
   - **Fix:** Second author's surname is **`Hostert, J.`** (Johannes Hostert), not `Hostettler, J.`.
2. **`src/content/probstat/05-statistical-inference-ab-testing/multipleComparisonsSequentialAndAbPitfalls.tsx` (slide `sota-always-valid-switchbacks-bandits`):**
   - Cites `I. Bojinov, D. Simchi-Levi & J. Wu (2023): Design and Analysis of Switchback Experiments [Management Science, 69(7): 3759–3777]`.
   - **Fix:** Third author is **`J. Zhao`** (Jinglong Zhao), not `J. Wu`.
3. **`src/content/probstat/05-statistical-inference-ab-testing/multipleComparisonsSequentialAndAbPitfalls.tsx` (slide `production-ab-pitfalls-srm-simpson-interference`):**
   - Cites `A. Fabijan, J. Gupchup, S. Gupta, J. Omhover, W. Qin & P. Vermeer (2019): Diagnosing Sample Ratio Mismatch in Online Controlled Experiments... [ACM KDD]`.
   - **Fix:** Author list is **`A. Fabijan, J. Gupchup, S. Gupta, J. Omhover, W. Qin, L. Vermeer & P. Dmitriev (2019)`** (Lukas Vermeer, not `P. Vermeer`, and Pavel Dmitriev was dropped).
4. **`src/content/infotheory/02-source-coding-huffman-ans/arithmeticCodingAndAns.tsx` (slide `entropy-coder-tradeoff-sota`):**
   - Cites `Duda, J., Tahboub, K., Gadgil, N. J., & Delp, E. J. (2015): The Use of Asymmetric Numeral Systems (ANS) in Image & Data Compression [Picture Coding Symposium (PCS)]`.
   - **Fix:** Actual PCS 2015 paper title is **`The Use of Asymmetric Numeral Systems as an Accurate Replacement for Huffman Coding`**.
5. **`src/content/infotheory/03-channel-capacity-fec-ldpc/errorCorrectionAndModernFec.tsx` (slide `reed-solomon-mds-erasure`):**
   - Cites `Muralidhar, S. et al. (2014): Erasure Coding in Windows Azure Storage / Facebook f4 [OSDI 2014 (Facebook f4) / USENIX ATC 2012]`.
   - **Fix:** Conflates two distinct papers. Split into `Muralidhar, S. et al. (2014): f4: Facebook's Warm BLOB Storage System [USENIX OSDI 2014]` and `Huang, C. et al. (2012): Erasure Coding in Windows Azure Storage [USENIX ATC 2012]` (already cited on `production-fec-stack-sota`).

### P0-2 · Formal Complexity & Hypothesis Errors
1. **`src/content/formal/03-smt-z3-inductive-proofs/satCdclAndSmtTheories.tsx` (slide `smt-core-theories`):**
   - `MetricChart` labels `QF_BV (32/64-bit Words)` as **`NEXPTIME (bit-width)`**. For fixed bit-widths (32/64-bit) or unary-encoded widths, `QF_BV` is **NP-complete**; `NEXPTIME`-completeness only holds when bit-widths are encoded in **binary** in the input formula (Kovásznai, Fröhlich & Biere). Also distinguish the `QF_LRA` *decision problem* ($\in \mathsf{P}$ via Ellipsoid/IPM) from the *Simplex algorithm* (worst-case exponential, typical polynomial).
2. **`src/content/formal/03-smt-z3-inductive-proofs/satCdclAndSmtTheories.tsx` (slide `dpll-t-architecture`):**
   - Nelson–Oppen theory combination omits its two mandatory soundness/completeness hypotheses: **(a) stably infinite** theories (explaining why finite-domain `QF_BV` requires polite/shiny extensions) and **(b) convexity** (explaining why non-convex theories like `QF_LIA`/`Arrays` must exchange disjunctions of equalities / case-split).

---

## 2. Subject-by-Subject PhD Qual Audit

### A. Formal Methods (`src/content/formal/01..03`) — Grade: **B+**
- **Strengths:**
  - Crisp formalization of Alpern–Schneider topological safety/liveness decomposition (`01-temporal-logic-tla-plus/transitionSystemsAndTemporalLogics.tsx::safety-vs-liveness-alpern-schneider`), Lamport's stuttering brackets `[Next]_vars` vs. `<A>_vars` (`01-.../tlaPlusAndDistributedVerification.tsx::stuttering-invariance-and-refinement`), Kodkod Boolean-matrix unrolling & lex-leader symmetry breaking (`02-alloy-model-checking/relationalLogicAndAlloy.tsx::kodkod-cnf-compilation`, `kodkod-symmetry-breaking`), IC3/PDR relative inductiveness (`02-.../modelCheckingEnginesAndPdr.tsx::bmc-vs-ic3-pdr`), CDCL 1-UIP/2WL (`03-smt-z3-inductive-proofs/satCdclAndSmtTheories.tsx::cdcl-implication-graph-1uip`), and Crash Hoare Logic (`03-.../hoareLogicAndInductiveVerification.tsx::crash-hoare-logic-fscq`) with strong landmark-to-SOTA lineage (Pnueli 1977, Clarke–Emerson 1981, Bryant 1986, Bradley 2011, Konnov et al. 2019, Rungta CAV 2022).
- **Verified Gaps:**
  - **P0 (Stub Budget / Bottom-Missing):** Only 3 chapters wired in `src/content/formal/index.ts` and `curriculum/formal-methods.md` (`04-logic-proofs-transition-basics` and `05-tla-alloy-production-case-studies` exist on disk unwired). Under `REQUIREMENTS.md §2`, Formal Methods needs **5 chapters**. Ch 1 currently assumes propositional/FOL syntax vs. semantics ($\models$ vs. $\vdash$), quantifier alternation, structural induction, and inductive-invariant strengthening cold.
  - **P1 (Formal Rigor & Missing Theorems):**
    - `01-.../transitionSystemsAndTemporalLogics.tsx` (`why-formal-state-transition-systems`, `ctl-branching-time-path-quantifiers`): state the **total/serial transition relation** hypothesis ($\forall s \in S, \exists s' \in S: (s, s') \in R$) for $\omega$-trace Kripke structures; explicitly present **Knaster–Tarski fixed-point semantics** for CTL (`EF`, `AG`, `AF`) and Büchi automaton emptiness / $\omega$-regularity for LTL.
    - `02-.../relationalLogicAndAlloy.tsx` (`small-scope-hypothesis`): elevate **Church's Undecidability of FOL** and **Trakhtenbrot's Theorem** (finite satisfiability is co-r.e. / undecidable) from a passing `notes` sentence onto the canonical impossibility boundary explaining *why* Alloy scopes cannot decide unbounded correctness.
    - `03-.../satCdclAndSmtTheories.tsx`: fix `QF_BV` complexity label (`smt-core-theories`) and add Nelson–Oppen stably-infinite + convex hypotheses (`dpll-t-architecture`); add **Cook–Levin** (NP-completeness of SAT) explicitly on `sat-cnf-and-dpll`.
    - `03-.../hoareLogicAndInductiveVerification.tsx` (`hoare-logic-axioms`, `loop-invariant-induction-cut`): state **Cook's Relative Completeness Theorem (1978)** (soundness vs. expressiveness of assertions) and **Rice's Theorem** on undecidability of non-trivial semantic properties / automated invariant synthesis.
    - **Top-Missing:** Missing **Separation Logic** (Reynolds/O'Hearn frame rule `{P} c {Q} ⇒ {P * R} c {Q * R}`), **Interactive Theorem Proving / Dependent Types** (Lean 4 / Rocq / Isabelle, Curry–Howard), and **Craig Interpolation / SyGuS**.
- **Exact Remediation Locations:**
  - `src/content/formal/index.ts`, `curriculum/formal-methods.md` (wire foundations + production case-studies + Separation Logic / ITP to reach `5–6 ch`).
  - `src/content/formal/01-temporal-logic-tla-plus/transitionSystemsAndTemporalLogics.tsx` (`why-formal-state-transition-systems`, `ctl-branching-time-path-quantifiers`).
  - `src/content/formal/03-smt-z3-inductive-proofs/satCdclAndSmtTheories.tsx` (`sat-cnf-and-dpll`, `dpll-t-architecture`, `smt-core-theories`).
  - `src/content/formal/03-smt-z3-inductive-proofs/hoareLogicAndInductiveVerification.tsx` (`hoare-logic-axioms`, `loop-invariant-induction-cut`).

---

### B. Programming Language Semantics (`src/content/plsem/01..03`) — Grade: **A-**
- **Strengths:**
  - Exceptional academic rigor and landmark-to-2025 lineage across all 3 wired chapters: Plotkin SOS (1981), Kahn Natural Semantics (1987), Wright–Felleisen Syntactic Type Soundness (1994), Church–Rosser (1936), Shao–Appel closures (1994), Steele PTC (1977), Reynolds parametricity (1983), Wadler Theorems for Free (1989), Damas–Milner (1982), Wells System F undecidability (1999), Girard Linear Logic (1987), RustBelt (POPL 2018), Oxide (2019), Stacked Borrows (POPL 2020), and Tree Borrows (PLDI 2025).
  - Clean separation of universal principles (e.g., Gentzen substructural rules, contravariant/covariant subtyping, Robinson MGU) from concrete runtime ABIs (`Lua 5.0` upvalues, C++ `vptr` vs. Rust `dyn Trait` fat pointers, Miri).
- **Verified Gaps:**
  - **P0 (Citation Fix):** Fix `Hostettler, J.` → `Hostert, J.` in `03-dispatch-ownership-borrows/ownershipLifetimesAndBorrows.tsx::tree-borrows-evolution`.
  - **P0 (Stub Budget / Bottom-Missing & Top-Missing):** Only 3 chapters wired in `src/content/plsem/index.ts` and `curriculum/programming-language-semantics.md` (`04-bnf-syntax-substitution-basics` and `05-effects-gradual-typing-coroutines` exist on disk unwired). Ch 1 opens directly with SOS inference rules and $\lambda$-calculus assuming BNF grammars, inductive inference judgments, and De Bruijn indices (`01-.../operationalSemanticsLambda.tsx`).
  - **P1 (Missing Theorems / Formalisms):**
    - `01-operational-semantics-closures/operationalSemanticsLambda.tsx`: mentions `Church–Rosser Confluence` in `terms` (`lambda-calculus-substitution-evaluation`), yet lacks a formal slide/derivation proving or stating the **Church–Rosser Diamond Property**, **Standardization Theorem**, and **Fixed-Point Combinator ($Y$ / $Z$)** + **Turing Completeness / Halting Undecidability** of untyped $\lambda$-calculus.
    - `02-type-systems-hindley-milner/typeSoundnessAndSubtyping.tsx` & `polymorphismAndHindleyMilner.tsx`: add **Curry–Howard Isomorphism** (Simply Typed $\lambda$-Calculus $\leftrightarrow$ Intuitionistic Propositional Logic, Strong Normalization via Tait's logical relations) and **Mairson's (1990) DEXPTIME-completeness** theorem on-canvas (currently buried in a `<Callout>` in `notes` on `robinson-unification-occurs-check`).
    - **Top-Missing:** **Denotational Semantics & Domain Theory (Scott CPOs / Kleene Fixed-Point)**, **Algebraic Effects & Handlers** (Plotkin & Pretnar), **Gradual Typing & Blame Calculus** (Siek & Taha; Wadler & Findler), and **Session Types / Dependent Types**.
- **Exact Remediation Locations:**
  - `src/content/plsem/index.ts`, `curriculum/programming-language-semantics.md` (expand/wire to 5–6 chapters).
  - `src/content/plsem/01-operational-semantics-closures/operationalSemanticsLambda.tsx` (add Church–Rosser & Fixed-Point Combinator formal slide).
  - `src/content/plsem/02-type-systems-hindley-milner/typeSoundnessAndSubtyping.tsx` (Curry–Howard & Strong Normalization).
  - `src/content/plsem/03-dispatch-ownership-borrows/ownershipLifetimesAndBorrows.tsx` (`tree-borrows-evolution` citation fix).

---

### C. Quantum Computing (`src/content/quantum/01..04`) — Grade: **A-**
- **Strengths:**
  - Deep, non-hand-wavy linear-algebraic treatment: Dirac ket/bra completeness, Bloch half-angle $(\theta/2)$ derivation (`01-qubits-bloch-clifford-gates/qubitsAndBlochSphere.tsx`), Gottesman–Knill stabilizer theorem & Solovay–Kitaev (`01-.../unitaryGatesAndCliffordT.tsx`), No-Cloning proof & Reduced Density Matrix proof of No-FTL Signaling (`02-entanglement-teleportation-grover/entanglementAndTeleportation.tsx`), Grover reflection plane + BBBV $\Omega(\sqrt{N})$ lower bound (`02-.../phaseKickbackAndGroverSearch.tsx`), QFT product factorization + QPE + Shor + Legendre continued fractions (`03-qft-phase-estimation-shor/`), Kraus operators, Surface Codes, Threshold Theorem, Eastin–Knill no-go, qLDPC (Bravyi et al., Nature 2024), and Google Willow (Nature 2025) (`04-noise-surface-codes-qldpc/`).
- **Verified Gaps:**
  - **P1 (Chapter Budget / Bottom-Missing & Top-Missing):** Only 4 chapters wired in `src/content/quantum/index.ts` and `curriculum/quantum-computing.md` (`05-complex-linalg-tensor-basics`, `06-nisq-vqe-qaoa-hardware-modalities` exist on disk unwired), falling short of the `5–7 ch` floor.
    - **Bottom-Missing:** Ch 1 (`qubitsAndBlochSphere.tsx`) opens straight into $\mathbb{C}^2$ Hilbert spaces, Hermitian observables, and $U^\dagger U = I$ without a primer on complex inner products, tensor-product Kronecker algebra, and spectral decomposition of Pauli matrices.
    - **Top-Missing / Missing Quantum Complexity & Information Bounds:** Missing **Holevo's Bound** ($\chi \le n$ bits extractable from $n$ qubits), **Quantum Complexity Classes (`BQP`, `QMA`, `QCMA`, Raz–Tal 2019 oracle separation $\mathsf{BQP} \not\subseteq \mathsf{PH}$)**, **Bell / CHSH Inequality violation** ($2\sqrt{2}$ Tsirelson bound vs. classical local hidden-variable $2$), **Variational Quantum Algorithms (VQE/QAOA) & Barren Plateaus**, **QSVT / Quantum Signal Processing**, and **Hardware Modalities** (superconducting transmons vs. trapped ions vs. neutral atoms).
  - **P1 (Formal Rigor):**
    - `04-noise-surface-codes-qldpc/decoherenceAndEarlyQec.tsx`: explicitly state the **Knill–Laflamme QEC conditions** ($\langle \psi_i | E_a^\dagger E_b | \psi_j \rangle = C_{ab} \delta_{ij}$) as the universal theorem governing *when* a subspace code can correct an error set $\{E_a\}$, rather than jumping straight from 3-qubit bit-flip to Shor's 9-qubit code.
- **Exact Remediation Locations:**
  - `src/content/quantum/index.ts`, `curriculum/quantum-computing.md` (expand/wire to 6 chapters).
  - `src/content/quantum/02-entanglement-teleportation-grover/entanglementAndTeleportation.tsx` (add CHSH Bell Inequality & Holevo Bound).
  - `src/content/quantum/04-noise-surface-codes-qldpc/decoherenceAndEarlyQec.tsx` (add Knill–Laflamme QEC conditions).

---

### D. Linear Algebra (`src/content/linalg/01..04`) — Grade: **A-**
- **Strengths:**
  - Follows Strang's Four Views & Four Fundamental Subspaces + Axler's basis invariance + Trefethen–Bau's numerical stability seamlessly (`01-vector-spaces-linear-maps/` through `04-svd-low-rank-lora-conditioning/`).
  - Standout numerical rigor: `PA = LU` partial pivoting growth factor (`01-.../eliminationSubspacesAndRank.tsx`), CGS $\kappa^2\epsilon$ vs. MGS $\kappa\epsilon$ vs. Householder QR $\epsilon$ orthogonality loss (`02-orthogonality-gram-schmidt-qr/gramSchmidtQrLeastSquares.tsx`), Läuchli matrix $\kappa(A)^2$ conditioning cliff, Spectral Theorem proof (`03-eigenvalues-spectral-psd/spectralTheoremPsdAndMarkov.tsx`), Courant–Fischer Min-Max, Perron–Frobenius, Eckart–Young–Mirsky theorem, and LoRA/DeepSeek MLA (`04-svd-low-rank-lora-conditioning/`).
- **Verified Gaps:**
  - **P1 (Chapter Budget / Bottom-Missing & Top-Missing):** Only 4 chapters wired in `src/content/linalg/index.ts` and `curriculum/linear-algebra.md` (`05-linear-systems-gaussian-determinants` and `06-matrix-calculus-kronecker-iterative` exist on disk unwired), falling short of the `5–7 ch` floor.
    - **Bottom-Missing:** Skips concrete **Linear Systems solving before matrix factorizations**, **Determinants ($\det$, multilinear alternating form, geometric volume, $\det(AB)=\det A \det B$, Laplace expansion, Cramer's rule)**, and **Abstract Linear Transformations & Change-of-Basis Matrices ($[T]_\mathcal{B}' = P^{-1}[T]_\mathcal{B}P$)** (only jumping straight to similarity on `diagonalization-similarity-matrix-powers`).
    - **Top-Missing:** Completely missing **Matrix Calculus** (Jacobians, Hessians, chain rule, Vector-Jacobian Products / reverse-mode AD), **Kronecker & Khatri–Rao Products** ($\text{vec}(AXB) = (B^T \otimes A)\text{vec}(X)$), **Iterative Linear Solvers** (Conjugate Gradient, GMRES, Arnoldi/Lanczos Krylov subspaces, preconditioning), and **Randomized Numerical Linear Algebra** (beyond a single mention of Halko–Martinsson–Tropp 2011).
  - **P1 (Formal Rigor):**
    - `02-orthogonality-gram-schmidt-qr/gramSchmidtQrLeastSquares.tsx::least-squares-normal-eq-vs-qr`: explicitly state the **full column rank** hypothesis ($\operatorname{rank}(A) = n$) required for $A^T A$ invertibility and uniqueness of $\hat{x}$, and contrast with the minimum-norm pseudoinverse $A^+ b$ when rank-deficient.
    - `03-eigenvalues-spectral-psd/eigenvaluesAndDiagonalization.tsx`: include **Schur Decomposition** ($A = Q T Q^*$, always exists for every square matrix even when non-diagonalizable!) and **Jordan Canonical Form** structure/instability cleanly alongside defective shears.
- **Exact Remediation Locations:**
  - `src/content/linalg/index.ts`, `curriculum/linear-algebra.md` (wire/expand to 6 chapters).
  - `src/content/linalg/02-orthogonality-gram-schmidt-qr/gramSchmidtQrLeastSquares.tsx` (`least-squares-normal-eq-vs-qr` rank hypothesis).
  - `src/content/linalg/03-eigenvalues-spectral-psd/eigenvaluesAndDiagonalization.tsx` (Schur decomposition).

---

### E. Probability & Statistics (`src/content/probstat/01..05`) — Grade: **A-**
- **Strengths:**
  - Meets the `5–7` chapter floor (`01..05`) with outstanding depth on Kolmogorov axioms, fork vs. collider conditional independence (`01-probability-conditioning-bayes/`), Pareto infinite variance & Dean–Barroso Tail at Scale (`02-distributions-heavy-tails/`), Markov/Chebyshev/MGF/Chernoff/Hoeffding + Count-Min Sketch + Bernstein/Median-of-Means (`03-concentration-inequalities/`), Ergodicity, spectral gap $1 - \lambda_2$, $M/M/1$, $M/G/1$ Pollaczek–Khinchine, Kingman $G/G/1$, SRPT, Power-of-2 Choices (`04-markov-chains-queueing-theory/`), and MLE/MAP, CUPED, BH FDR, mSPRT / Ville's inequality, Howard–Ramdas confidence sequences, SRM, and switchbacks (`05-statistical-inference-ab-testing/`).
- **Verified Gaps:**
  - **P0 (Citation Fixes):** Fix `J. Wu` → `J. Zhao` (`sota-always-valid-switchbacks-bandits`) and `P. Vermeer` → `L. Vermeer & P. Dmitriev` (`production-ab-pitfalls-srm-simpson-interference`) in `05-statistical-inference-ab-testing/multipleComparisonsSequentialAndAbPitfalls.tsx`.
  - **P1 (Middle-Compressed / Missing Core Pillars):**
    - **Continuous Distributions, PDFs/CDFs & Change of Variables:** `02-distributions-heavy-tails/discreteAndArrivalDistributions.tsx` jumps directly from discrete Binomial/Geometric/Poisson to Exponential and Gaussian without a formal treatment of **Cumulative Distribution Functions (CDFs)**, **Radon–Nikodym / PDF density vs. probability**, **Change of Variables / Jacobian determinant** ($f_Y(y) = f_X(g^{-1}(y)) |\det J|$ — essential for normalizing flows & Box–Muller), and **Joint/Conditional Continuous Densities**.
    - **Strong Law of Large Numbers (SLLN) & Borel–Cantelli Lemmas:** `03-concentration-inequalities/markovChebyshevAndMgf.tsx` proves WLLN via Chebyshev, but omits **Borel–Cantelli I & II** and **SLLN (almost sure convergence)** vs. convergence in probability vs. convergence in distribution (CLT), plus **Cramér–Rao Lower Bound** & **Fisher Information** in Ch 5 (`mleMapAndHypothesisTesting.tsx`)!
    - **Top-Missing (Ch 6–7 expansion flagged in `REQUIREMENTS.md §5`):** Missing **Bayesian Conjugate Inference & MCMC** (Metropolis–Hastings, Gibbs, HMC/NUTS, Variational Inference ELBO), **Resampling & Nonparametrics** (Bootstrap, Permutation tests, Empirical CDF / Dvoretzky–Kiefer–Wolfowitz bound), and **Causal Inference & Adaptive Experimentation** (Potential Outcomes, Do-Calculus, Instrumental Variables, Multi-Armed Bandits / UCB / Thompson Sampling).
  - **P1 (Model Hypotheses):**
    - `02-.../discreteAndArrivalDistributions.tsx::central-limit-theorem-and-limits`: state **Lindeberg–Lévy i.i.d. finite variance ($\sigma^2 < \infty$)** and **Berry–Esseen $O(1/\sqrt{n})$ convergence-rate bound** (explicitly connecting skewness / third moment $\mathbb{E}[|X|^3]$ to CLT breakdown in skewed latency data).
- **Exact Remediation Locations:**
  - `src/content/probstat/05-statistical-inference-ab-testing/multipleComparisonsSequentialAndAbPitfalls.tsx` (2 citation fixes).
  - `src/content/probstat/02-distributions-heavy-tails/discreteAndArrivalDistributions.tsx` (Continuous PDF/CDF/Jacobian & Berry–Esseen).
  - `src/content/probstat/03-concentration-inequalities/markovChebyshevAndMgf.tsx` (Borel–Cantelli & SLLN vs. WLLN).
  - `src/content/probstat/05-statistical-inference-ab-testing/mleMapAndHypothesisTesting.tsx` (Fisher Information & Cramér–Rao lower bound).
  - `curriculum/probability-and-statistics.md` & `src/content/probstat/index.ts` (plan Ch 6 Bayesian/MCMC/Bootstrap & Ch 7 Causal Inference/Bandits).

---

### F. Optimization (`src/content/optim/01..03`) — Grade: **B+**
- **Strengths:**
  - Rigorous Boyd–Vandenberghe + Nesterov + Rockafellar foundation: affine/convex/cone hierarchy, Separating Hyperplane Theorem, Log-Sum-Exp Hessian proof (`01-convexity-subgradients-projection/convexSetsAndFunctions.tsx`), subgradients & proximal/water-filling simplex projection (`01-.../subgradientsAndProximalOperators.tsx`), LP/Simplex/Bland's rule/IPM central path + Klee–Minty/Smoothed Analysis (`02-linear-integer-programming/linearProgrammingAndSolvers.tsx`), TUM Cramer's rule proof & Gomory cuts (`02-.../integerProgrammingAndScheduling.tsx`), Lagrangian concavity & weak duality, Slater's condition + zero-gap failure counterexample, KKT, GD $O(\kappa)$ vs. NAG $O(\sqrt{\kappa})$ + Nesterov $\Omega(\sqrt{\kappa}\log(1/\varepsilon))$ lower bound, AdamW, Muon, and L-BFGS (`03-duality-kkt-first-order-methods/`).
- **Verified Gaps:**
  - **P0 (Stub Budget):** Only **3 chapters** wired in `src/content/optim/index.ts` and `curriculum/optimization.md` (violates the `5–7 ch` floor).
  - **P1 (Formal Hypotheses & Rigor):**
    - `01-convexity-subgradients-projection/convexSetsAndFunctions.tsx`:
      - `epigraph-and-jensen`: state **$X \in \operatorname{dom} f$ a.s.** and integrability ($\mathbb{E}[|X|], \mathbb{E}[|f(X)|] < \infty$) for expectation Jensen's inequality.
      - `first-and-second-order-conditions`: state **openness of $\operatorname{dom} f$** (and $C^1 / C^2$ regularity) in the first- and second-order convexity characterizations.
    - `03-duality-kkt-first-order-methods/dualityAndKktOptimality.tsx::kkt-svm-and-constraint-qualification`: cleanly state **LICQ** (Linear Independence Constraint Qualification) and **MFCQ** alongside Slater's condition so students know *necessary* KKT conditions can fail even for smooth programs at degenerate boundaries (e.g., $x^3 \le 0$ or tangential constraints).
    - `03-.../firstOrderAndCurvatureMethods.tsx::gd-contraction-and-nesterov-acceleration`: add the explicit **unconstrained smooth convex** ($O(1/k)$ GD vs. $O(1/k^2)$ Nesterov) regime alongside the strongly convex ($\kappa$) regime, and clarify that the $\Omega(\sqrt{\kappa}\log(1/\varepsilon))$ lower bound requires **high dimension ($d \gg k$)** (Nemirovski–Yudin).
  - **P1 (Top-Missing — Ch 4–5 Needed):**
    - **Constrained & Composite Solvers:** **ADMM** (Alternating Direction Method of Multipliers), **Frank–Wolfe / Conditional Gradient** (projection-free nuclear-norm / simplex optimization), **FISTA**, and **Coordinate Descent**.
    - **Second-Order & Conic Optimization:** **Newton's Method with Damped/Pure Quadratic Convergence & Self-Concordance** (Nesterov–Nemirovskii), **Conjugate Gradient**, and **Second-Order Cone Programming (SOCP) / Semidefinite Programming (SDP)** relaxations (Goemans–Williamson MAX-CUT).
    - **Non-Convex Optimization:** **Polyak–Łojasiewicz (PL) Condition**, **Strict Saddle Escape (Ge et al., Jin et al.)**, and **Mirror Descent / Natural Gradient / Shampoo / Muon theory**.
- **Exact Remediation Locations:**
  - `src/content/optim/index.ts`, `curriculum/optimization.md` (expand from 3 → 5–6 chapters).
  - `src/content/optim/01-convexity-subgradients-projection/convexSetsAndFunctions.tsx` (`epigraph-and-jensen`, `first-and-second-order-conditions`).
  - `src/content/optim/03-duality-kkt-first-order-methods/dualityAndKktOptimality.tsx` (`kkt-svm-and-constraint-qualification`), `firstOrderAndCurvatureMethods.tsx` (`gd-contraction-and-nesterov-acceleration`).

---

### G. Information Theory (`src/content/infotheory/01..03`) — Grade: **B+**
- **Strengths:**
  - Crystal-clear derivations of Gibbs' inequality, Data Processing Inequality (DPI), Forward vs. Reverse KL + Log-Sum-Exp (`01-entropy-kl-mutual-information/`), Kraft–McMillan proof, Shannon Source Coding Theorem $H(X) \le \bar{L}^* < H(X)+1$, Canonical Huffman, Arithmetic/Range Coding, and exact `rANS` bijection + `zstd FSE` (`02-source-coding-huffman-ans/`), plus DMC BSC/BEC capacity, Fano's converse intuition, Nyquist ISI, Shannon–Hartley, Hamming $(7,4)$/SECDED, Reed–Solomon MDS, and LDPC Min-Sum BP (`03-channel-capacity-fec-ldpc/`).
- **Verified Gaps:**
  - **P0 (Citation Fixes):** Fix `Duda et al. (2015)` title in `02-source-coding-huffman-ans/arithmeticCodingAndAns.tsx::entropy-coder-tradeoff-sota` and split the conflated `Muralidhar (2014)` / `Huang (2012)` reference in `03-channel-capacity-fec-ldpc/errorCorrectionAndModernFec.tsx::reed-solomon-mds-erasure`.
  - **P0 (Stub Budget):** Only **3 chapters** wired in `src/content/infotheory/index.ts` and `curriculum/information-theory.md` (violates the `5–7 ch` floor).
  - **P1 (Formal Rigor & Missing Theorems):**
    - `01-entropy-kl-mutual-information/entropyAndJointChainRule.tsx`: state **Shannon's Uniqueness Axioms** (continuity, monotonicity for uniform $p$, branching/grouping axiom) and the $0 \log_2 0 := 0$ convention via $\lim_{p \to 0^+} p \log_2 p = 0$; include **Fano's Inequality** ($H(X|Y) \le H_2(P_e) + P_e \log_2(|\mathcal{X}| - 1)$) formally before Ch 3 uses "Fano's Converse" on `typical-sets-sphere-packing`!
    - `03-channel-capacity-fec-ldpc/noisyChannelsAndShannonLimit.tsx`: explicitly prove **Asymptotic Equipartition Property (AEP)** and **Joint Typicality** formally instead of jumping straight to "Typical Sets" on `typical-sets-sphere-packing`, and include the **$\text{SNR} \to \infty$ vs. Ultimate Shannon Limit ($E_b/N_0 \ge \ln 2 \approx -1.59\,\text{dB}$)** derivation on `shannon-hartley-awgn` / `bandwidth-vs-power-regimes`.
    - `03-channel-capacity-fec-ldpc/errorCorrectionAndModernFec.tsx`: state the **Hamming (Sphere-Packing) Upper Bound** and **Gilbert–Varshamov Lower Bound** alongside the Singleton Bound (`hamming-distance-sphere-packing`), and include **Polar Codes (Arıkan 2009)** (channel polarization, capacity-achieving proof, used in 5G NR control channels — currently mentioned only in a `3GPP` reference tag!).
  - **P1 (Top-Missing — Ch 4–5 Needed):**
    - **Continuous Differential Entropy & Rate-Distortion Theory:** Differential entropy $h(X)$ (non-invariance under scaling, maximum entropy Gaussian theorem), **Water-Filling over Parallel/MIMO/OFDM Gaussian Channels**, and **Shannon Rate-Distortion Function $R(D)$** (lossy compression, JPEG/AV1/neural codecs, Lloyd–Max quantization).
    - **Modern Channel Codes & Algorithmic Information Theory:** **Polar Codes & Fountain/LT/Raptor Codes**, **Network Information Theory** (Slepian–Wolf distributed compression, Multiple-Access Channel capacity region), and **Kolmogorov Complexity, Minimum Description Length (MDL), and Lempel–Ziv (`LZ77`/`LZ78`) universal coding** (achieving $H(X)$ without knowing source statistics!).
- **Exact Remediation Locations:**
  - `src/content/infotheory/index.ts`, `curriculum/information-theory.md` (expand from 3 → 5 chapters).
  - `src/content/infotheory/01-entropy-kl-mutual-information/entropyAndJointChainRule.tsx` & `klDivergenceAndMutualInfo.tsx` (Shannon uniqueness axioms + formal Fano's Inequality).
  - `src/content/infotheory/02-source-coding-huffman-ans/arithmeticCodingAndAns.tsx` (`entropy-coder-tradeoff-sota` citation fix + LZ77/universal coding bridge).
  - `src/content/infotheory/03-channel-capacity-fec-ldpc/noisyChannelsAndShannonLimit.tsx` (AEP & $-1.59\,\text{dB}$ limit) & `errorCorrectionAndModernFec.tsx` (citation split, Hamming/GV bounds, Polar codes).

---

## 3. Prioritized Action Plan (P0 / P1 / P2)

### P0 — Immediate Fixes (Zero-Cost Corrections Before Any Further Expansion)
1. Fix all **5 verified citation inaccuracies**:
   - `src/content/plsem/03-dispatch-ownership-borrows/ownershipLifetimesAndBorrows.tsx::tree-borrows-evolution` (`Hostettler` → `Hostert`)
   - `src/content/probstat/05-statistical-inference-ab-testing/multipleComparisonsSequentialAndAbPitfalls.tsx::sota-always-valid-switchbacks-bandits` (`J. Wu` → `J. Zhao`)
   - `src/content/probstat/05-statistical-inference-ab-testing/multipleComparisonsSequentialAndAbPitfalls.tsx::production-ab-pitfalls-srm-simpson-interference` (`P. Vermeer` → `L. Vermeer & P. Dmitriev`)
   - `src/content/infotheory/02-source-coding-huffman-ans/arithmeticCodingAndAns.tsx::entropy-coder-tradeoff-sota` (fix Duda et al. 2015 PCS paper title)
   - `src/content/infotheory/03-channel-capacity-fec-ldpc/errorCorrectionAndModernFec.tsx::reed-solomon-mds-erasure` (split `Muralidhar 2014` OSDI vs. `Huang 2012` USENIX ATC)
2. Fix the **`QF_BV` complexity class error** (`NEXPTIME` only for binary-encoded bit-widths; fixed 32/64-bit is `NP-complete`) and clarify `QF_LRA` ($\in \mathsf{P}$) vs. Simplex in `src/content/formal/03-smt-z3-inductive-proofs/satCdclAndSmtTheories.tsx::smt-core-theories`.

### P1 — High-Impact Academic & Structural Upgrades
1. **Eliminate all 3-ch and 4-ch stubs** (`formal`, `plsem`, `quantum`, `linalg`, `optim`, `infotheory`) by finalizing `curriculum/*.md` and wiring **5–6 chapters per subject** (auditing/wiring the already-staged `04/05/06` directories in `formal`, `plsem`, `quantum`, `linalg` and authoring missing foundations + frontier chapters in `optim` and `infotheory`).
2. **Patch omitted formal hypotheses & canonical theorems** in existing chapters:
   - `formal`: Kripke seriality & Knaster–Tarski (`formal/01`), Trakhtenbrot's theorem (`formal/02`), Cook–Levin + Nelson–Oppen stably-infinite/convex hypotheses (`formal/03`), Cook's Relative Completeness & Rice's theorem (`formal/03`).
   - `plsem`: Church–Rosser Diamond & $Y$-combinator (`plsem/01`), Curry–Howard & Strong Normalization (`plsem/02`).
   - `quantum`: CHSH Bell violation & Holevo bound (`quantum/02`), Knill–Laflamme QEC conditions (`quantum/04`).
   - `linalg`: Full-column-rank hypothesis in Normal Equations (`linalg/02`), Schur Decomposition (`linalg/03`).
   - `probstat`: Continuous PDF/CDF/Jacobian & Berry–Esseen $O(1/\sqrt{n})$ (`probstat/02`), Borel–Cantelli & SLLN (`probstat/03`), Fisher Information & Cramér–Rao bound (`probstat/05`).
   - `optim`: Domain/integrability hypotheses for Jensen & $C^1/C^2$ tests (`optim/01`), LICQ/MFCQ (`optim/03`), unconstrained $O(1/k)$ vs. $O(1/k^2)$ & Nemirovski–Yudin high-dim condition (`optim/03`).
   - `infotheory`: Shannon uniqueness axioms & Fano's Inequality (`infotheory/01`), AEP & $-1.59\,\text{dB}$ Shannon limit + Hamming/Gilbert–Varshamov bounds & Polar codes (`infotheory/03`).

### P2 — Research-Frontier & PhD Seminar Polish
1. Add dedicated frontier depth across the `5–7 ch` blueprints: Separation Logic & Lean 4/Rocq (`formal`), Algebraic Effects / Gradual Typing / Session Types (`plsem`), QSVT / BQP vs. PH / VQE Barren Plateaus (`quantum`), Matrix Calculus / Kronecker / Krylov Solvers (`linalg`), HMC/NUTS / Causal Do-Calculus / Bandits (`probstat`), ADMM / Frank–Wolfe / SDP / Non-Convex PL & Saddle Escape (`optim`), and Rate-Distortion / Water-Filling / Universal LZ / Kolmogorov–MDL (`infotheory`).
2. Promote key buried theoretical bounds (e.g., Mairson's DEXPTIME-completeness of ML typability in `plsem/02`, Nelson–Oppen constraints in `formal/03`) from `notes` `<Callout>` blocks onto main slide canvases for balanced Reference/Slide visibility.

---

## Persona 2 — Principal Engineer Consumer

# Persona 2 — Principal Engineer Consumer Audit: Tier-1 Theory & Math Existing Chapters

**Audit Scope:** All live wired chapters (`01..03` / `01..04` / `01..05`, 25 chapters, 50 deck `.tsx` files, 25 `labs/*.tsx` files, 7 `index.ts`, 7 `curriculum/*.md`) across:
- `src/content/formal/01..03`
- `src/content/plsem/01..03`
- `src/content/quantum/01..04`
- `src/content/linalg/01..04`
- `src/content/probstat/01..05`
- `src/content/optim/01..03`
- `src/content/infotheory/01..03`

*(Note: Unwired expansion directories `formal/04..05`, `plsem/04..05`, `quantum/05..06`, `linalg/05`, and `probstat/06..07` exist on disk but are NOT imported in `src/content/<subj>/index.ts` or `curriculum/*.md`, so live consumers currently experience the 3–5 chapter decks below.)*

---

## Overall Consumer Verdict & Grades

| Subject | Live Ch | Grade | 6-Stage Diagnosis (Bottom / Middle / Top) |
|---|---:|---|---|
| **Formal Methods (`formal/01..03`)** | 3 | **B-** | **Bottom-Missing + Top-Missing + P0 False Prereq:** Starts cold at `(S, I, N)` / LTL / CTL; Ch 2 claims CDCL as a prereq before Ch 3 teaches it; lacks Staff end-to-end case studies. |
| **PL Semantics (`plsem/01..03`)** | 3 | **B** | **Bottom-Missing + Top-Missing + Citation Typo:** Starts cold at SOS/Denotational/λ-trees; missing Effects, Gradual Typing & Coroutines; Tree Borrows author typo. |
| **Quantum Computing (`quantum/01..04`)** | 4 | **B** | **Bottom-Missing + Top-Missing + Jargon Leak:** Starts cold at $\mathbb{C}^2$ Dirac algebra; missing NISQ (`VQE`/`QAOA`) & Hardware Modalities; unexpanded `GHZ` leak. |
| **Linear Algebra (`linalg/01..04`)** | 4 | **B+** | **Bottom-Missing + Top-Missing + Forward Leaks:** Skips `Ax=b`/determinant basics; Ch 1/2 forward-leak `SVD`/`MLA`; missing Matrix Calculus & Sparse Iterative Solvers (`CG`/`GMRES`). |
| **Probability & Statistics (`probstat/01..05`)** | 5 | **B+** | **Bottom-Missing + Top-Missing:** Opens at measure-theoretic $(\Omega, \mathcal{F}, P)$ $\sigma$-algebras; missing Conjugate Bayes/MCMC/Bootstrap/Regression diagnostics. |
| **Optimization (`optim/01..03`)** | 3 | **B-** | **Bottom-Missing + Top-Missing + Forward Leaks:** Skips multivariable gradients/Hessians/line search; Ch 1 leaks `KKT` & `ELBO`; missing `SVRG`/Mirror Descent/Saddle escape. |
| **Information Theory (`infotheory/01..03`)** | 3 | **B** | **Bottom-Missing + Top-Missing + Citation Conflation:** Skips discrete entropy warmup; missing Rate–Distortion & Differential Entropy; conflated Azure/f4 citation + `LZ77` leak. |

**Group Grade: `B`** (Strong Stage 2–3 mechanisms, interactive POE labs, and 2024–2025 SOTA highlights like Tree Borrows, Google Willow QEC, qLDPC BB codes, DeepSeek MLA, Muon, and zstd FSE — held back systematically by **3–5 chapter stubs** with **Bottom-Missing** Chapter 1 ramps, **Top-Missing** capstones, and **verified forward jargon leaks**).

---

## Strengths (Verified Across All 50 Decks & 25 Labs)

1. **Structural Engine Hygiene Passed Automated Audit:**
   - **0** `fragments: N` vs. `<Fragment index={...}>` mismatches across all 50 deck files.
   - **0** `<Fragment>` tags inside `notes:`.
   - **60/60** `<Derivation>` components set `revealAllByDefault={false}`.
   - **0** invalid `<Callout kind>` values (all strictly `'invariant' | 'production' | 'pitfall' | 'research'`).
   - **25/25** `labs/*.tsx` files honor `useSlidePlayback().reducedMotion` and place an explicit POE question stem (`predictionQuestion` / `predictionPrompt` / `preset.question`) directly above `Predict:` buttons.
2. **High-Precision Reference Ergonomics & Executable Traces:**
   - Almost all domain acronyms are expanded inline on first appearance; `StateTrace`, `CodeWalkthrough`, and `notes` provide crisp invariants, Python/Rust/C/Z3 code, and production sizing rules (e.g., `probstat/05` `python-sequential-and-srm-audit` accurately derives and simulates Johari et al.'s `mSPRT` likelihood ratio and `df=1` $\chi^2$ SRM gate; `optim/03` `muon-orthogonalized-momentum-newton-schulz` accurately states Muon's quintic Newton–Schulz coefficients and hybrid Muon+AdamW usage; `quantum/04` `qldpc-constant-rate-overhead` and `surfaceCodesQldpcAndFtqc.tsx` accurately cite Google Quantum AI Nature 2025 Willow `Λ = 2.14` and Bravyi et al. Nature 2024 `[[144, 12, 12]]` Bivariate Bicycle codes).

---

## Verified Gaps & Remediation Locations

### P0 — Must-Fix (False Prerequisites, Forward Jargon Leaks, Citation Errors)

1. **False Prerequisite Claim & Forward `CDCL` Leak (`formal/02` → `formal/03`):**
   - **Location 1:** `src/content/formal/02-alloy-model-checking/modelCheckingEnginesAndPdr.tsx`, Section `2.2.2` (`symbolic-obdd-and-ic3-pdr`, line 617) declares `prerequisites: ['Section 2.1.2 (CNF and CDCL SAT solvers)']`.
   - **Location 2:** `src/content/formal/02-alloy-model-checking/relationalLogicAndAlloy.tsx`, Section `2.1.2` (`kodkod-cnf-compilation`, lines 604, 703, 724) only mentions `CDCL SAT solver (e.g., MiniSat, CaDiCaL)` in passing; DPLL, Boolean Constraint Propagation (BCP), implication graphs, and 1-UIP clause learning are **not taught until Chapter 3** (`src/content/formal/03-smt-z3-inductive-proofs/satCdclAndSmtTheories.tsx`, Section `3.1.1`).
   - **Location 3:** `modelCheckingEnginesAndPdr.tsx` (`bmc-vs-ic3-pdr`) relies on incremental SAT/UNSAT cores and CDCL assumptions before Ch 3 defines SAT/DPLL/CDCL.
   - **Fix:** Either move/introduce a self-contained SAT/CDCL foundation before IC3/PDR or rewrite Section `2.1.2` / `2.2.2` prerequisites and define SAT solver black-box mechanics cleanly without falsely claiming `2.1.2` taught CDCL.

2. **Forward `KKT` & `ELBO` Jargon Leaks in Chapter 1 (`optim/01`):**
   - **Location 1:** `src/content/optim/01-convexity-subgradients-projection/subgradientsAndProximalOperators.tsx`, slide `simplex-water-filling-and-code` (lines 801, 830, 854) uses `Karush–Kuhn–Tucker (KKT) thresholds` and `KKT Projection` in Chapter 1, two chapters before KKT is defined in `src/content/optim/03-duality-kkt-first-order-methods/dualityAndKktOptimality.tsx` (Section `3.1.2`).
   - **Location 2:** `src/content/optim/01-convexity-subgradients-projection/convexSetsAndFunctions.tsx`, slide `epigraph-and-jensen` (lines 630, 640–645, 655) introduces `Evidence Lower Bound (ELBO)`, `Variational Autoencoders (VAEs)`, and `Expectation-Maximization (EM)` without prior definition in `optim`.
   - **Fix:** Replace `KKT` on `simplex-water-filling-and-code` with the first-order optimality/obtuse-angle projection condition from Ch 1 (adding a brief forward note to Ch 3 KKT), and unpack ELBO briefly from Jensen's inequality without assuming VAE/EM terminology.

3. **Forward `SVD` & `DeepSeek MLA` Leaks in Chapters 1–2 (`linalg/01`, `linalg/02`):**
   - **Location 1:** `src/content/linalg/01-vector-spaces-linear-maps/eliminationSubspacesAndRank.tsx`, slide `numerical-rank-lora-sota` (lines 997–1105) introduces `Singular Value Decomposition (SVD)`, singular values $\sigma_i$, and `DeepSeek Multi-Head Latent Attention (MLA)` in Chapter 1 before inner products (Ch 2), eigenvalues (Ch 3), or SVD (Ch 4) exist.
   - **Location 2:** `src/content/linalg/02-orthogonality-gram-schmidt-qr/innerProductsProjections.tsx`, slide `projection-rank-deficient-and-householder-preview` (line 885) and `gramSchmidtQrLeastSquares.tsx` (line 679) reference `SVD` before Ch 4.
   - **Location 3:** `src/content/linalg/01-vector-spaces-linear-maps/vectorSpacesAndMatrixMaps.tsx`, slide `blas-gemm-outer-product-bridge` (line 844) uses `BLIS` and `cuBLAS` without expansion.
   - **Fix:** Keep Ch 1's rank bottleneck example focused on exact rank-$r$ outer-product factorization $BA$ (`LoRA`), deferring `SVD` ($\sigma_i$) and `MLA` projection math to Ch 4 (or cross-linking cleanly), and expand `BLIS` / `cuBLAS` on first use.

4. **Citation Author Misspelling & Conflated Reference (`plsem/03`, `infotheory/03`):**
   - **Location 1 (`plsem/03`):** `src/content/plsem/03-dispatch-ownership-borrows/ownershipLifetimesAndBorrows.tsx`, slide `tree-borrows-evolution` (lines 947 & 973) misspells Tree Borrows (PLDI 2025) second author as `"Hostettler, J."` — the actual author is **`Johannes Hostert`** (`Hostert, J.`).
   - **Location 2 (`infotheory/03`):** `src/content/infotheory/03-channel-capacity-fec-ldpc/errorCorrectionAndModernFec.tsx`, slide `reed-solomon-mds-erasure` (lines 516–520) conflates two separate papers into one citation: `label: 'Erasure Coding in Windows Azure Storage / Facebook f4'`, `authors: 'Muralidhar, S. et al.'`, `venue: 'OSDI 2014 (Facebook f4) / USENIX ATC 2012'`. Facebook `f4` is Muralidhar et al. (OSDI 2014); Windows Azure Storage LRC is Huang et al. (USENIX ATC 2012, already cited separately at line 811). Split them cleanly.

5. **Unexpanded Jargon Leaks (`quantum/01`+`03`, `infotheory/02`):**
   - **Location 1 (`quantum`):** `GHZ` appears unexpanded in `src/content/quantum/01-qubits-bloch-clifford-gates/unitaryGatesAndCliffordT.tsx` (slide `clifford-group-and-gottesman-knill` notes, line 641) and inside a `CheckQuestion` option in `src/content/quantum/03-qft-phase-estimation-shor/qftAndPhaseEstimation.tsx` (`check-qft-basis-readout`, line 485) without ever being defined as `Greenberger–Horne–Zeilinger` multi-qubit entangled state.
   - **Location 2 (`infotheory/02`):** `src/content/infotheory/02-source-coding-huffman-ans/prefixCodesAndHuffman.tsx` (`huffman-1bit-ceiling-and-block-coding`, lines 749 & 821) uses `LZ77` unexpanded before `arithmeticCodingAndAns.tsx` (line 723) defines `Lempel–Ziv 1977 (LZ77)`.

---

### P1 — High-Impact (Bottom-Missing & Top-Missing 6-Stage Structural Gaps)

Every single Tier-1 subject in this group currently fails the `REQUIREMENTS.md §2` / `CURRICULUM_DEPTH_AND_BASICS_AUDIT.md` **5–7 chapter floor** (except `probstat` at 5 ch, which still skips foundational combinatorics/PDF-CDF warmup and Bayesian/MCMC/regression capstones):

1. **Bottom-Missing Chapter 1 Warmups (Cold-Readability Barrier):**
   - `formal/01` (`transitionSystemsAndTemporalLogics.tsx`): Add foundational propositional/predicate logic, quantifiers (`∀, ∃`), vacuous truth, mathematical induction, and state-machine modeling basics before LTL/CTL (wire `formal/04-logic-proofs-transition-basics`).
   - `plsem/01` (`operationalSemanticsLambda.tsx`): Add BNF grammars, inductive inference-rule syntax, free/bound variables, and α-renaming/substitution hygiene before SOS/Denotational/λ-calculus (wire `plsem/04-bnf-syntax-substitution-basics`).
   - `quantum/01` (`qubitsAndBlochSphere.tsx`): Add complex vector spaces, Hermitian/unitary matrix basics, and tensor-product algebra before Dirac bra-ket and Bloch sphere (wire `quantum/05-complex-linalg-tensor-basics`).
   - `linalg/01` (`vectorSpacesAndMatrixMaps.tsx`): Add `Ax = b` elimination mechanics, matrix inverses, and determinant intuition before Four Fundamental Subspaces and BLAS/GEMM (wire `linalg/05-linear-systems-gaussian-determinants`).
   - `probstat/01` (`probabilitySpacesAndConditioning.tsx`): Add combinatorial counting, discrete sample-space warmups, and PDF/CDF integration basics before measure-theoretic $(\Omega, \mathcal{F}, P)$ $\sigma$-algebras (wire `probstat/06-combinatorics-rv-pdf-cdf-basics`).
   - `optim/01` (`convexSetsAndFunctions.tsx`): Prepend a dedicated foundations chapter covering multivariate gradients, Jacobians, Hessians, directional derivatives, Taylor approximations, and 1D line search (Armijo/Wolfe) before convex cones ($\mathbb{S}_+^n$) and Separating Hyperplanes.
   - `infotheory/01` (`entropyAndJointChainRule.tsx`): Prepend a foundations chapter covering discrete probability distributions, logarithm properties, Jensen/Log-Sum inequality warmups, and empirical compression ratios before entropy chain rules and KL divergence.

2. **Top-Missing Frontier & Staff/Principal Applications:**
   - `formal`: Wire `formal/05-tla-alloy-production-case-studies` (end-to-end Staff case studies: distributed leases/fencing tokens, 2PC/Saga crash safety, TLA+ trace validation).
   - `plsem`: Wire `plsem/05-effects-gradual-typing-coroutines` (Algebraic Effects & Handlers, Gradual Typing/Blame Calculus, Stackless Coroutines/`async-await` lowering).
   - `quantum`: Wire `quantum/06-nisq-vqe-qaoa-hardware-modalities` (NISQ `VQE`/`QAOA`/barren plateaus + 2024–2026 superconducting/trapped-ion/neutral-atom hardware modalities).
   - `linalg`: Add Ch 6 covering **Matrix Calculus** (Jacobians, Kronecker products/`K-FAC`) and **Large-Scale Sparse Iterative Solvers** (`CG`, `GMRES`, preconditioning, Lanczos/Arnoldi).
   - `probstat`: Wire `probstat/07-bayesian-mcmc-bootstrap-regression` (Conjugate Bayes, MCMC/HMC/NUTS, Variational Inference, Bootstrap/Permutation tests, Regression diagnostics). Also clarify `PSD` / `PCA` prerequisites in `probstat/02` (`covarianceAndHeavyTails.tsx`).
   - `optim`: Add Ch 5 covering **Stochastic Variance Reduction (`SVRG`/`SAGA`), Mirror Descent / Frank–Wolfe, and Escaping Saddle Points** (perturbed SGD, strict-saddle guarantees).
   - `infotheory`: Add Ch 5 covering **Differential Entropy & Rate–Distortion Theory** ($R(D)$ curve, Lloyd–Max quantization, transform coding in `JPEG`/`WebP`/`Opus`, neural/LLM weight quantization).

---

### P2 — Polish (Redundancy & Cross-Reference Cleanup)

1. **Deduplicate TLC BFS & Fingerprints (`formal/01` vs. `formal/02`):** `src/content/formal/02-alloy-model-checking/modelCheckingEnginesAndPdr.tsx` (`explicit-state-bfs-tlc`, `state-space-explosion-reductions`) repeats the 64-bit TLC fingerprint and BFS explanation from `src/content/formal/01-temporal-logic-tla-plus/tlaPlusAndDistributedVerification.tsx` (`tlc-model-checker-internals`). Tighten Ch 2 to focus on *comparing* TLC explicit BFS against OBDD & IC3/PDR rather than re-teaching TLC basics.
2. **Cross-Subject Prerequisite Links (`probstat/02` → `linalg/03`, `optim/01` → `infotheory/01`):** Add explicit cross-links where `covarianceAndHeavyTails.tsx` relies on Positive Semidefinite (`PSD`) matrices and `convexSetsAndFunctions.tsx` derives `KL` / `ELBO` from Jensen's inequality.
3. **Update `curriculum/*.md` and `src/content/*/index.ts`:** Once Milestone 2 expansion chapters are audited and wired, update `curriculum/formal-methods.md`, `programming-language-semantics.md`, `quantum-computing.md`, `linear-algebra.md`, `probability-and-statistics.md`, `optimization.md`, and `information-theory.md` so declared chapter counts (`5–7 ch`) match live modules.

---

## Persona 3 — University Professor & Instructional / Course Designer

# Persona 3 Audit — University Professor & Instructional / Course Designer
**Target Group:** Tier-1 Theory & Math Existing Chapters (`formal/01..03`, `plsem/01..03`, `quantum/01..04`, `linalg/01..04`, `probstat/01..05`, `optim/01..03`, `infotheory/01..03` — 7 subjects, 25 chapters, 114 sections, 421 slides, 25 POE labs, 103 `<CheckQuestion>` diagnostics)  
**Rubric:** `REVIEW_GUIDANCE.md §4` (Sweller Cognitive Load, Mayer Multimedia Learning, Mazur POE, Bjork Retrieval Practice, `1440×900` Slide Ergonomics, Spiral Scaffolding)

---

## 1. Overall Pedagogy Grade & Verdict

**Overall Pedagogy Grade: `B+` (Strong slide-level craft & POE alignment; held back from `A/A-` by systemic Bottom-Missing foundations in 6 of 7 subjects, 15 test-wise `<CheckQuestion>` option-length imbalances, and localized `1440×900` vertical-stack / canvas-callout density)**

At the micro-slide and interactive-lab level, these 25 existing chapters are remarkably cohesive: every chapter culminates in a bespoke `CustomLab` featuring a Step-0 **Predict → Observe → Explain (POE)** stem directly above `Predict:` buttons and `useSlidePlayback().reducedMotion` support, every multi-panel `lab-grid-2`/`lab-grid-3` slide uses `<Fragment>` pacing, zero `fragments: N` mismatches or `<Fragment>`-in-`notes` bugs exist, and all inline SVGs use semantic theme CSS tokens (`var(--accent)`, `var(--ok)`, etc.).

However, at the **macro-curriculum & course-design level**, 6 of the 7 active `index.ts` progressions (`formal`, `plsem`, `quantum`, `linalg`, `probstat`, `optim`) exhibit classic **Bottom-Missing** prerequisite jumps in Chapter 1, and 5 of the 7 subjects (`formal`, `plsem`, `quantum`, `linalg`, `optim`, `infotheory` — 6 of 7 if counting `quantum`/`linalg` at 4 ch vs. the `5–7 ch` math/theory floor) suffer **Top-Missing / Middle-Compressed** gaps where major pillars are absent or squeezed into 1–2 SOTA slides.

### Per-Subject Pedagogical Snapshot (Existing Wired Chapters Only)

| Subject (`src/content/...`) | Wired Ch | Sections | Slides | `<Fragment>` Slides | Inline SVGs | Labs | `<CheckQuestion>` | Pure-Grid Slides | Pedagogy Grade |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| `formal/01..03` | 3 | 14 | 48 | 24 (50%) | 20 | 3 | 12 | 1 | **B** |
| `plsem/01..03` | 3 | 14 | 51 | 18 (35%) | 22 | 3 | 12 | 0 | **B** |
| `quantum/01..04` | 4 | 16 | 60 | 30 (50%) | 19 | 4 | 16 | 1 | **B+** |
| `linalg/01..04` | 4 | 18 | 70 | 35 (50%) | 21 | 4 | 18 | 4 | **B+** |
| `probstat/01..05` | 5 | 27 | 85 | 44 (52%) | 32 | 5 | 21 | 7 | **B+** |
| `optim/01..03` | 3 | 12 | 53 | 28 (53%) | 22 | 3 | 12 | 2 | **B** |
| `infotheory/01..03` | 3 | 13 | 50 | 18 (36%) | 17 | 3 | 11 | 2 | **B+** |

---

## 2. Verified Strengths

1. **Zero P0 Engine / Accessibility Regressions Across All 25 Chapters & 25 Labs:**
   - **Fragment integrity:** `0` mismatches between declared `fragments: N` and canvas `<Fragment>` beats, `0` `<Fragment>` tags inside `notes`, and `0` `<Derivation revealAllByDefault={true}>` overrides across all 421 slides.
   - **POE Lab discipline (25/25):** Every lab in `src/content/*/0*/labs/*.tsx` places its `preset.questionStem` directly above `Predict:` buttons at Step 0, gates progressive revelation across 4 steps, and honors `useSlidePlayback().reducedMotion` in `useGSAP`. Furthermore, every lab sits in an `internals` or `sota` section *after* the relevant mathematical/mechanistic definitions.
   - **SVG theming & visual anchoring:** All `153` inline chapter SVGs use CSS design tokens (`var(--bg-elevated)`, `var(--text)`, `var(--accent)`, `var(--ok)`, `var(--danger)`, etc.) with zero hardcoded hex colors, ensuring reliable Light/Dark WCAG AA+ contrast.
2. **Strong Primitive Diversity & Concrete Small-State Walkthroughs:**
   - Chapters combine `<Derivation>`, `<CodeWalkthrough>`, `<StateTrace>`, `<MetricChart>`, `<BitField>`, and custom SVGs effectively (e.g., 5-step mutex LTL evaluation in `formal/01 :: #ltl-trace-evaluation`, 8-bit toy Range Coder `M=16` in `infotheory/02 :: #integer-range-coding-and-renorm`, 4×3 Läuchli matrix `δ=10⁻⁷` conditioning comparison in `linalg/02 :: #kappa-squared-conditioning-cliff`, 10,000-alert natural-frequency SOC triage in `probstat/01/labs/BayesPosteriorLab.tsx`, and 4-variable CNF 1-UIP graph in `formal/03 :: #cdcl-implication-graph-1uip`).
3. **Zero Unfragmented Multi-Panel Grids:**
   - Every `lab-grid-2` / `lab-grid-3` slide uses `<Fragment>` reveals (`0` unfragmented multi-panel grid slides across all 25 chapters), avoiding simultaneous multi-card cognitive overload.
4. **Exemplary Chapter 1 Ramp in Information Theory (`infotheory/01`):**
   - Unlike the other 6 subjects, `src/content/infotheory/01-entropy-kl-mutual-information/entropyAndJointChainRule.tsx` (`#surprisal-axioms-bits`) starts cleanly from three intuitive axioms (`I(1)=0`, monotonicity, independent additivity) before building Shannon entropy, joint PMFs, KL divergence, and source/channel coding.

---

## 3. Verified Gaps & Issues (`P0` / `P1` / `P2`)

### P0 — Must-Fix (Curriculum Completeness & Assessment Validity)

> *Note on P0 technical/engine checks:* All technical P0 checks (`fragments: N` sync, `<Fragment>` in `notes`, `<Derivation revealAllByDefault={false}>`, lab `reducedMotion`, Step-0 POE stem above `Predict:`, and SVG token contrast) **passed cleanly** across the 25 chapters. The P0 items below are structural curriculum/assessment defects per `REVIEW_GUIDANCE.md §1, §4` and `REQUIREMENTS.md §2`.

1. **Bottom-Missing Chapter 1 Prerequisite Jumps (6 of 7 Wired Subjects):**
   - **Formal Methods (`src/content/formal/index.ts`, 3 ch):** Chapter 1 (`01-temporal-logic-tla-plus/transitionSystemsAndTemporalLogics.tsx :: #why-formal-state-transition-systems`) jumps straight into $(S, I, N)$ transition tuples, infinite traces $\sigma$, Alpern–Schneider Safety/Liveness, LTL ($\square, \lozenge, \mathcal{U}, \leadsto$), and CTL (`AG EF`) without teaching propositional/predicate logic ($\forall, \exists, \Rightarrow$), vacuous truth, induction, or basic FSMs first. *(Note: `formal/04-logic-proofs-transition-basics` exists on disk but is not wired into `formal/index.ts`.)*
   - **PL Semantics (`src/content/plsem/index.ts`, 3 ch):** Chapter 1 (`01-operational-semantics-closures/operationalSemanticsLambda.tsx :: #why-operational-semantics` & `#small-step-vs-big-step`) assumes fluency with BNF grammars, inductive ASTs, inference-rule notation, and free/bound variable substitution hygiene before introducing `E-AppAbs` and $\alpha/\beta$-reduction. *(Note: `plsem/04-bnf-syntax-substitution-basics` exists on disk, unwired.)*
   - **Quantum Computing (`src/content/quantum/index.ts`, 4 ch):** Chapter 1 (`01-qubits-bloch-clifford-gates/qubitsAndBlochSphere.tsx`) opens with complex Hilbert vectors $|\psi\rangle = \alpha|0\rangle + \beta|1\rangle$, bra-ket inner products, Born rule, and $e^{i\phi}$ Bloch angles without a primer on polar complex numbers ($re^{i\theta}$), unitary/Hermitian $2\times 2$ matrices, or tensor products. *(Note: `quantum/05-complex-linalg-tensor-basics` exists on disk, unwired.)*
   - **Linear Algebra (`src/content/linalg/index.ts`, 4 ch):** Chapter 1 (`01-vector-spaces-linear-maps/vectorSpacesAndMatrixMaps.tsx`) begins with abstract vector spaces, subspace axioms, span, and basis-dimension invariance before grounding $Ax=b$ row/column geometry and determinant intuition (yet `linalg/03 :: eigenvaluesAndDiagonalization.tsx` relies on $\det(A-\lambda I)=0$). *(Note: `linalg/05-linear-systems-gaussian-determinants` exists on disk, unwired.)*
   - **Probability & Statistics (`src/content/probstat/index.ts`, 5 ch):** Chapter 1 (`01-probability-conditioning-bayes/probabilitySpacesAndConditioning.tsx`) starts with Kolmogorov $\sigma$-algebras $(\Omega, \mathcal{F}, P)$ without combinatorics/counting rules or PMF/PDF/CDF/quantile foundations before Ch 2's distribution barrage. *(Note: `probstat/06-combinatorics-rv-pdf-cdf-basics` exists on disk, unwired.)*
   - **Optimization (`src/content/optim/index.ts`, 3 ch):** Chapter 1 (`01-convexity-subgradients-projection/convexSetsAndFunctions.tsx`) launches into affine sets, convex cones (SOC, PSD), and separating hyperplanes without reviewing multivariable gradients $\nabla f$, Hessians $\nabla^2 f$, directional derivatives, Taylor approximations, or line search. *(Note: `optim/04-multivariable-gradients-line-search` exists on disk, unwired.)*

2. **Below `5–7 ch` Subject Depth Floor / Top-Missing & Middle-Compressed Pillars:**
   - **`formal/01..03` (3 ch < 5 ch floor):** Distributed protocol verification (2PC, Raft/Paxos invariants) and cloud security (AWS Zelkova/IAM) are compressed into single SOTA slides (`formal/01/tlaPlusAndDistributedVerification.tsx :: #tla-plus-production-aws-cosmos-raft`, `formal/03/hoareLogicAndInductiveVerification.tsx :: #aws-zelkova-inductive-storage-sota`). *(Unwired `formal/05` addresses this.)*
   - **`plsem/01..03` (3 ch < 5 ch floor):** Completely omits Algebraic Effects & Handlers, Gradual Typing / Soundness boundaries, and Stackless Coroutines (`async`/`await` state machines). *(Unwired `plsem/05` addresses this.)*
   - **`quantum/01..04` (4 ch < 5 ch floor):** Omits NISQ variational algorithms (VQE/QAOA, barren plateaus) and physical hardware modalities (superconducting, trapped-ion, neutral-atom). *(Unwired `quantum/06` addresses this.)*
   - **`linalg/01..04` (4 ch < 5 ch floor):** Omits Matrix Calculus (Jacobians, backpropagation derivatives), Kronecker products, and Iterative Krylov solvers (CG, GMRES, Lanczos). *(Unwired `linalg/06` addresses this.)*
   - **`optim/01..03` (3 ch < 5 ch floor):** Compresses Stochastic Optimization (SGD noise floor, SVRG variance reduction, Mirror Descent, non-convex saddle escapes) out of dedicated coverage (`optim/03` stops at AdamW/Muon/L-BFGS). *(Unwired `optim/05` addresses this.)*
   - **`infotheory/01..03` (3 ch < 5 ch floor):** Missing chapters on Differential Entropy $h(X)$ & Gaussian Channels, Rate–Distortion Theory $R(D)$ (lossy compression / quantization), and Information Bottleneck / LLM tokenization & perplexity synthesis.
   - **`probstat/01..05` (5 ch, meets floor, Top-Missing gaps):** Stops at A/B testing pitfalls without Bayesian conjugate/MCMC inference, Bootstrap/Permutation resampling, or Linear/Logistic Regression. *(Unwired `probstat/07` addresses this.)*

3. **Test-Wise `<CheckQuestion>` Option-Length Imbalance (15 of 103 Questions):**
   - Across `103` `<CheckQuestion>` diagnostics, `15` make the correct option `1.41×` to `2.24×` longer (`+40` to `+108` characters) than the longest distractor—allowing students to guess the right answer by length without conceptual reasoning:
     - `plsem/03-dispatch-ownership-borrows/ownershipLifetimesAndBorrows.tsx :: #check-aliasing-stacked-tree-borrows` (`2.24×`, `c=195c` vs. `87c`)
     - `quantum/03-qft-phase-estimation-shor/shorsAlgorithmAndCryptanalysis.tsx :: #check-shor-order-finding` (`2.04×`, `a=159c` vs. `78c`)
     - `probstat/02-distributions-heavy-tails/covarianceAndHeavyTails.tsx :: #check-heavy-tail-pareto` (`1.88×`, `c=195c` vs. `104c`)
     - `probstat/04-markov-chains-queueing-theory/queueingTheoryAndPollaczekKhinchine.tsx :: #check-chapter4-synthesis` (`1.83×`, `c=159c` vs. `87c`)
     - `probstat/02-distributions-heavy-tails/discreteAndArrivalDistributions.tsx :: #check-clt-scaling-and-failure` (`1.78×`, `b=144c` vs. `81c`)
     - `quantum/04-noise-surface-codes-qldpc/surfaceCodesQldpcAndFtqc.tsx :: #check-qldpc-magic-state-distillation` (`1.72×`, `d=208c` vs. `121c`)
     - `plsem/03-dispatch-ownership-borrows/ownershipLifetimesAndBorrows.tsx :: #check-nll-polonius` (`1.63×`, `d=186c` vs. `114c`)
     - `formal/01-temporal-logic-tla-plus/tlaPlusAndDistributedVerification.tsx :: #check-fairness-stuttering-tlc` (`1.63×`, `a=137c` vs. `84c`)
     - `quantum/01-qubits-bloch-clifford-gates/unitaryGatesAndCliffordT.tsx :: #check-clifford-t-gottesman-knill` (`1.61×`, `d=127c` vs. `79c`)
     - `quantum/01-qubits-bloch-clifford-gates/qubitsAndBlochSphere.tsx :: #check-bloch-sphere-phase` (`1.55×`, `a=76c` vs. `49c`)
     - `linalg/03-eigenvalues-spectral-psd/spectralTheoremPsdAndMarkov.tsx :: #check-perron-frobenius-spectral-gap` (`1.52×`, `b=147c` vs. `97c`)
     - `quantum/03-qft-phase-estimation-shor/qftAndPhaseEstimation.tsx :: #check-qft-basis-readout` (`1.48×`, `d=127c` vs. `86c`)
     - `linalg/03-eigenvalues-spectral-psd/eigenvaluesAndDiagonalization.tsx :: #check-diagonalization-powers` (`1.47×`, `d=140c` vs. `95c`)
     - `quantum/04-noise-surface-codes-qldpc/decoherenceAndEarlyQec.tsx :: #check-syndrome-discretization-shor` (`1.47×`, `c=119c` vs. `81c`)
     - `plsem/02-type-systems-hindley-milner/polymorphismAndHindleyMilner.tsx :: #check-algorithm-w-value-restriction` (`1.41×`, `c=140c` vs. `99c`)

---

### P1 — High-Impact (1440×900 Slide Ergonomics, Visual Variety & Canvas/Notes Separation)

1. **Tall Vertical Stacks Risking `1440×900` Scroll / Clipping (18 Slides):**
   - Several slides stack a 3–4 step `<Derivation>` + `lab-grid-2`, an `<Svg>` + 3-step `<Derivation>`, or a 5–6 item `<MetricChart>` + `lab-grid-2` vertically:
     - Highest risk (4-step `<Derivation>` + `lab-grid-2`): `linalg/02-orthogonality-gram-schmidt-qr/gramSchmidtQrLeastSquares.tsx :: #least-squares-normal-eq-vs-qr` (~253 canvas words), `linalg/02/.../innerProductsProjections.tsx :: #orthonormal-bases-orthogonal-matrices`, `quantum/04/.../decoherenceAndEarlyQec.tsx :: #density-matrices-and-kraus-channels`, `probstat/05/.../mleMapAndHypothesisTesting.tsx :: #map-regularization-duality` & `#mde-sample-size-and-cuped`.
     - Large `<MetricChart>` + `lab-grid-2`: `probstat/04/.../queueingTheoryAndPollaczekKhinchine.tsx :: #utilization-knee-and-server-pooling` (6 chart bars + 2 cards), `probstat/02/.../covarianceAndHeavyTails.tsx :: #systems-tail-latency-and-file-skew` (5 chart bars + 2 cards).
     - `<Svg>` + 3-step `<Derivation>` (+ optional grid): `formal/01/.../transitionSystemsAndTemporalLogics.tsx :: #safety-vs-liveness-alpern-schneider`, `formal/01/.../tlaPlusAndDistributedVerification.tsx :: #stuttering-invariance-and-refinement`, `probstat/04/.../markovChainsAndSpectralMixing.tsx :: #spectral-gap-mixing-time` (~164w), `plsem/02/.../typeSoundnessAndSubtyping.tsx :: #function-subtyping-variance` (4-step Derivation + SVG), `plsem/03/.../ownershipLifetimesAndBorrows.tsx :: #substructural-types-structural-rules` & `#polonius-nll-problem-case-3`.
   - **Remediation:** Split 4-step `<Derivation>` + `lab-grid-2` slides into two beats/slides (or move the synthesis cards into `notes` / compact 2-step derivation + SVG).

2. **Prose-Heavy Canvases (>150 words outside Code/Trace/CQ) & Pure Text-Card Grid Slides (17 Slides):**
   - **Prose-heavy canvases:** `probstat/05/.../multipleComparisonsSequentialAndAbPitfalls.tsx :: #benjamini-hochberg-fdr` (~198w), `#optional-stopping-peeking-lil` (~150w), `#production-ab-pitfalls-srm-simpson-interference` (~141w); `probstat/03/.../markovChebyshevAndMgf.tsx :: #chernoff-method-generic-recipe` (~186w); `formal/01/.../transitionSystemsAndTemporalLogics.tsx :: #ctl-branching-time-path-quantifiers` (~173w); `linalg/01/.../vectorSpacesAndMatrixMaps.tsx :: #basis-dimension-invariance-derivation` (~171w); `infotheory/03/.../errorCorrectionAndModernFec.tsx :: #production-fec-stack-sota` (~169w); `quantum/04/.../surfaceCodesQldpcAndFtqc.tsx :: #magic-state-distillation-t-bottleneck` (~168w).
   - **Pure text-card grids without visual anchors (`17` slides total, concentrated in `probstat/05` and `linalg/02..03`):** Notably `probstat/05/.../multipleComparisonsSequentialAndAbPitfalls.tsx` contains 3 pure-grid slides (`#optional-stopping-peeking-lil`, `#production-ab-pitfalls-srm-simpson-interference`, `#sota-always-valid-switchbacks-bandits`), and `linalg/02` (`#projection-rank-deficient-and-householder-preview`, `#sota-blocked-lapack-tsqr-ridge`) + `linalg/03` (`#complex-eigenvalues-and-defective-matrices`, `#rayleigh-quotient-courant-fischer`) contain 4 pure-grid slides. Adding compact SVGs, `<MetricChart>`, or `<StateTrace>` anchors would raise visual diversity.

3. **`<Callout>` Placed on Slide Canvas Instead of Study Notes (`notes`):**
   - `REQUIREMENTS.md §2` specifies placing callouts in Study Notes (`notes`) to keep the canvas clean. Nine slides render `<Callout>` directly inside `visual:`:
     - `plsem/03-dispatch-ownership-borrows/dynamicDispatchAndSpecialization.tsx`: `#static-vs-dynamic-dispatch`, `#vtable-abi-and-fat-pointers`, `#single-vs-multiple-dispatch`, `#inline-caching-and-devirtualization`
     - `plsem/03-dispatch-ownership-borrows/ownershipLifetimesAndBorrows.tsx`: `#rust-ownership-and-exclusivity`, `#unsafe-rust-miri-stacked-borrows`, `#tree-borrows-evolution`
     - `linalg/03-eigenvalues-spectral-psd/spectralTheoremPsdAndMarkov.tsx`: `#rayleigh-quotient-courant-fischer`
     - `infotheory/03-channel-capacity-fec-ldpc/errorCorrectionAndModernFec.tsx`: `#reed-solomon-mds-erasure` (stacked under a 4-step `<Derivation>`)

---

### P2 — Polish (Progressive Pacing, SVG Label Sizing & Cross-Subject Primitives)

1. **Lower `<Fragment>` Pacing Ratios in Two Chapters:**
   - `plsem/03-dispatch-ownership-borrows` uses `<Fragment>` on only `5/16` slides (`31%` — several multi-part slides like `#substructural-types-structural-rules` and `#polonius-nll-problem-case-3` reveal `<Svg>` + `<Derivation>` all at once), and `infotheory/02-source-coding-huffman-ans` uses `<Fragment>` on `4/15` slides (`27%`). Adding 1–2 progressive `<Fragment>` beats to multi-part visual slides would smooth cognitive pacing.
2. **Borderline Small SVG Font Sizes (`8.0px–8.4px` inside `820px` viewBoxes):**
   - Legible at `1440×900` fullscreen, but tight on smaller windows or dense diagrams; bump to `≥9px`:
     - `formal/03/.../satCdclAndSmtTheories.tsx :: DpllVsTruthTableSvg` (`8.2px`)
     - `quantum/03/.../qftAndPhaseEstimation.tsx :: QftThreeQubitCircuitSvg` (`8.2px` on 28-char output state label)
     - `quantum/04/.../surfaceCodesQldpcAndFtqc.tsx :: SurfaceCodeCheckerboardSvg` (`8px` qubit indices)
     - `probstat/04/.../markovChainsAndSpectralMixing.tsx :: MarkovGraphAndMatrixSvg` (`8.4px` inside `r=28` state circles — `(D) 0.30↺` is tight) & `ErgodicityFailureModesSvg` (`8.4px`)
     - `probstat/04/.../queueingTheoryAndPollaczekKhinchine.tsx :: Mm1BirthDeathSvg` (`8.2px`)
     - `probstat/03/.../chernoffHoeffdingAndSketches.tsx :: CountMinSketchSvg` (`8.4px`)
     - `probstat/05/.../multipleComparisonsSequentialAndAbPitfalls.tsx :: BenjaminiHochbergSvg` (`8.4px`)
     - `infotheory/01/.../klDivergenceAndMutualInfo.tsx :: MutualInformationVennSvg` (`8.4px`)
3. **Underutilized `<SequenceDiagram>` / `<StateTrace>` Primitives in Probability & Optimization:**
   - `probstat/01..05` (`0` `StateTrace`, `0` `SequenceDiagram`) and `optim/01` (`0` `StateTrace`) rely heavily on `SVG + lab-grid-2` and `<Derivation>`. Adding a `<StateTrace>` for Simplex pivoting in `optim/02` (already has 1 trace) or Sequential Testing / SPRT cumulative log-likelihood steps in `probstat/05` would enrich pacing.

---

## 4. Exact Remediation Action Plan

| Priority | Scope / Target Location | Concrete Action |
|---|---|---|
| **P0** | `src/content/{formal,plsem,quantum,linalg,probstat,optim}/index.ts` & `curriculum/*.md` | Wire the missing Foundations-First & SOTA/Application chapters (bringing every math/theory subject to `5–7` chapters with zero Chapter 1 Bottom-Missing jumps); author missing Ch 4–5 for `infotheory` (Differential Entropy/Rate–Distortion + Information Bottleneck/LLM Synthesis). |
| **P0** | 15 `<CheckQuestion>` items listed in §3.P0.3 (`plsem/02..03`, `quantum/01,03,04`, `formal/01`, `linalg/03`, `probstat/02,04`) | Expand distractor `label` strings (or trim verbose `correctId` `label` into `detail`) so all 4 options stay within `±20–25%` length parity. |
| **P1** | `linalg/02 :: #least-squares-normal-eq-vs-qr`, `probstat/05 :: #map-regularization-duality`, `#mde-sample-size-and-cuped`, `quantum/04 :: #density-matrices-and-kraus-channels`, `probstat/04 :: #utilization-knee-and-server-pooling` | De-densify `1440×900` tall stacks (split 4-step `<Derivation>` + `lab-grid-2` into separate slides or trim secondary text to `notes`). |
| **P1** | `plsem/03` (7 slides), `linalg/03 :: #rayleigh-quotient-courant-fischer`, `infotheory/03 :: #reed-solomon-mds-erasure` | Move `<Callout>` blocks from `visual:` into `notes:`, keeping slide canvases purely visual (`panel-box` / diagrams / traces). |
| **P1** | `probstat/05 :: #optional-stopping-peeking-lil`, `#production-ab-pitfalls-srm-simpson-interference`, `#sota-always-valid-switchbacks-bandits`, `linalg/02..03` pure-grid slides | Pair pure `lab-grid-2`/`lab-grid-3` prose cards with compact SVGs, `<StateTrace>`, or `<MetricChart>` visual anchors. |
| **P2** | `formal/03`, `quantum/03..04`, `probstat/03..05`, `infotheory/01` SVGs + `plsem/03` & `infotheory/02` `<Fragment>`s | Bump `8.0–8.4px` SVG text labels to `≥9px` (widen `r=28` circle or shorten `(D) 0.30↺` in `MarkovGraphAndMatrixSvg`) and add `<Fragment>` beats to multi-block slides in `plsem/03` and `infotheory/02`. |


---

## Persona 4 — Production Systems Practitioner

# Tier-1 Theory & Math Existing Chapters — Persona 4 Audit (Production Systems Practitioner)

> **Scope Audited:** `curriculum/*.md`, subject `index.ts`, and all **50 deck `.tsx` + 25 `labs/*.tsx`** files across the currently wired chapters: `formal/01..03`, `plsem/01..03`, `quantum/01..04`, `linalg/01..04`, `probstat/01..05`, `optim/01..03`, `infotheory/01..03`.
> **Rubric:** `REVIEW_GUIDANCE.md §5` (Explicit Theory-to-Practice Causal Bridges, Live CLI & Observability Diagnostics, Tuning Cliffs & Operational Traps, Case Studies / Incidents / CVEs across Perf / Security / Cloud / HFT / AI-GPU lenses, Sizing Math, Systemic Coverage & P0 Hygiene).

---

## 1. Executive Summary & Subject Grades

| Subject (Wired Ch) | Target Floor (`GUIDANCE.md`) | Practitioner Grade | Strongest Production Bridges | Primary Practitioner Deficits |
|---|---|---|---|---|
| **Formal Methods** (`01..03`, 3 ch) | 5–7 ch | **B** | `tlc2.TLC` + `MC.cfg` CLI trace (`formal/01`), AWS S3/DynamoDB/CosmosDB/Raft Figure 8 (`formal/01`), Z3 Python `Int` vs `BitVec(32)` overflow bypass (`formal/03`), FSCQ/Yggdrasil & AWS Zelkova (`formal/03`) | **3-ch stub** (missing `04` logic/transition basics & `05` production case studies in `index.ts`); missing TLC OOM/RAM fingerprint sizing math, Z3 quantifier/NIA timeout triage (`z3 -st`), and real protocol/CVE postmortems |
| **PL Semantics** (`01..03`, 3 ch) | 5–7 ch | **B+** | Go 1.22 `loopvar` + `go build -gcflags=-m` + Lua `UpVal` (`plsem/01`), Rust `dyn Trait` 16B fat pointers & BTB indirect-branch cost (`plsem/03`), `MIRIFLAGS="-Zmiri-tree-borrows"` & LLVM `noalias` UB (`plsem/03`) | **3-ch stub** (missing `04` BNF/substitution basics & `05` algebraic effects/async coroutines in `index.ts`); zero live profiling/inspection CLI (`cargo miri test`, `rustc --emit=mir`, `objdump`/`perf` I-cache/BTB bloat measurements); no real Rust soundness CVEs/RUSTSEC cases |
| **Quantum Computing** (`01..04`, 4 ch) | 5–7 ch | **C+** | Virtual `R_z` vs microwave `√X` pulses (`quantum/01`), Roetteler ECDLP vs Gidney–Ekerå RSA-2048 & NIST FIPS 203/204/205 PQC (`quantum/03`), Willow below-threshold QEC & 15-to-1 T-factory qubit budget (`quantum/04`) | **Zero live CLI/simulator tooling** (`stim`, `qiskit`, `pymatching` never run/demonstrated); only **3 `production` callouts across 8 decks**; missing NISQ/VQE/QAOA/hardware modality tradeoffs (`quantum/06` unwired) and cryo-control/classical-decoder latency cliffs (`MWPM` real-time backlog) |
| **Linear Algebra** (`01..04`, 4 ch) | 5–7 ch | **B** | BLAS GEMM outer-product register tiling (`linalg/01`), Läuchli $\kappa(A)^2$ float64 collapse (`linalg/02`), DeepSeek MLA weight absorption & `4096×4096` BF16/LoRA/AdamW trace (`linalg/04`) | **Bottom-missing** linear systems/determinants (`linalg/05` unwired); zero GPU/CPU profiling CLI (`nsys`, `ncu`, `perf stat`, `torch.cuda.memory_summary()`); missing Tensor Core alignment cliffs (padding to multiples of 8/16/64) and FP16/BF16/FP8 quantization overflow traps |
| **Probability & Statistics** (`01..05`, 5 ch) | 5–7 ch | **A-** | IDS base-rate fallacy (`probstat/01`), `HdrHistogram` + Coordinated Omission (`probstat/02`), Kingman $G/G/1$ + SRPT + Hedged Requests + retry-storm collapse (`probstat/04`), CUPED $16\sigma^2/\Delta^2$, peeking/LIL, mSPRT, SRM $\chi^2$ (`probstat/05`) | Missing live telemetry/stats CLI & PromQL/histogram pitfalls (`histogram_quantile()` linear interpolation error vs `HdrHistogram`/`DDSketch`); missing Bayesian MCMC/bootstrap/regression diagnostics (`probstat/07` unwired) and HFT/AI-GPU specific variance bridges |
| **Optimization** (`01..03`, 3 ch) | 5–7 ch | **B** | TetriSched/K8s MILP formulation + Big-M disaggregation + Dual Simplex warm-start (`optim/02`), AdamW 12 B/param state tax + Muon 5-step quintic Newton–Schulz + L-BFGS (`optim/03`) | **3-ch stub** (missing multivariate calc/line-search basics and real solver CLI runs); mentions `HiGHS`, `PDLP`, `CVXPY` by name in `linearProgrammingAndSolvers.tsx` without an executable solver walkthrough, solver scaling/feasibility-tolerance cliffs, or IIS (`compute_IIS`) infeasibility debugging |
| **Information Theory** (`01..03`, 3 ch) | 5–7 ch | **B+** | PyTorch `F.cross_entropy` nats/LSE trap (`infotheory/01`), `zstd` FSE `tableLog ∈ [5,9]` branchless LUT & 4-stream ILP (`infotheory/02`), NVMe QC-LDPC soft-LLR retries + Ceph/S3 `ISA-L` + Azure LRC rebuild math (`infotheory/03`) | **3-ch stub** (missing discrete prob basics `04` and differential entropy/Rate-Distortion/AWGN `05` in `index.ts`); missing live CLI (`zstd -lv`, `zstd --train`, `edac-util`, `nvme smart-log`, `ethtool -S` FEC stats); missing compression-bomb / dictionary-training / LDPC error-floor traps |

---

## 2. Systemic Coverage & P0 Structural Audit

### A. Systemic Anti-Stub / Anti-Compression Findings (`GUIDANCE.md §2 Rule 2`)
1. **Four 3-Chapter Stubs Wired in `index.ts` (`formal`, `plsem`, `optim`, `infotheory`) and Two 4-Chapter Decks (`quantum`, `linalg`):**
   - `src/content/formal/index.ts` + `curriculum/formal-methods.md` wire only `01..03` (despite `04-logic-proofs-transition-basics` and `05-tla-alloy-production-case-studies` already existing on disk!).
   - `src/content/plsem/index.ts` + `curriculum/programming-language-semantics.md` wire only `01..03` (leaving `04-bnf-syntax-substitution-basics` and `05-effects-gradual-typing-coroutines` unwired).
   - `src/content/optim/index.ts` + `curriculum/optimization.md` wire only `01..03` (leaving `04` and `05` unwired).
   - `src/content/infotheory/index.ts` + `curriculum/information-theory.md` wire only `01..03` (leaving `04` and `05` unwired).
   - `src/content/quantum/index.ts` + `curriculum/quantum-computing.md` wire `01..04` (leaving `05` and `06` unwired).
   - `src/content/linalg/index.ts` + `curriculum/linear-algebra.md` wire `01..04` (leaving `05` and `06` unwired).
   - **Bottom-Missing Impact (Practitioner Cold Start):** `formal/01` (`transitionSystemsAndTemporalLogics.tsx`) jumps straight into state-transition tuples $(S, I, N)$ and LTL without quantifier/proof-hygiene foundations; `quantum/01` (`qubitsAndBlochSphere.tsx`) jumps into complex Hilbert spaces $\mathbb{C}^2$ without a complex-linalg/tensor-product warm-up; `optim/01` (`convexSetsAndFunctions.tsx`) starts directly at affine cones and $\nabla^2 f \succeq 0$ without multivariate gradient/Jacobian/Hessian basics.
   - **Top-Missing Impact (Stage 6 Production):** `plsem/01..03` lacks async/stackless coroutine state-machine traps (`Pin`, self-referential futures, Tokio cancellation); `quantum/01..04` lacks NISQ/VQE/QAOA and real classical-control/cryogenic hardware engineering; `infotheory/01..03` lacks Rate-Distortion Theory for LLM KV-cache / weight quantization (`AWQ`/`GPTQ`/FP4) and differential entropy.

### B. P0 Structural & Technical Hygiene Verification
Across all **50 deck `.tsx` files** and **25 `labs/*.tsx` files** in scope:
- `<Callout kind>`: **0 violations** (100% strictly `'invariant' | 'production' | 'pitfall' | 'research'`).
- `fragments: N` vs `<Fragment index={...}>` & `<Fragment>` inside `notes:`: **0 mismatches, 0 fragments in notes**.
- `<Derivation revealAllByDefault={false}>`: **100% compliant** across all decks.
- `CustomLab` `reducedMotion` & POE stem directly above `Predict:` buttons: **All 25 labs** honor `useSlidePlayback().reducedMotion` and place the prediction stem directly above `Predict:` buttons.
- References / Citations: **0 fabricated years (`> 2026`) or suspect citations** found across 439 scanned references.

**No P0 rendering/schema bugs were found in the existing 50 decks + 25 labs**, meaning the primary defects are **Stage 6 Practitioner gaps (CLI diagnostics, tuning cliffs, CVEs/incidents, sizing math)** and **curriculum stub/unwired-chapter gaps**!

---

## 3. Subject-by-Subject Practitioner Findings

### 1. Formal Methods (`src/content/formal/01..03`) — Grade: **B**
- **Strengths:**
  - `formal/01` (`tlaPlusAndDistributedVerification.tsx`, `tlc-model-checker-internals`) provides a real runnable CLI workflow (`java -XX:+UseParallelGC -cp tla2tools.jar tlc2.TLC -workers auto -config MC.cfg Mutex.tla`), explains 64-bit Rabin fingerprint RAM packing (~125M states/GB), `SYMMETRY`, `VIEW`, `-simulate`, and dissects AWS S3/DynamoDB (35-step bug), Azure Cosmos DB, and Raft Figure 8 (`tla-plus-production-aws-cosmos-raft`).
  - `formal/03` (`satCdclAndSmtTheories.tsx`, `z3-python-walkthrough`) provides a concrete Z3 Python witness contrasting unsound `Int` vs `BitVec(32)` + `ULT` wraparound bypass, plus `s.push()`/`s.pop()` incremental solving. `hoareLogicAndInductiveVerification.tsx` bridges to FSCQ/Yggdrasil crash consistency (`crash-hoare-logic-fscq`) and AWS Zelkova (`aws-zelkova-iam-smt`).
- **Verified Gaps:**
  - **P1 · Missing Z3 / Apalache Diagnostic CLI & Timeout Triage:** `formal/03` (`satCdclAndSmtTheories.tsx`, `smt-core-theories` / `z3-python-walkthrough`) explains theory complexity and `BitVec` wraparound, but never shows how a practitioner debugs a Z3 timeout in production (`s.set("timeout", 5000)`, `z3 -st` statistics, `unsat_core()`, or why E-matching quantifier instantiation triggers infinite loops / `unknown` in `Z3`/`Apalache`).
  - **P1 · Missing TLC OOM / Disk-Swap & Symmetry-Soundness Trap:** `formal/01` (`tlc-model-checker-internals`) notes that `SYMMETRY` can break asymmetric liveness, and `formal/02` (`modelCheckingEnginesAndPdr.tsx`, `explicit-state-bfs-tlc`) mentions the RAM wall, yet neither gives the concrete TLC state-graph sizing math (`-fp` hash table sizing, `-Xmx`, disk fingerprint queue thrashing cliff) or a real `SYMMETRY` false-negative trace.
  - **P1 · Missing Real-World Security/Systems CVE Link:** `formal/03` (`z3-python-walkthrough`) shows a generic `off + len < 1024` wraparound, missing an explicit bridge to real `uint32_t`/`size_t` wraparound CVEs (e.g., heap buffer overflow patterns in C network/filesystem parsers) or `formal/05` production case studies (e.g., MongoDB Raft reconfiguration, eBPF verifier `tnum`/range-tracking soundness CVEs).

### 2. Programming Language Semantics (`src/content/plsem/01..03`) — Grade: **B+**
- **Strengths:**
  - `plsem/01` (`scopingClosuresContinuations.tsx`, `lua-upvalues-go-rust-escape` & `proper-tail-calls-vs-stack`) nails the theory-to-runtime causal bridge: Go 1.22 `loopvar` semantics fix, `go build -gcflags=-m` escape diagnostics, Lua 5.0+ open/closed `UpVal`, and `[[clang::musttail]]` / Wasm `return_call`.
  - `plsem/03` (`dynamicDispatchAndSpecialization.tsx`, `vtable-abi-and-fat-pointers` & `inline-caching-and-devirtualization`) connects `dyn Trait` 16-byte fat pointers to BTB misprediction (~14–20 cycles), polymorphic/megamorphic IC collapse, and `noalias` LLVM miscompilations caught by `MIRIFLAGS="-Zmiri-tree-borrows"` (`ownershipLifetimesAndBorrows.tsx`, `unsafe-rust-miri-stacked-borrows` & `tree-borrows-evolution`).
- **Verified Gaps:**
  - **P1 · Zero Live Compiler/Miri/Profiler Diagnostic Commands in `plsem/02..03`:** `plsem/03` discusses MIR CFG NLL (`lexical-vs-nll-lifetimes`), Polonius (`polonius-nll-problem-case-3`), monomorphization I-cache bloat (`static-vs-dynamic-dispatch`), and Miri (`unsafe-rust-miri-stacked-borrows`), yet never shows the actual practitioner commands (`cargo +nightly miri test`, `rustc --emit=mir`, `-Zpolonius`, `cargo llvm-lines` / `cargo bloat` for monomorphization binary bloat, `perf stat -e L1-icache-load-misses,branch-misses` for megamorphic vtables).
  - **P1 · Missing Production Traps & Soundness CVEs:** `plsem/02` (`typeSoundnessAndSubtyping.tsx`, `static-vs-dynamic-soundness` & `mutable-container-invariance`) misses real production variance/soundness traps (e.g., Java `ArrayStoreException` runtime tax, TypeScript unsound `method` bivariance vs `--strictFunctionTypes`, and Rust `PhantomData` variance / `'static` soundness bugs in `unsafe` crates).
  - **P1 · Unwired `plsem/05` (Effects & Stackless Coroutines):** Modern production systems run on `async`/await state machines (`Pin<&mut Future>`, self-referential borrows across `.await`, cancellation safety). Without `plsem/05` wired, Stage 6 async-runtime semantics are missing.

### 3. Quantum Computing (`src/content/quantum/01..04`) — Grade: **C+**
- **Strengths:**
  - Strong mathematical progression from Dirac/Bloch (`quantum/01`) → Bell/Teleportation/Grover (`quantum/02`) → QFT/QPE/Shor (`quantum/03`) → $T_1/T_2$ decoherence, Surface Codes, qLDPC Bivariate Bicycle codes, and 15-to-1 Magic-State Distillation (`quantum/04`).
  - `quantum/03` (`shorsAlgorithmAndCryptanalysis.tsx`, `shor-ecc-and-resource-estimates`) gives concrete resource budgets (Roetteler P-256 ~2,330 logical qubits vs Gidney–Ekerå RSA-2048 6,189 logical / ~20M physical qubits at $d=27$, 8 hrs) and bridges cleanly to NIST FIPS 203/204/205 PQC.
  - `quantum/04` (`surfaceCodesQldpcAndFtqc.tsx`, `magic-state-distillation-t-bottleneck`) quantifies the 60–75% T-factory physical qubit dominance.
- **Verified Gaps:**
  - **P1 · Almost Complete Absence of Live Simulation/Engineering Tooling (`0` CLI/code workflows in `03` and `04`):** Only 1 mention of `Stim` in prose (`quantum/01`, `clifford-group-and-gottesman-knill` notes) and basic Python matrices in `quantum/01` (`hadamard-s-t-gates`). There is **zero executable `Stim` + `PyMatching` MWPM syndrome simulation**, **zero `Qiskit`/`OpenQASM 3` transpiler T-count / CNOT-count optimization code**, and **zero noise-model / readout-mitigation diagnostics** across `quantum/01..04` (`0` `production` callouts in `01/unitaryGatesAndCliffordT.tsx`, `02/phaseKickbackAndGroverSearch.tsx`, `03/shorsAlgorithmAndCryptanalysis.tsx`, `04/surfaceCodesQldpcAndFtqc.tsx`!).
  - **P1 · Missing Real-Time Classical Control & Decoder Backlog Cliff:** `quantum/04` (`decoherenceAndEarlyQec.tsx` & `surfaceCodesQldpcAndFtqc.tsx`) discusses $T_1/T_2$ and MWPM, but omits the critical systems engineering constraint: **superconducting QEC cycles run at ~1 µs**, so if the classical FPGA/ASIC MWPM decoder latency exceeds the syndrome generation rate, the **backlog problem** (Terhal 2015 / Skoric et al. 2023) causes exponential queue blowup before non-Clifford feed-forward can occur!
  - **P1 · Missing Hardware Modalities, Cross-Talk & NISQ (`quantum/06` unwired):** Practitioners evaluating quantum roadmaps need concrete comparison tables across superconducting transmons (1 µs cycles, $10^{-3}$ 2Q error, cryostat dilution power/wiring cliff), trapped ions (ms gates, all-to-all connectivity), and neutral atoms (optical tweezer shuttling for qLDPC), plus NISQ barren-plateau traps.

### 4. Linear Algebra (`src/content/linalg/01..04`) — Grade: **B**
- **Strengths:**
  - `linalg/01` (`vectorSpacesAndMatrixMaps.tsx`, `blas-gemm-outer-product-bridge`) connects outer products directly to GotoBLAS/BLIS/cuBLAS register tiling (`mr × nr` registers).
  - `linalg/02` (`gramSchmidtQrLeastSquares.tsx`, `kappa-squared-conditioning-cliff` & `sota-blocked-lapack-tsqr-ridge`) nails the $\kappa(A)^2$ Läuchli cliff in `float64` and `float32` ($\kappa \approx 3{,}000$), plus LAPACK `DGEQRF`/`DGEQP3` and TSQR.
  - `linalg/04` (`conditioningLoraAndSvdLab.tsx`, `lora-and-deepseek-mla-sota` & `low-rank-ai-systems-trace`) gives concrete `4096×4096` BF16 sizing math (33.55 MB weights + 268 MB AdamW vs LoRA `r=16` 0.26 MB + 2.1 MB vs MLA 1.15 KB/token KV cache vs 16.4 KB MHA) and `rsLoRA` $\alpha/\sqrt{r}$ scaling.
- **Verified Gaps:**
  - **P1 · Zero Live Profiling / Runtime Diagnostics (`nsys`, `ncu`, `perf`, `torch.linalg`):** `linalg/01` (`blas-gemm-outer-product-bridge`) and `linalg/04` (`low-rank-ai-systems-trace`) explain GEMM tiling and MLA, yet never show how an engineer measures whether a matmul is **compute-bound vs HBM-bandwidth-bound** (`ncu --metrics sm__throughput.avg.pct_of_peak_sustained_elapsed,dram__throughput.avg.pct_of_peak_sustained_elapsed`), inspects OpenBLAS/MKL thread oversubscription (`OMP_NUM_THREADS` vs `OPENBLAS_NUM_THREADS`), or diagnoses rank deficiency via `torch.linalg.cond` / `torch.linalg.svdvals`.
  - **P1 · Missing Tensor Core & Low-Precision Numerical Cliffs:** `linalg/04` (`lora-and-deepseek-mla-sota`) briefly mentions BF16 merging care, but misses two major AI-infra production traps: (1) **Tensor Core dimension alignment cliffs** (odd/unpadded dimensions falling off WMMA/WGMMA fast paths, losing 3–8× TFLOPS); (2) **Cholesky/QR/SVD crashes in `float16`/`bfloat16`** (e.g., Gram matrix $X^T X$ losing positive-definiteness under BF16 7-bit mantissa truncation, causing `torch.linalg.cholesky` `RuntimeError` unless jitter $\lambda I$ is added or accumulation runs in FP32).
  - **P2 · Missing HFT / Graph / Cloud Sizing Decision Matrix:** `linalg/03` (`spectralTheoremPsdAndMarkov.tsx`, `pagerank-graph-laplacian-sota`) covers PageRank and Hessians well, but lacks a concrete practitioner decision table for sparse vs dense solvers (`scipy.sparse.linalg.cg` / Lanczos / Randomized SVD vs exact `LAPACK gesdd` memory/FLOP cliffs at $N > 10^4$).

### 5. Probability & Statistics (`src/content/probstat/01..05`) — Grade: **A-**
- **Strengths:** **Best-in-class Stage 6 coverage in this group.**
  - `probstat/01` (`bayesTheoremAndExpectation.tsx`, `base-rate-fallacy-security-alerts`) walks through exact IDS alert math (99% TPR, 0.5% FPR, 0.1% prevalence $\Rightarrow$ 16.5% PPV) and multi-signal escalation.
  - `probstat/02` (`covarianceAndHeavyTails.tsx`, `systems-tail-latency-and-file-skew` & `sota-tail-measurement-and-mitigation`) dissects `HdrHistogram`, **Coordinated Omission** (Gil Tene), Hill estimator $\hat{\alpha}$ vs naive log-log regression bias, fan-out amplification ($1 - 0.99^{100} \approx 63.4\%$), Hedged Requests, and SRPT.
  - `probstat/04` (`queueingTheoryAndPollaczekKhinchine.tsx`, `sota-tail-at-scale-scheduling`) nails $M/G/1$ Pollaczek–Khinchine variance sensitivity, Kingman $G/G/1$, and **retry-storm metastable collapse** ($\lambda \to \lambda(1+p_{\text{fail}})$ + $C_a^2$ spike).
  - `probstat/05` (`mleMapAndHypothesisTesting.tsx`, `mde-sample-size-and-cuped`; `multipleComparisonsSequentialAndAbPitfalls.tsx`, `production-ab-pitfalls-srm-simpson-interference`, `python-sequential-and-srm-audit`) provides executable Python audits, $16\sigma^2/\Delta^2$ sizing math, CUPED $(1-\rho^2)$, LIL peeking inflation, mSPRT, and SRM $\chi^2$ ($p < 0.001$ halt gate).
- **Verified Gaps:**
  - **P1 · Missing Observability Telemetry Traps (`Prometheus` / `OTel` / `DDSketch`):** While `probstat/02` (`sota-tail-measurement-and-mitigation`) covers `HdrHistogram` well, it never warns practitioners about **Prometheus `histogram_quantile()` linear interpolation error** across coarse buckets or why distributed aggregation across pods requires mergeable quantile sketches (`DDSketch` / `t-digest` / `HdrHistogram` log encoding) rather than averaging per-pod P99s (one of the most common SRE monitoring bugs at 3 AM).
  - **P1 · Missing Queueing/Stability Observability Commands:** `probstat/04` (`queueingTheoryAndPollaczekKhinchine.tsx`) lacks live system diagnostics proving Little's Law ($L = \lambda W$) and queue saturation on a real host (e.g., `/proc/pressure/cpu`, `/proc/pressure/io` PSI stalls, `ss -tin` `rtt` / `skmem` / `unacked` backlog, `perf sched latency` runqueue wait).
  - **P2 · Unwired `probstat/07` (MCMC / Bootstrap / Regression Diagnostics):** Practical production statistics (nonparametric bootstrap CIs for heavy-tailed P99 deltas where CLT fails, Bayesian A/B MCMC convergence diagnostics $\hat{R}$ / ESS) sit in unwired `probstat/07`.

### 6. Optimization (`src/content/optim/01..03`) — Grade: **B**
- **Strengths:**
  - `optim/02` (`integerProgrammingAndScheduling.tsx`, `cluster-scheduling-milp-formulation` & `branch-and-bound-python-walkthrough`) provides a crisp MILP model for Kubernetes/TetriSched multi-resource pod scheduling, disaggregated Big-M cuts ($x_{i,m} \le y_m$), symmetry-breaking ($y_1 \ge y_2 \ge \dots$), Dual Simplex warm-starts, and eager bound pruning.
  - `optim/03` (`firstOrderAndCurvatureMethods.tsx`, `adamw-diagonal-preconditioning-decoupled-decay`, `muon-orthogonalized-momentum-newton-schulz`, `lbfgs-two-loop-quasi-newton`) compares SGD+NAG ($1d$), AdamW ($2d$ + 12 B/param state tax), Muon ($1d$, 5-step quintic Newton–Schulz $UV^T$ in BF16), and L-BFGS ($2md$) in a clean decision table.
- **Verified Gaps:**
  - **P1 · Solver Name-Dropping Without Executable Solver/Debug Workflow (`optim/02`):** `linearProgrammingAndSolvers.tsx` (`simplex-vs-ipm-scaling-comparison`) mentions `PDLP`, `HiGHS`, and `Gurobi` in a callout, and `integerProgrammingAndScheduling.tsx` implements a toy Python branch-and-bound loop, yet there is **zero executable `scipy.optimize.milp` (HiGHS) or `CVXPY` example**, and **zero debugging workflow for infeasible/unbounded production models** (such as computing an **Irreducible Inconsistent Subsystem (IIS)**, diagnosing `1e-9` primal/dual tolerance scaling failures when mixing `$10^9` revenue with `10^{-4}` latencies, or Big-M numerical instability).
  - **P1 · Missing Distributed / Large-Scale Optimizer Systems Traps (`optim/03`):** `adamw-diagonal-preconditioning-decoupled-decay` mentions the 12 B/param memory tax, but lacks the causal systems bridge to **ZeRO-1/2/3 / FSDP sharding**, **BF16 master-weight rounding-stagnation cliff** (why weights freeze when $|\alpha \cdot \text{update}| < 2^{-8}|w|$ without FP32 master weights or stochastic rounding), and **gradient accumulation / global batch-size $\sqrt{B}$ vs linear LR scaling**.
  - **P1 · 3-Chapter Stub (`optim/04..05` unwired) & Bottom-Missing:** Starts at convex sets/cones without multivariate calculus / line-search / Armijo backtracking basics, and omits ADMM/augmented Lagrangian consensus optimization used in cloud traffic engineering (e.g., Google B4 / SWAN WAN TE LP).

### 7. Information Theory (`src/content/infotheory/01..03`) — Grade: **B+**
- **Strengths:**
  - `infotheory/01` (`klDivergenceAndMutualInfo.tsx`, `cross-entropy-mle-lse-stability`) catches the real PyTorch `F.cross_entropy` nats-vs-bits & double-softmax bug.
  - `infotheory/02` (`arithmeticCodingAndAns.tsx`, `tans-zstd-fse-code-walkthrough` & `entropy-coder-tradeoff-sota`) dissects `zstd` FSE `FSE_decode_t` (`tableLog ∈ [5,9]`, 2 KB L1-resident LUT, 3-stream ILP) and contrasts Huffman (~1,800 MB/s), SIMD `rANS` (~1,600 MB/s), `tANS`/FSE (~1,200 MB/s), Range (~280 MB/s), and CABAC (~95 MB/s).
  - `infotheory/03` (`errorCorrectionAndModernFec.tsx`, `hamming-distance-sphere-packing`, `ldpc-llr-minsum-code`, `production-fec-stack-sota`) bridges SECDED DRAM MCEs, Ceph/S3 `ISA-L` AVX-512 `vgf2p8affineqb` GF($2^8$) Reed–Solomon, Azure LRC $(12,2,2)$ rebuild bandwidth halving, NVMe 4 KiB QC-LDPC soft-LLR retries, and 400G/800G `RS(544, 514)` (<100 ns).
- **Verified Gaps:**
  - **P1 · Zero Live Storage/Compression/Link CLI Diagnostics (`infotheory/02..03`):** Despite rich prose on `zstd`, DRAM SECDED, NVMe LDPC, and 400G/800G optical FEC, there is **not a single live CLI command** showing practitioners how to inspect these invariants in production: e.g., `zstd -lv` / `zstd --train` (dictionary training for small JSON/RPC payloads where per-message headers kill compression), `edac-util -v` / `rasdaemon` (SECDED CE vs UCE MCE counts), `nvme smart-log` / `smartctl -x` (media/ECC error counters), or `ethtool -I` / FEC corrected vs uncorrected block counters on 100G/400G NICs.
  - **P1 · Missing Operational Compression & FEC Traps:**
    - `infotheory/02` omits **small-payload header overhead & compression-bomb / entropy-oracle side-channel traps** (CRIME/BREACH length leaks over TLS + gzip, zstd dictionary memory footprint).
    - `infotheory/03` (`errorCorrectionAndModernFec.tsx`, `ldpc-llr-minsum-code` & `production-fec-stack-sota`) omits **LDPC error floors** (trapping sets causing BER plateaus below waterfall), **correlated burst errors** breaking memoryless BSC assumptions (`noisyChannelsAndShannonLimit.tsx` notes it in an invariant callout, but `errorCorrectionAndModernFec.tsx` never shows interleaving/CRC+FEC framing), and **Reed–Solomon write amplification** on small random overwrites vs append-only erasure-coded stripes.
  - **P1 · 3-Chapter Stub (`infotheory/04..05` unwired):** Differential entropy and **Rate-Distortion Theory** ($R(D)$) — the exact foundation for lossy media codecs and LLM weight/KV-cache quantization lower bounds — are missing from the wired curriculum.

---

## 4. Prioritized Remediation Plan (Exact File Paths & Slide IDs)

### P0 — Must-Fix (Structural Integrity & Anti-Stub Floor)
1. **Wire and blueprint-sync existing Tier-1 chapters to meet the `5–7 ch` math/theory floor (`GUIDANCE.md §2`):**
   - Inspect, verify, and wire `formal/04..05` into `src/content/formal/index.ts` and `curriculum/formal-methods.md`.
   - Inspect, verify, and wire `plsem/04..05` into `src/content/plsem/index.ts` and `curriculum/programming-language-semantics.md`.
   - Inspect, verify, and wire `quantum/05..06` into `src/content/quantum/index.ts` and `curriculum/quantum-computing.md`.
   - Inspect, verify, and wire `linalg/05..06` into `src/content/linalg/index.ts` and `curriculum/linear-algebra.md`.
   - Inspect, verify, and wire `probstat/06..07` into `src/content/probstat/index.ts` and `curriculum/probability-and-statistics.md`.
   - Inspect, verify, and wire `optim/04..05` into `src/content/optim/index.ts` and `curriculum/optimization.md`.
   - Inspect, verify, and wire `infotheory/04..05` into `src/content/infotheory/index.ts` and `curriculum/information-theory.md`.

### P1 — High-Impact Practitioner Upgrades (Exact Target Slides)
1. **Quantum (`quantum/01..04`) Live QEC/Compiler Tooling & Decoder Backlog:**
   - `src/content/quantum/01-qubits-bloch-clifford-gates/unitaryGatesAndCliffordT.tsx` (`sota-nisq-vs-ftqc-magic-states`): Add `CodeWalkthrough` or `production` callout showing real transpiler T-count / 2Q-gate minimization (`qiskit.transpile` / `OpenQASM 3` basis decomposition) and NISQ gate-error compounding math.
   - `src/content/quantum/04-noise-surface-codes-qldpc/surfaceCodesQldpcAndFtqc.tsx` (`threshold-theorem-exponential-suppression` & `magic-state-distillation-t-bottleneck`): Add executable `Stim` + `PyMatching` MWPM threshold snippet and add a `pitfall` callout on the **~1 µs classical decoder backlog cliff** (syndrome queue explosion before non-Clifford feed-forward).
2. **Optimization (`optim/02..03`) Real Solver CLI, Scaling Cliffs & Distributed Training Precision:**
   - `src/content/optim/02-linear-integer-programming/linearProgrammingAndSolvers.tsx` (`simplex-vs-ipm-scaling-comparison`): Add runnable `scipy.optimize.milp` (HiGHS) / `CVXPY` example + `production`/`pitfall` guidance on **coefficient scaling (`1e9` vs `1e-4` ill-conditioning)** and **IIS (`compute_IIS`) infeasibility triage**.
   - `src/content/optim/03-duality-kkt-first-order-methods/firstOrderAndCurvatureMethods.tsx` (`adamw-diagonal-preconditioning-decoupled-decay`): Add BF16 master-weight precision-loss cliff (underflow stalling updates) and ZeRO/FSDP optimizer-state sharding math.
3. **Linear Algebra (`linalg/01..04`) GPU/BLAS Profiling & Quantization Cliffs:**
   - `src/content/linalg/01-vector-spaces-linear-maps/vectorSpacesAndMatrixMaps.tsx` (`blas-gemm-outer-product-bridge`): Add live profiling commands (`ncu` compute vs DRAM throughput, `OPENBLAS_NUM_THREADS=1` oversubscription check) and **Tensor Core multiple-of-8/16 alignment cliff**.
   - `src/content/linalg/04-svd-low-rank-lora-conditioning/conditioningLoraAndSvdLab.tsx` (`lora-and-deepseek-mla-sota`): Add `torch.linalg.svdvals` / `cond` diagnostic and FP16/BF16 Gram-matrix Cholesky instability cliff.
4. **Information Theory (`infotheory/02..03`) Live Compression/FEC CLI & Operational Traps:**
   - `src/content/infotheory/02-source-coding-huffman-ans/arithmeticCodingAndAns.tsx` (`entropy-coder-tradeoff-sota`): Add `zstd -lv` frame inspection & `zstd --train` dictionary sizing for small RPC/JSON records, plus CRIME/BREACH compression side-channel trap.
   - `src/content/infotheory/03-channel-capacity-fec-ldpc/errorCorrectionAndModernFec.tsx` (`hamming-distance-sphere-packing` & `production-fec-stack-sota`): Add live hardware diagnostics (`edac-util -v` / `rasdaemon`, `nvme smart-log`, `ethtool` FEC counters) and explain **LDPC trapping-set error floors** + **RS small-write RMW amplification**.
5. **PL Semantics (`plsem/02..03`) & Formal Methods (`formal/01..03`) Live Diagnostics & CVEs:**
   - `src/content/plsem/03-dispatch-ownership-borrows/dynamicDispatchAndSpecialization.tsx` (`static-vs-dynamic-dispatch`) & `ownershipLifetimesAndBorrows.tsx` (`unsafe-rust-miri-stacked-borrows`): Add `cargo bloat` / `cargo llvm-lines`, `perf stat` I-cache/BTB counters, and `cargo +nightly miri test` CLI flags (`-Zmiri-tree-borrows`, `-Zmiri-symbolic-alignment-check`).
   - `src/content/plsem/02-type-systems-hindley-milner/typeSoundnessAndSubtyping.tsx` (`static-vs-dynamic-soundness` & `mutable-container-invariance`): Add real-world variance/soundness bugs (Java `ArrayStoreException`, TypeScript `--strictFunctionTypes`, Rust `PhantomData` variance).
   - `src/content/formal/03-smt-z3-inductive-proofs/satCdclAndSmtTheories.tsx` (`z3-python-walkthrough`): Add Z3 timeout / `unsat_core()` / quantifier E-matching loop triage (`z3 -st`) and connect the `BitVec(32)` wraparound to real C parser CVEs.
6. **Probability & Statistics (`probstat/02,04`) Observability Traps:**
   - `src/content/probstat/02-distributions-heavy-tails/covarianceAndHeavyTails.tsx` (`sota-tail-measurement-and-mitigation`): Add **Prometheus `histogram_quantile()` bucket interpolation error** and `DDSketch` / `HdrHistogram` fleet aggregation rules.
   - `src/content/probstat/04-markov-chains-queueing-theory/queueingTheoryAndPollaczekKhinchine.tsx` (`utilization-knee-and-server-pooling`): Add live host queueing diagnostics (`/proc/pressure/{cpu,io}`, `ss -tin`, `perf sched latency`).

### P2 — Polish
- Add a cross-domain **"Apply Tomorrow" Sizing & Decision Matrix** slide to `linalg/04` (dense LAPACK vs randomized SVD vs sparse CG/Lanczos by $N, \text{nnz}, \kappa$) and `formal/02` (TLC RAM fingerprint sizing + Alloy scope vs IC3/PDR vs Z3).
- Normalize `production` callout density in `quantum/01..04` (currently 3 across 8 decks vs 9–11 in `probstat`/`plsem`).


---
