# 4-Persona Independent Audit — Discrete Mathematics (`discrete/01..07`)

> Generated independently per `REVIEW_GUIDANCE.md` (6-Stage Full-Spectrum Mandate).

---

## Persona 1 — Tenured CS Professor / PhD PC Chair

# Persona 1 Audit — Tenured CS Professor / PhD PC Chair (`Discrete Mathematics: discrete/01..07`)

**Target Audit Group:** `src/content/discrete/index.ts`, `curriculum/discrete-mathematics.md`, and `src/content/discrete/01..07/` (7 chapters, 14 topics, 27 derivations, 7 interactive POE labs)  
**PhD Qual Readiness Grade:** **`A-`**

---

## 1. Executive Verdict & 3-Failure-Mode Check

This 7-chapter Discrete Mathematics track delivers rigorous, proof-driven undergraduate-through-graduate CS foundations with strong separation between universal mathematical principles and hardware/software implementation quirks. Every chapter builds cleanly from first principles to formal derivations, interactive Predict–Observe–Explain (POE) labs, and systems/theory applications.

- **Bottom-Missing:** **None.** All 7 chapters open with foundational definitions and concrete small-state examples (truth tables in `01`, parity/contrapositive in `02`, set bitmasks in `03`, sum/product trees in `04`, Euclidean division in `05`, Handshaking Lemma in `06`, Big-$O$ quantifier limits in `07`).
- **Middle-Compressed:** **Mild.** Two sub-areas advertised by chapter/module titles or summaries are compressed or skipped: (1) **Miller–Rabin primality testing** is advertised in `src/content/discrete/index.ts` (`"CRT/Miller–Rabin"`) yet never taught in Ch 05; (2) **First-Order Resolution** (Skolemization + Unification) is omitted between FOL quantifiers (`1.2.1`) and propositional resolution (`1.2.2`) inside `predicateLogicResolution.tsx`, and **Exponential Generating Functions (`EGFs`)** are compressed into one panel on `egf-and-fft-sota` (`04`).
- **Top-Missing:** **Mild-to-Moderate on 2021–2026 research lineage.** Landmark 1930s–2010s theory and systems lineages are well cited and authentic, and 2020–2021 milestones (`CALM` 2020, `Lean 4` 2021) appear, but **2022–2026 TCS/formal-methods breakthroughs** (e.g., Chen et al. FOCS 2022 $m^{1+o(1)}$ bipartite matching, `cvc5` 2022, `cake_lpr` 2021, `egg`/`egglog` 2021–2023) are missing.

---

## 2. Strengths (Verified Across All 7 Chapters)

1. **Canonical Stack & Chapter Budget (`7 ch`):** Matches the `5–7 ch` math/theory budget (`REVIEW_GUIDANCE.md §1`) across Logic/SAT (`01`), Proofs/Induction (`02`), Sets/Relations/Posets/Lattices (`03`), Combinatorics/Generating Functions (`04`), Modular Number Theory/CRT (`05`), Graphs/Planarity/Coloring/Matchings (`06`), and Asymptotics/Recurrences/Master/Akra–Bazzi (`07`).
2. **Principle vs. Implementation Separation ("Three Layers of Truth"):** Consistently isolates mathematical invariants from language/hardware behavior—e.g., mathematical conjunction vs. short-circuit `&&` (`01/propositionalLogicCnf.tsx:propositions-connectives-truth`), IEEE-754 dyadic rationals vs. $\sqrt{2} \notin \mathbb{Q}$ (`02/deductiveProofMethods.tsx:irrationality-of-sqrt2`), Binet IEEE-754 precision failure at $F_{71}$ vs. exact integer doubling/matrix powering (`04/inclusionExclusionAndGeneratingFunctions.tsx:ogf-fibonacci-closed-form`, `07/asymptoticAnalysisAndLinearRecurrences.tsx:fibonacci-binet-and-matrix-exponentiation`), Euclidean `mod` vs. C/Java/Rust truncated `%` (`05/divisibilityBezoutEuclidean.tsx:divisibility-division-algorithm`), `uint64_t` `(a * b) % m` pre-modulo overflow (`05/divisibilityBezoutEuclidean.tsx:check-binary-gcd-and-overflow`), and timing side channels in Euclidean/Binary GCD vs. `safegcd` (`05/divisibilityBezoutEuclidean.tsx:binary-gcd-stein-internals`).
3. **Strong Lower Bounds & Impossibility Coverage:** Explicitly proves Turing Halting diagonalization (`02/deductiveProofMethods.tsx:cs-contradiction-halting-lower-bounds`), Cantor's Theorem $|S| < |\mathcal{P}(S)|$ (`03/setsFunctionsEquivalence.tsx:cantor-uncountability-diagonalization`), lossless compression impossibility (`04/enumerativeCountingAndPigeonhole.tsx:birthday-paradox-and-lossless-compression`), $K_5 / K_{3,3}$ Euler planarity obstructions (`06/planarityColoringMatching.tsx:kuratowski-k5-k33`), and $\Omega(n \log n)$ comparison-sorting decision-tree lower bound (`07/asymptoticAnalysisAndLinearRecurrences.tsx:stirling-approximation-and-growth-chart`).
4. **Technical Hygiene & Zero Fabricated Citations:** All 27 `<Derivation>` components set `revealAllByDefault={false}`; all 7 interactive labs honor `useSlidePlayback().reducedMotion` and place a question stem directly above `Predict:` buttons; all `<Callout kind>` values belong to `'invariant' | 'production' | 'pitfall' | 'research'`; zero `<Fragment>` tags appear inside `notes`; zero `fragments: N` mismatches; and all cited papers/textbooks verified real.

---

## 3. Verified Gaps & Precision Findings

### P0 — Must-Fix (Mathematical Errors & Broken Curriculum Promises)

1. **König Duality Proof Bug (`06-graph-theory-trees-matchings/planarityColoringMatching.tsx`, slide `halls-marriage-konig`, lines 750–758):**
   - *Issue:* The derivation starts the alternating BFS tree from a **single** unmatched vertex $u_0 \notin V(M)$ (`M maximum matching, u₀ ∉ V(M) ⇒ alternating tree T = (S ⊆ L, T_R = N(S) ⊆ R)`), and claims in Step 3 that `C = (L \ S) ∪ T_R` certifies `ν(G) = τ(G)`.
   - *Why It Fails:* Starting BFS from a single $u_0$ yields a valid Hall obstruction witness ($|S| = 1 + |T_R| > |N(S)|$), **but fails König's equality $|C| = |M|$ whenever a second unmatched vertex $u_1 \in L \setminus S$ exists** (since $u_1$ adds $+1$ to $|L \setminus S|$ without a matching edge, making $|C| > |M|$).
   - *Fix:* Specify that for König's cover $C = (L \setminus S) \cup T_R$, the alternating BFS forest must start from **all** unmatched vertices $U_0 = L \setminus V(M)$ simultaneously (so every vertex in $L \setminus S$ is matched, giving $|C| = |L \setminus S| + |T_R| = |M|$).

2. **Lossless Compression SVG Domain/Slot Mismatch (`04-combinatorics-generating-functions/enumerativeCountingAndPigeonhole.tsx`, `CompressionPigeonholeSvg`, lines 353–389, slide `birthday-paradox-and-lossless-compression`):**
   - *Issue:* The left box sets the domain to `All L-bit Files (Domain): |Inputs| = 2^L`, while the bottom line of the right box states: `"Even allowing length ≤ L: shrinking 1 file leaves ≤ 2^L − 2 slots for 2^L − 1 files!"`
   - *Why It Fails:* If the domain is *only* $\{0,1\}^L$ ($2^L$ files) and outputs may have length $\le L$, there are $2^{L+1} - 1$ output slots—shrinking 1 $L$-bit file leaves $2^L$ length-$L$ slots for the remaining $2^L - 1$ $L$-bit files! The conservation argument only holds when the domain is **all files of length $\le L$** ($\{0,1\}^{\le L}$, size $2^{L+1}-1$): mapping any file into $\{0,1\}^{<L}$ leaves at most $2^L - 2$ shorter slots for the $2^L - 1$ inputs of length $< L$, forcing at least one shorter input to expand to length $L$.
   - *Fix:* Clarify `"Over all files of length ≤ L: shrinking any file into < L leaves ≤ 2^L − 2 shorter slots for the 2^L − 1 files already of length < L (forcing expansion!)."`

3. **Unfulfilled Subject Advertisement for Miller–Rabin (`src/content/discrete/index.ts:15` vs. `05-modular-number-theory-crt/`):**
   - *Issue:* `src/content/discrete/index.ts` explicitly advertises `Modular Number Theory & CRT/Miller–Rabin`, yet Miller–Rabin is only name-dropped once in `notes` of `fermatEulerCrtRsa.tsx:464` (`"motivating Miller–Rabin!"`) with zero slides, formal strong-pseudoprime analysis, or error bound ($4^{-k}$).
   - *Fix:* Either add a dedicated slide in `fermatEulerCrtRsa.tsx` Section `5.2.1` or `5.2.3` proving the Miller–Rabin nontrivial-square-root-of-1 witness check ($a^{2^r d} \equiv 1 \pmod n$ with no $-1$ predecessor) and $1/4$ witness bound (Rabin 1980; Miller 1976), or remove `Miller–Rabin` from `src/content/discrete/index.ts:15`. (Adding the slide is strongly preferred for PhD qual completeness.)

---

### P1 — High-Impact Academic Rigor & Missing Canonical Theory

1. **Knaster–Tarski vs. Kleene Fixed-Point Conflation (`03-sets-relations-posets-lattices/posetsTopoSortLattices.tsx`, slide `knaster-tarski-dataflow`, lines 1171–1249):**
   - *Gap:* Pairs `Kleene / Finite-Height Convergence Bound` (`Derivation`) with `Knaster–Tarski Fixed-Point Theorem (1955)` (`Callout`) without separating their hypotheses. Knaster–Tarski applies to **any** monotone map on a **complete lattice** (even infinite-height or non-continuous, yielding $\text{lfp}(F) = \bigsqcap \{x \mid F(x) \le x\}$ non-constructively), whereas iterative convergence from $\bot$ in $\omega$ steps ($\bigsqcup_{n \ge 0} F^n(\bot)$) is **Kleene's Fixed-Point Theorem** and requires **Scott/$\omega$-continuity** (automatically satisfied when $L$ has finite ascending chain height $h(L)$).
   - *Fix:* Add an explicit model-hypothesis bullet separating Kleene ($\omega$-continuity / finite height $\implies$ constructive $\le h|V|$ convergence) from Knaster–Tarski (complete lattice + monotonicity alone $\implies$ existence of complete lattice of fixed points).

2. **Missing First-Order Lifting, Completeness/Undecidability & Resolution Lower Bound (`01-propositional-predicate-logic/predicateLogicResolution.tsx`):**
   - *Gap:* Section `1.2.2` (`propositional-resolution-rule`) is inside `predicateLogicResolution.tsx` right after FOL quantifiers (`1.2.1`), yet covers **only propositional resolution**. For a PhD qual:
     - Never explains how FOL lifts to clausal form via **Skolemization + Prenex Normal Form + Herbrand / Most General Unifier (MGU)** (Robinson 1965).
     - States propositional Resolution refutation completeness without a proof sketch (induction on number of variables / semantic trees).
     - Omits **Church–Turing Undecidability of FOL validity** (Entscheidungsproblem, 1936) vs. **Gödel's Completeness Theorem (1929)**—contrasting decidable SAT (NP-complete) against undecidable FOL.
     - Omits **Haken's (1985) exponential Resolution lower bound** ($2^{\Omega(n)}$ on Pigeonhole formulas) and why extension variables (`Tseitin` / `RAT` in `DRAT`) bypass tree/general resolution limits.
   - *Fix:* Add a slide in `1.2.2` on *Lifting Resolution to FOL (Skolemization & Unification) vs. Decidability Boundaries*, plus a concise proof sketch of refutation completeness and Haken's PHP lower bound in `1.2.2`/`1.2.3`.

3. **Missing Fundamental Theorem of Arithmetic (Uniqueness Proof) (`02-proof-techniques-induction/` & `05-modular-number-theory-crt/`):**
   - *Gap:* Ch 02 (`inductionAndStructuralProofs.tsx:strong-induction-complete-history`) proves *existence* of prime factorization by Strong Induction, and Ch 05 (`divisibilityBezoutEuclidean.tsx:bezout-identity-well-ordering`, `notes`) proves Euclid's Lemma ($p \mid ab \implies p \mid a \lor p \mid b$), yet **the Fundamental Theorem of Arithmetic (uniqueness up to ordering) is never stated or proved**.
   - *Fix:* Add a formal `Derivation` or slide corollary immediately following `bezout-identity-well-ordering` in `05-modular-number-theory-crt/divisibilityBezoutEuclidean.tsx` deriving uniqueness via Euclid's Lemma + WOP/induction.

4. **Missing Cantor–Bernstein–Schröder (CBS) Theorem & Rigorous $|\mathbb{Q}| = |\mathbb{N}|$ (`03-sets-relations-posets-lattices/setsFunctionsEquivalence.tsx`, slide `cantor-uncountability-diagonalization`):**
   - *Gap:* States $|\mathbb{N}| = |\mathbb{Z}| = |\mathbb{Q}| = \aleph_0$ in `CantorDiagonalizationSvg` (`"Order by sum (p + q) = 2, 3, 4... ⇒ bijection to ℕ"`), which omits signs ($-\mathbb{Q}$) and reduced-fraction collisions ($1/2 = 2/4$). Without the **Cantor–Bernstein–Schröder Theorem** ($|A| \le |B| \land |B| \le |A| \implies |A| = |B|$), students cannot rigorously prove $|\mathbb{Q}| = |\mathbb{N}|$ or $|\mathbb{R}| = |\mathcal{P}(\mathbb{N})|$ from two-way injections.
   - *Fix:* Add CBS theorem statement + injection-pair proof intuition for $|\mathbb{Q}| = |\mathbb{N}|$ in `setsFunctionsEquivalence.tsx` (`3.1.1`).

5. **Missing Proof of $\text{Weak Induction} \iff \text{Strong Induction} \iff \text{WOP}$ (`02-proof-techniques-induction/inductionAndStructuralProofs.tsx`, slide `well-ordering-principle-equivalence`):**
   - *Gap:* Slide `well-ordering-principle-equivalence` asserts `Three-Way Equivalence (Weak Induction ⇔ Strong Induction ⇔ WOP)`, while only Weak $\iff$ Strong is sketched in `notes` (`strong-induction-complete-history`). The minimal-counterexample proof of $\text{WOP} \implies \text{Weak Induction}$ and $\text{Strong Induction} \implies \text{WOP}$ (via contrapositive on $\forall n,\, n \notin S$) is missing.
   - *Fix:* Add a compact 3-step `Derivation` or `notes` proof closing the $\text{WOP} \iff \text{Induction}$ cycle, plus a formal definition of **Well-Founded Relations** (no infinite descending chains) for $\mathbb{N}^k$ lexicographic termination.

6. **EGF Compression & Missing 2021–2026 Research Lineage Across Chapters:**
   - *EGFs (`04/inclusionExclusionAndGeneratingFunctions.tsx:egf-and-fft-sota`):* Give Exponential Generating Functions a dedicated worked slide/derivation (e.g., Bell numbers $\hat{B}(x) = e^{e^x - 1}$ or labeled derangements $\hat{D}(x) = e^{-x}/(1-x)$ step-by-step) instead of a 1-card summary.
   - *2021–2026 SOTA Citations:*
     - `01/predicateLogicResolution.tsx:sota-cdcl-drat-and-smt-bridge`: Cite `cvc5` (Barbosa et al., TACAS 2022) and verified DRAT checker `cake_lpr` (Tan et al., TACAS 2021).
     - `03/setsFunctionsEquivalence.tsx:union-find-equivalence-closure`: Cite `egg` (Willsey et al., POPL 2021) and `egglog` (Zhang et al., PLDI 2023) where e-graph equality saturation is already referenced.
     - `06/planarityColoringMatching.tsx:halls-marriage-konig`: Cite the landmark almost-linear-time Max-Flow / Bipartite Matching algorithm $O(m^{1+o(1)})$ (Chen, Kyng, Liu, Peng, Probst Gutenberg, & Sachdeva, FOCS 2022) alongside Hopcroft–Karp (1973).

---

### P2 — Polish & Minor Precision Refinements

1. **4-Color SVG Configuration Count Attribution (`06-graph-theory-trees-matchings/planarityColoringMatching.tsx`, `KempeChainSvg`, lines 282–285):**
   - `KempeChainSvg` labels the bottom box `4-Color Theorem (Appel–Haken 1976 / Coq 2008)` with subtext `633 reducible configs close proof`. Appel & Haken (1977) used 1,936 (later 1,482) configurations; **633** is specifically Robertson–Sanders–Seymour–Thomas (1997), as correctly stated in the slide's `Callout` (`line 676`). Update the SVG subtext to `"RSST (1997): 633 reducible configs; Coq (2008) verified"`.
2. **Hierholzer Code Complexity Mismatch (`06-graph-theory-trees-matchings/graphsEulerTrees.tsx`, slide `eulerian-circuits-hierholzer`, line 312):**
   - `HIERHOLZER_CODE` uses `adj[v].remove(u)` on a Python list, which is $O(\deg(v))$ ($O(|V||E|)$ total), contradicting the slide title `Hierholzer’s O(|V| + |E|) Algorithm` unless lazy edge-ID marking (`used[edge_id]`) is shown in the code itself (currently only mentioned in `notes`). Adding an `edge_id` visited check makes the code genuinely $O(|V|+|E|)$.
3. **Functional Completeness & Complex Characteristic Roots:**
   - Add a brief callout/panel on **Functional Completeness** ($\{\neg, \land\}$, NAND/NOR) in `01/propositionalLogicCnf.tsx:equivalence-laws-de-morgan`.
   - Mention **complex conjugate roots** ($r = \rho e^{\pm i\theta} \implies \rho^n(A\cos n\theta + B\sin n\theta)$) in `notes` of `07/asymptoticAnalysisAndLinearRecurrences.tsx:linear-homogeneous-characteristic-roots`.
4. **Dilworth–Mirsky Duality Note (`03-sets-relations-posets-lattices/posetsTopoSortLattices.tsx:extrema-chains-dilworth`):**
   - Pair Dilworth's Theorem with its constructive dual **Mirsky's Theorem (1971)** (longest chain = minimum antichain partition, proved by assigning each $x$ its maximum-chain height) and cross-link the König/Hall proof in Ch 06.

---

## 4. Exact Remediation Locations Summary

| Priority | File & Location | Concrete Remediation |
|---|---|---|
| **P0** | `06-graph-theory-trees-matchings/planarityColoringMatching.tsx` (`halls-marriage-konig`, L750–758) | Grow alternating BFS forest from **all** unmatched $U_0 = L \setminus V(M)$ (not single $u_0$) so $C = (L \setminus S) \cup T_R$ achieves $\|C\| = \|M\|$. |
| **P0** | `04-combinatorics-generating-functions/enumerativeCountingAndPigeonhole.tsx` (`CompressionPigeonholeSvg`, L388) | Fix domain wording for `≤ L` non-expansion: domain must be $\{0,1\}^{\le L}$, where shrinking a file into $< L$ leaves $\le 2^L - 2$ slots for the $2^L - 1$ files of length $< L$. |
| **P0** | `05-modular-number-theory-crt/fermatEulerCrtRsa.tsx` + `src/content/discrete/index.ts:15` | Add a Miller–Rabin strong pseudoprime & $1/4$ witness-bound slide in Ch 05 (or remove `Miller–Rabin` from `discrete/index.ts`). |
| **P1** | `03-sets-relations-posets-lattices/posetsTopoSortLattices.tsx` (`knaster-tarski-dataflow`, L1183–1215) | Separate Kleene's constructive $\omega$-continuous/finite-height iteration from Knaster–Tarski's complete-lattice fixed-point theorem. |
| **P1** | `01-propositional-predicate-logic/predicateLogicResolution.tsx` (`1.2.2`, `1.2.3`) | Add FOL Skolemization/MGU unification, Church–Turing FOL undecidability vs. Gödel completeness, propositional resolution completeness sketch, Haken (1985) PHP bound, and `cvc5`/`cake_lpr` (2021–2022) citations. |
| **P1** | `05-modular-number-theory-crt/divisibilityBezoutEuclidean.tsx` (`bezout-identity-well-ordering`) | State and prove **Fundamental Theorem of Arithmetic** uniqueness via Euclid's Lemma. |
| **P1** | `03-sets-relations-posets-lattices/setsFunctionsEquivalence.tsx` (`cantor-uncountability-diagonalization`, `union-find-equivalence-closure`) | Add Cantor–Bernstein–Schröder Theorem + rigorous $\|\mathbb{Q}\| = \|\mathbb{N}\|$ injection argument; cite `egg` (2021) / `egglog` (2023). |
| **P1** | `02-proof-techniques-induction/inductionAndStructuralProofs.tsx` (`well-ordering-principle-equivalence`) | Prove $\text{WOP} \iff \text{Induction}$ and formally define Well-Founded Relations. |
| **P1** | `04-combinatorics-generating-functions/inclusionExclusionAndGeneratingFunctions.tsx` (`4.2.3`) | Expand EGFs from 1 card into a worked derivation (e.g., Derangements $\hat{D}(x) = e^{-x}/(1-x)$ / Bell numbers). |
| **P1** | `06-graph-theory-trees-matchings/planarityColoringMatching.tsx` (`halls-marriage-konig`) | Cite Chen et al. (FOCS 2022) $O(m^{1+o(1)})$ max-flow / bipartite matching breakthrough. |
| **P2** | `06-.../planarityColoringMatching.tsx:282-285`, `06-.../graphsEulerTrees.tsx:312`, `01-.../propositionalLogicCnf.tsx`, `07-.../asymptoticAnalysisAndLinearRecurrences.tsx` | Fix `KempeChainSvg` RSST attribution; use `edge_id` visited array in `HIERHOLZER_CODE` for true $O(\|V\|+\|E\|)$; add Functional Completeness, complex LHR roots, and Mirsky's Theorem notes. |


---

## Persona 2 — Principal Engineer Consumer

# Persona 2 — Principal Engineer Consumer Audit: Discrete Mathematics (`discrete/01..07`)

**Scope Audited:** `curriculum/discrete-mathematics.md`, `src/content/discrete/index.ts`, and all 7 chapters `src/content/discrete/01..07/` (`index.ts`, all 14 topic `.tsx` decks, and all 7 `labs/*.tsx` files).

---

## Executive Verdict & Consumer Grade

- **Consumer Grade:** **`B+`**
- **Consumer Verdict:** As a Staff/Principal engineer reading cold to rebuild fundamentals and keep a sharp reference, Chapters `01–07` are unusually well-structured across **Stages 1–4 (Basics → Formal Theory → Core Mechanisms → Edge Cases)**. Every chapter builds visual first-principles intuition before formal `<Derivation>` proofs and concrete `<CodeWalkthrough>` / `<StateTrace>` implementations, and all 7 interactive `CustomLab` simulators cleanly enforce Predict–Observe–Explain (POE) stems above `Predict:` buttons and honor `useSlidePlayback().reducedMotion`. Zero fabricated papers were found, and structural metadata (`fragments: N`, `<Fragment>` not in `notes`, `<Derivation revealAllByDefault={false}>`, `<Callout kind>`) is completely clean.
- **Why not `A` / `A-`?** The handbook suffers from **(1) unclosed prerequisites and jargon leaks** (most notably `NP-complete`/`coNP-hard` and `Polynomial Hierarchy` in Ch 1, undefined `O(α(n))` in Ch 3, Fermat's Little Theorem used in Ch 4 before Ch 5, incomplete Ch 5 `prerequisites`, and completely omitted `prerequisites` arrays on all 6 sections of Ch 6); **(2) three concrete technical accuracy defects** (`cake_lpr` / "polynomial time" in Ch 1, advertised `Miller–Rabin` missing in Ch 5, and `O(|V|+|E|)` Hierholzer title vs. $O(\deg v)$ `list.remove(u)` code in Ch 6); **(3) SVG text overflows** in Ch 2, Ch 4, and Ch 6; and **(4) Top-Missing Stage 5 (2024–2026 SOTA) & Stage 6 (Staff Decision Matrices / Sizing Math)** across Ch 2, 4, 5, 6, and 7.

---

## 1. Verified Strengths (Stages 1–4 & Engineering Craft)

- **Clean Structural & Engine Hygiene:** Verified across all 183 non-option IDs in `01..07`: `0` duplicate IDs, `0` `fragments: N` mismatches, `0` `<Fragment>` tags inside `notes`, `0` `<Derivation>` blocks missing `revealAllByDefault={false}`, `0` invalid `<Callout kind>` values, and all 7 labs (`LogicTruthSatLab`, `InductionProofTreeLab`, `PosetLatticeHasseLab`, `CombinatoricsGenFuncLab`, `ModularCrtNumberLab`, `GraphColorMatchingLab`, `RecurrenceTreeMasterLab`) place their POE `questionStem` directly above `Predict:` buttons and guard GSAP animations with `reducedMotion`.
- **Strong Stage 4 Edge-Case Coverage:** Highlights include truncated `%` vs. Euclidean modulo in C/Rust (`05-.../divisibilityBezoutEuclidean.tsx` slide `divisibility-division-algorithm`), 64-bit `(a * b) % m` wraparound (`check-binary-gcd-and-overflow`), Bellcore RSA-CRT fault attack (`05-.../fermatEulerCrtRsa.tsx` slide `rsa-crt-speedup-and-fault-attack`), IEEE-754 Binet precision breakdown at $F_{71}$ (`04-.../inclusionExclusionAndGeneratingFunctions.tsx` slide `ogf-fibonacci-closed-form` & `07-.../asymptoticAnalysisAndLinearRecurrences.tsx` slide `fibonacci-binet-and-matrix-exponentiation`), Pólya's horse boundary failure at $k=1 \to 2$ (`02-.../inductionAndStructuralProofs.tsx` slide `weak-induction-pitfalls-horses`), and non-polynomial Master Theorem gaps $n / \log n$ & regularity failure (`07-.../recursionTreesAndMasterTheorem.tsx` slide `master-theorem-gaps-and-regularity-failures`).
- **Zero Fabricated Citations:** All cited foundational works (Cook 1971, Tseitin 1968, Robinson 1965, Dowling & Gallier 1984, Aspvall–Plass–Tarjan 1979, Marques-Silva & Sakallah 1999, Wetzler–Heule–Hunt 2014, Burstall 1969, Leroy 2009, de Moura & Ullrich 2021, Tarjan 1975, Shapiro et al. 2011, Hellerstein & Alvaro 2020, Wegman & Zadeck 1991, Erdős & Szekeres 1935, Flajolet & Sedgewick 2009, Bernstein & Yang 2019, Garner 1959, Boneh–DeMillo–Lipton 1997, Babai 2016, Gonthier 2008, Hopcroft & Karp 1973, Akra & Bazzi 1998, BFPRT 1973) are verified real.

---

## 2. Verified Gaps & Audit Findings (`file + slide id`)

### A. Strict Prerequisite Closure & Jargon Leaks

| Severity | Location (`file` + `slide id`) | Finding |
|---|---|---|
| **P1** | `01-.../propositionalLogicCnf.tsx` (`cnf-vs-dnf-canonical-forms`, L644–664) | Drops **NP-complete** and **coNP-hard** on Slide 5 of the entry chapter (`prerequisites: []`) without defining NP, coNP, or polynomial-time reductions. |
| **P1** | `01-.../predicateLogicResolution.tsx` (`quantifier-alternation-order`, L444) | Leaks **Polynomial Hierarchy ($\Sigma_k^P, \Pi_k^P$)** and **Quantified Boolean Formulas (QBF)** directly on the slide canvas with zero prior definition. |
| **P1** | `01-.../predicateLogicResolution.tsx` (`horn-clauses-and-2sat-internals`, L720–728; `sota-cdcl-drat-and-smt-bridge`, L789) | Uses **Strongly Connected Components (SCC)**, **Tarjan SCC**, **Datalog**, and **Polonius** before graphs/reachability are introduced (Ch 3 / Ch 6). |
| **P1** | `02-.../deductiveProofMethods.tsx` (`cs-contradiction-halting-lower-bounds`, L863–880) | Invokes the **Pigeonhole Principle** (not taught until Ch 4 `4.1.3`) and $\Omega(n \log n)$ (Ch 7 `7.1.1`) in the visual box, plus **Rice's Theorem** in `notes` without statement/gloss. |
| **P1** | `02-.../inductionAndStructuralProofs.tsx` (`mechanized-induction-sota`, L1025) | Mentions **Curry–Howard correspondence** in `notes` without explanation. |
| **P1** | `03-.../setsFunctionsEquivalence.tsx` (`union-find-equivalence-closure`, L915, 946, 954) | Uses **$O(\alpha(n))$** and **$O(E \alpha(V))$** across takeaway, walkthrough, and callout without ever defining $\alpha(n)$ as the **inverse Ackermann function** ($\le 4$ for all practical inputs). |
| **P1** | `03-.../setsFunctionsEquivalence.tsx` (`equivalence-relations-partitions`, L891, 904; `union-find-equivalence-closure`, L952–955) | Leaks **DFA Minimization (Myhill–Nerode)**, **alpha-equivalent lambdas**, **Hindley–Milner type inference**, and **e-graph equality saturation (`egg`)** without brief plain-English glosses. |
| **P1** | `03-.../posetsTopoSortLattices.tsx` (`crdt-join-semilattices-sota`, L1366–1369) | Uses **SSA $\phi$-nodes** on canvas without explaining what a $\phi$-node is; `kahn-vs-dfs-toposort` (L944) and `PosetLatticeHasseLab.tsx` (L185) use **SCC** before Ch 6. |
| **P1** | `04-.../enumerativeCountingAndPigeonhole.tsx` (`combinatorial-enumeration-code`, L706, 729, 754, 783) | Relies on **Fermat's Little Theorem** (`pow(fact[max_n], mod - 2, mod)`) and modular inverses (`(i!)^(-1)`) one full chapter before modular arithmetic & FLT are taught (Ch 5). |
| **P1** | `04-.../inclusionExclusionAndGeneratingFunctions.tsx` (`ordinary-generating-functions-algebra`, L542; `catalan-numbers-ogf-and-trees`, L709; `egf-and-fft-sota`, L893) | Uses **Newton's Generalized Binomial Theorem** for $\binom{-n}{k}$ and $(1 - 4x)^{1/2}$ without defining $\binom{\alpha}{k}$ for negative/fractional $\alpha$; drops **NTT prime $p = 998244353$** before Ch 5 modular roots. |
| **P1** | `05-.../index.ts` (L12) & `fermatEulerCrtRsa.tsx` (`eulers-theorem-and-carmichael`, L464; `check-flt-euler-totient`, L496, 511; `crt-statement-and-bijection`, L533, 567) | **False/Incomplete Prerequisite Claim:** `05-.../index.ts` declares only `discrete-02-induction`, yet Ch 5 uses Equivalence Relations/Classes (`discrete-03-sets-posets`), Bijections & Pigeonhole Principle (`discrete-04-combinatorics`), and Fibonacci/Binet (`discrete-04`/`07`). Also uses **Ring Isomorphism/Homomorphism**, **Miller–Rabin**, **multiplicative order ($\text{ord}_{100}(7)$)**, and **Carmichael $\lambda(100)$** without defining them. |
| **P1** | `06-.../graphsEulerTrees.tsx` & `planarityColoringMatching.tsx` | **Missing Section Prerequisites:** All 6 sections in Ch 6 omit the `prerequisites` array completely (breaking the Right TOC rail prerequisite display). Also `chromatic-coloring-brooks` (L612) leaks **chordal** graphs and **maximum cardinality search** in `notes`. |
| **P2** | `07-.../asymptoticAnalysisAndLinearRecurrences.tsx` (`stirling-approximation-and-growth-chart`, L400, 433; `linear-homogeneous-characteristic-roots`, L523, 578) | Uses integrals and L'Hôpital's rule in `7.1.1` before calculus prerequisites are noted in `7.2.3`; leaves **Euler–Maclaurin summation**, **ansatz**, and **annihilates** unglossed. |

### B. Technical Accuracy & SVG Rendering Bugs (P0 / P1)

1. **P0 — Inaccurate SAT Certificate Claims (`01-.../predicateLogicResolution.tsx`, slide `sota-cdcl-drat-and-smt-bridge`, L821–825):**
   - Claims `CaDiCaL`/`Kissat` emit **DRAT** logs and `cake_lpr` re-verifies those UNSAT certificates "in polynomial time."
   - **Errors:** (a) `cake_lpr` (Tan, Heule & Myreen, TACAS 2021) checks **LPR/LRAT** certificates (requiring `drat-trim` elaboration first), not raw DRAT directly; (b) verification is polynomial **in the certificate length $|P|$** (which can be exponential in the formula size $|\varphi|$), not in $|\varphi|$.
2. **P0 — Advertised Topic Missing (`src/content/discrete/index.ts`, L15 vs. `05-modular-number-theory-crt/`):**
   - `src/content/discrete/index.ts` explicitly advertises `Modular Number Theory & CRT/Miller–Rabin`, yet **Miller–Rabin primality testing has zero slides** (only a 1-line name-drop in `fermatEulerCrtRsa.tsx:464` notes).
3. **P0 — SVG Label / Panel Overflow Bugs:**
   - `02-.../inductionAndStructuralProofs.tsx` (`WeakVsStrongSvg`, L147): Header `B. Strong Induction: Full Prefix (∀j ∈ [b..k], P(j) ⇒ P(k+1))` (61 chars @ `11.8px`, ~396px) starts at `x=436` inside `x=420..806` (only `370px` available), overflowing the right border.
   - `04-.../enumerativeCountingAndPigeonhole.tsx` (`CompressionPigeonholeSvg`, L387): Footer text `Even allowing length ≤ L: shrinking 1 file leaves ≤ 2^L − 2 slots for 2^L − 1 files!` (84 chars @ `9.8px`, ~435–460px) centered at `x=575` inside `width="414"` box (`x=368..782`), overflowing both box borders.
   - `06-.../graphsEulerTrees.tsx` (`EulerVsHamiltonSvg`, L252 & L297): Monospace footer texts (70 chars & 73 chars @ `9.8px`, ~411px & ~429px wide) inside `width="388"` panels (`x=12..400` and `x=420..808`), overflowing both edges.
   - `03-.../posetsTopoSortLattices.tsx` (`LinearExtensionsSvg`, L331): Subtitle (89 chars @ `9.4px`) sits right against/past the right edge of `x=352..806`.
4. **P1 — Asymptotic Complexity Mismatch in Code (`06-.../graphsEulerTrees.tsx`, slide `eulerian-circuits-hierholzer`, L311–312):**
   - Slide title promises **Hierholzer's $O(|V| + |E|)$ Algorithm**, but `HIERHOLZER_CODE` uses `adj[v].remove(u)` on a Python `list` ($O(\deg v)$ per edge $\implies O(|V| + |E|\cdot\Delta)$ worst-case, $O(|V|^3)$ on dense graphs!). While `notes` (L560) mention lazy deletion/index pointers, the code shown on-slide contradicts the slide headline.
5. **P2 — Defensive Code Nitpicks:**
   - `04-.../enumerativeCountingAndPigeonhole.tsx` (`ModComb.c`, L734): `if k < 0 or k > n` lacks `n > max_n` bounds check and assumes `mod` is prime without checking/commenting `pow(..., -1, mod)`.
   - `02-.../inductionAndStructuralProofs.tsx` (`tail_rev_proof.rs`, L827): `acc.insert(0, head.clone())` is $O(n^2)$ on `Vec<T>` while the step explanation uses $O(1)$ cons `head :: acc`.

### C. Failure Modes: Middle-Compressed & Top-Missing (Stage 5 2024–2026 SOTA + Stage 6 Staff Utility)

1. **Middle-Compressed Subfields:**
   - **Predicate Logic Resolution (`01-.../predicateLogicResolution.tsx`, Topic `1.2`):** Topic `1.2` is titled *First-Order Predicate Logic, Resolution & SAT Lab*, yet `1.2.2` only covers *propositional* resolution—completely skipping **Skolemization**, **Unification**, and **FOL Resolution** (the actual bridge from `1.2.1` FOL to `1.2.3` SMT).
   - **Bipartite Matching (`06-.../planarityColoringMatching.tsx`, Section `6.2.3`):** Compresses Hall's Theorem, Berge augmenting paths, König duality, and Hopcroft–Karp into **1 content slide** (`halls-marriage-konig`) before the lab and check question.
2. **Top-Missing Stage 5 (2024–2026 Frontier Coverage):**
   - **Ch 2 (`mechanized-induction-sota`):** Stops at `CompCert` (2009) and `Lean 4` (2021); omits 2024–2026 **Lean 4 Mathlib milestones / neuro-symbolic provers (AlphaProof, DeepSeek-Prover)** and **production Rust verification (`Kani` / `Verus`)** or **AWS Cedar** formal policy verification.
   - **Ch 3 (`crdt-join-semilattices-sota`):** Omits **Delta-State CRDTs** (Almeida et al.) and modern local-first sync engines (`Automerge 2.0` / `Loro`) handling metadata/tombstone compaction.
   - **Ch 4 (`egf-and-fft-sota`) & Ch 5 (`rsa-crt-sota-and-lab`):** Mentions ZK proofs and NTT in passing, but omits 2024–2026 **ZK-friendly finite-field NTT primes** (Goldilocks $2^{64}-2^{32}+1$, BabyBear, Mersenne-31) and **NIST FIPS 203/204 (ML-KEM / ML-DSA, 2024)** polynomial-ring modular arithmetic $\mathbb{Z}_q[X]/(X^n+1)$.
   - **Ch 6 (`halls-marriage-konig`):** Stops at 1973 Hopcroft–Karp $O(|E|\sqrt{|V|})$! Completely misses the landmark **2022–2025 almost-linear-time $O(|E|^{1+o(1)})$ maximum flow & bipartite matching breakthrough** (Chen, Kyng, Liu, Peng, Probst Gutenberg & Sachdeva, FOCS 2022 / JACM 2025).
   - **Ch 7 (`akra-bazzi-generalized-recurrences`):** Stops at 1998 Akra–Bazzi; misses **Work-Span ($T_1, T_\infty$) parallel fork-join recurrences** and modern matrix-multiplication exponent progress ($\omega \approx 2.3713$).
3. **Top-Missing Stage 6 (Staff / Principal Reference Ergonomics & Production Sizing):**
   - Individual `<Callout kind="production">` boxes are helpful, but **none of the 7 chapters** contains a consolidated **Reference Comparison Matrix** (e.g., `Horn-SAT vs 2-SAT vs 3-SAT vs SMT`; `Equivalence vs Poset vs Join-Semilattice vs Full Lattice`; `Master vs Substitution vs Akra–Bazzi`) or **concrete "Apply Tomorrow" sizing math** (e.g., exact bit-width / collision-budget table for 64-bit vs. 128-bit vs. 256-bit deduplication; RSA-CRT vs. Montgomery vs. ECC latency/verification trade-off; CRDT state-overhead vs. coordination latency).

---

## 3. Concrete P0 / P1 / P2 Remediation Plan

### P0 — Must Fix (Accuracy, Advertised Parity & Visual Clipping)
1. **Fix `cake_lpr` & polynomial-time claim:** `src/content/discrete/01-propositional-predicate-logic/predicateLogicResolution.tsx` (`sota-cdcl-drat-and-smt-bridge`, L821–825) — clarify `drat-trim` $\to$ LRAT/LPR elaboration before `cake_lpr`, and state "polynomial in certificate length $|P|$."
2. **Resolve Ch 5 `Miller–Rabin` mismatch:** Either add a dedicated **Miller–Rabin Primality Testing** slide + trace in `src/content/discrete/05-modular-number-theory-crt/fermatEulerCrtRsa.tsx` (bridging directly from Carmichael numbers on L460–465!) OR remove `Miller–Rabin` from `src/content/discrete/index.ts` L15. Adding the slide is strongly preferred for Principal Engineer completeness.
3. **Fix Hierholzer code complexity mismatch:** `src/content/discrete/06-graph-theory-trees-matchings/graphsEulerTrees.tsx` (`eulerian-circuits-hierholzer`, L304–317) — replace `adj[v].remove(u)` with edge-ID visited array / lazy deletion so the code actually runs in $O(|V| + |E|)$ as titled.
4. **Fix 4 SVG text overflows:**
   - `02-.../inductionAndStructuralProofs.tsx` (`WeakVsStrongSvg`, L147) — shorten title or reduce `fontSize` to `10.8`.
   - `04-.../enumerativeCountingAndPigeonhole.tsx` (`CompressionPigeonholeSvg`, L387) — split across 2 lines or widen box / tighten copy so width `< 390px`.
   - `06-.../graphsEulerTrees.tsx` (`EulerVsHamiltonSvg`, L252 & L297) — shorten monospace footers or reduce `fontSize` to `9.0` to fit `388px` panels.
   - `03-.../posetsTopoSortLattices.tsx` (`LinearExtensionsSvg`, L331) — tighten subtitle copy inside `454px` panel.

### P1 — High Impact (Prerequisite Closure, Un-Compression & 2024–2026 Frontier)
1. **Close Ch 1 & Ch 3 Jargon Leaks:**
   - `01-.../propositionalLogicCnf.tsx` (`cnf-vs-dnf-canonical-forms`, L644): add a 2-sentence plain-English gloss of `NP` (efficiently checkable witnesses) and `coNP` (efficiently checkable counterexamples) before `NP-complete` / `coNP-hard`.
   - `01-.../predicateLogicResolution.tsx` (`quantifier-alternation-order`, L444): remove/gloss `Polynomial Hierarchy (Σ_k^P, Π_k^P)`; gloss `SCC` on `horn-clauses-and-2sat-internals` (L728).
   - `01-.../predicateLogicResolution.tsx` (Topic `1.2`): add a concise slide bridging **First-Order Resolution (Skolemization & Unification)** between `1.2.1` and `1.2.2`.
   - `03-.../setsFunctionsEquivalence.tsx` (`union-find-equivalence-closure`, L915, 946): explicitly define $\alpha(n)$ as the **inverse Ackermann function** ($\alpha(n) \le 4$ for $n \le 2^{65536}$).
2. **Fix Ch 4 / Ch 5 / Ch 6 Prerequisites Metadata & Forward Dependencies:**
   - `04-.../enumerativeCountingAndPigeonhole.tsx` (`combinatorial-enumeration-code`, L729): briefly state `a^(p-2) ≡ a^(-1) (mod p)` as a forward link to Ch 5 (`5.2.1`), and in `04-.../inclusionExclusionAndGeneratingFunctions.tsx` (`ordinary-generating-functions-algebra`, L542) define the generalized falling-factorial binomial $\binom{\alpha}{k}$.
   - `05-.../index.ts` (L12): update `prerequisites` to include `discrete-03-sets-posets` and `discrete-04-combinatorics`.
   - `06-.../graphsEulerTrees.tsx` & `planarityColoringMatching.tsx`: add explicit `prerequisites` arrays to all 6 sections.
3. **Add 2024–2026 Frontier & Stage 6 Decision Depth:**
   - `06-.../planarityColoringMatching.tsx` (`halls-marriage-konig`, L766): add the **2022–2025 almost-linear $O(|E|^{1+o(1)})$ Max-Flow / Bipartite Matching** breakthrough (Chen et al., FOCS 2022 / JACM 2025) alongside Hopcroft–Karp, and consider splitting Hall's Theorem + König Duality into 2 content slides.
   - `05-.../fermatEulerCrtRsa.tsx` (`rsa-crt-sota-and-lab`) & `04-.../inclusionExclusionAndGeneratingFunctions.tsx` (`egf-and-fft-sota`): connect NTT/CRT to **NIST FIPS 203/204 ML-KEM/ML-DSA (2024)** and **ZK-friendly 64/31-bit NTT primes** (Goldilocks / BabyBear).
   - `02-.../inductionAndStructuralProofs.tsx` (`mechanized-induction-sota`): add **2024–2026 LLM + Lean 4 formalization** (AlphaProof / Mathlib) and **Rust Verus/Kani**.
   - `07-.../recursionTreesAndMasterTheorem.tsx` (`akra-bazzi-generalized-recurrences`): add a panel on **Work–Span ($T_1, T_\infty$) parallel divide-and-conquer recurrences**.

### P2 — Polish (Reference Ergonomics & Defensive Code)
1. **Per-Chapter Staff Reference Cheat-Sheets:** Add a concise comparison matrix or decision table in the final `sota` slide (or `notes`) of Ch 1, 3, 4, 6, and 7 for rapid Reference Mode lookup.
2. **Code Polish:** Guard `n > self.max_n` in `04-.../enumerativeCountingAndPigeonhole.tsx` (`ModComb.c`, L734); use a linked/index-based example or note the $O(n)$ `Vec::insert(0)` cost in `02-.../inductionAndStructuralProofs.tsx` (`tail_rev_proof.rs`, L827); disclose the single-variable integral/L'Hôpital assumption in `07-.../asymptoticAnalysisAndLinearRecurrences.tsx` (`7.1.1` `prerequisites`, L275).


---

## Persona 3 — University Professor & Instructional / Course Designer

## Persona 3 Audit — University Professor & Instructional / Course Designer
**Subject:** Discrete Mathematics (`src/content/discrete/01..07/`, `curriculum/discrete-mathematics.md`)  
**Scope Inspected:** All 7 chapters (`130` slides across `14` topics / `35` sections, `48` inline SVGs, `7` interactive `CustomLab`s, `34` `<CheckQuestion>` slides) and `curriculum/discrete-mathematics.md`.

---

### Overall Pedagogy Verdict & Grade
- **`pedagogy_grade`:** **`B+`** *(Strong conceptual arc, rich SVG diversity, and disciplined `<Fragment>`/`<Derivation>` engineering; held back from `A` by P0 SVG overlap/overflow and HTML-entity rendering bugs in Ch 1/Ch 6, widespread `<CheckQuestion>` option-length cueing across 18/34 diagnostics, vertical `1440×900` cramming on several Ch 4/Ch 6 slides, and backwards algorithm-before-example ordering in Ch 6.)*

#### Three Systemic Failure-Mode Audit (`REVIEW_GUIDANCE.md §1`)
1. **Bottom-Missing:** **Pass.** Chapter 1 (`01-propositional-predicate-logic`) starts cleanly from truth tables, material implication, vacuous truth, and De Morgan equivalences (`1.1.1`) before CNF/Tseitin (`1.1.2`), FOL quantifiers (`1.2.1`), and Resolution/CDCL (`1.2.2–1.2.3`). Every subsequent chapter builds from concrete definitions and small examples before theorems.
2. **Middle-Compressed:** **Mostly Pass (Minor Intra-Chapter Compression).** The 7-chapter budget matches `GUIDANCE.md`'s `5–7` chapter floor for math/theory handbooks (`15–22` slides per chapter). Minor compression occurs in Ch 4 (`inclusionExclusionAndGeneratingFunctions.tsx :: egf-and-fft-sota`), where Exponential Generating Functions, Symbolic Combinatorics, and FFT/NTT share a single text-only `lab-grid-3` slide without a worked EGF coefficient extraction on canvas, and in Ch 1 (`predicateLogicResolution.tsx :: horn-clauses-and-2sat-internals`), where 2-SAT implication-graph SCCs live only in `notes` while the canvas focuses solely on Horn-SAT.
3. **Top-Missing:** **Pass.** Every chapter culminates in modern CS/systems synthesis and SOTA connections (CDCL/DRAT/SMT in Ch 1; Lean 4/Rocq/Dafny/TLA+ in Ch 2; State-based CRDTs/CALM/SSA SCCP in Ch 3; EGFs/Boltzmann samplers/FFT-NTT in Ch 4; Garner CRT/RSA-CRT/Bellcore fault defense in Ch 5; Chaitin regalloc/Hopcroft–Karp/Coq 4-Color in Ch 6; Akra–Bazzi/BFPRT in Ch 7).

---

### Verified Strengths
1. **Technical Engine Hygiene:** Across all `130` slides, `fragments: N` matches `<Fragment index={...}>` counts with **0 mismatches**, **0 `<Fragment>` elements inside `notes`**, **0 invalid `<Callout kind>` values**, and every `<Derivation>` properly sets `revealAllByDefault={false}`.
2. **Visual Diversity & Anchor Discipline:** `48` custom inline SVGs + `7` lab SVGs + `CodeWalkthrough`, `StateTrace`, `Derivation`, and `MetricChart` components keep nearly every slide visually anchored. Only `3` slides across all `130` (`mechanized-induction-sota` in Ch 2, `crdt-join-semilattices-sota` in Ch 3, `egf-and-fft-sota` in Ch 4) are text-only card grids, with zero back-to-back card-grid streaks.
3. **Exemplary Side-by-Side Ergonomics in Ch 5 & Ch 7:** `05-modular-number-theory-crt` (`divisibilityBezoutEuclidean.tsx`, `fermatEulerCrtRsa.tsx`) and `07-recurrences-asymptotic-bounds` (`asymptoticAnalysisAndLinearRecurrences.tsx`, `recursionTreesAndMasterTheorem.tsx`) pair `Derivation` alongside `MetricChart` or `CodeWalkthrough` inside `.lab-grid-2` (e.g., `stirling-approximation-and-growth-chart`, `fibonacci-binet-and-matrix-exponentiation`, `substitution-method-strengthening`), fitting `1440×900` cleanly without vertical bloat.
4. **Step-0 POE Lab Alignment:** All `7` `CustomLab`s (`LogicTruthSatLab`, `InductionProofTreeLab`, `PosetLatticeHasseLab`, `CombinatoricsGenFuncLab`, `ModularCrtNumberLab`, `GraphColorMatchingLab`, `RecurrenceTreeMasterLab`) initialize at Step `0`, place `preset.questionStem` directly above `Predict:` buttons, honor `useSlidePlayback().reducedMotion`, and map directly to chapter concepts.

---

### Verified Gaps & Actionable Remediation Plan

#### P0 — Must-Fix (Visual Overlap/Overflow, Broken Entity Rendering & Critical Cueing)
1. **SVG Node–Box Overlap & Inner-Container Text Overflow in `KempeChainSvg` (Ch 6):**
   - **Location:** `src/content/discrete/06-graph-theory-trees-matchings/planarityColoringMatching.tsx` (`four-color-kempe-intuition`, lines `221–287`).
   - **Verified Bug:** Vertex `v₂` is centered at `(270.4, 99.1)` with `r="17"` (`x: 253.4..287.4`, `y: 82.1..116.1`), while the `"No C1–C3 path (Jordan Curve!)"` box (`<rect x="266" y="88" width="114" height="36" />`, lines `250–256`) draws directly on top of `v₂`. Additionally, monospace lines at `x="442"` (`fontSize="10.8"`, lines `266` and `282`, 55–56 chars ≈ `357–364px`) extend to `x ≈ 799–806`, overflowing the `x="428" width="364"` (`792`) right panel cards.
   - **Fix:** Shift `cx` of the left Kempe wheel from `200` to `155` (or relocate the `"No C1–C3 path"` pill to `x="278" y="42"`) so `v₂` and the badge never collide, and trim/downsize lines `266` & `282` (`fontSize="9.8"`) to stay inside `x = 784`.

2. **SVG Text Overflow & Tight Bottom Margin in Ch 6 (`HandshakingGraphSvg`, `EulerVsHamiltonSvg`):**
   - **Location 1:** `src/content/discrete/06-graph-theory-trees-matchings/graphsEulerTrees.tsx` (`graph-models-handshaking-lemma`, line `124`). Monospace `10.3px` string `'Representation Cost: Adjacency List O(|V|+|E|) vs Matrix O(|V|²)'` (`63` chars) starts at `x="434"` and overflows both the inner card (`x="420" width="372"`, right edge `792`) and the `820` `viewBox` (`~831`).
   - **Location 2:** `src/content/discrete/06-graph-theory-trees-matchings/graphsEulerTrees.tsx` (`eulerian-circuits-hierholzer`, lines `252` & `297`). Centered `9.8px` monospace footers (`69` and `73` chars ≈ `407px` and `431px`) overflow their `388px`-wide panels (`x=12..400` and `x=420..808`), spilling into the center gap and past `820`, while sitting `2px` below node `C (3)` (`y=178` vs `y=180`).
   - **Fix:** Increase `EulerVsHamiltonSvg` `viewBox` height to `214`, shorten or switch footer captions to proportional `9.2px` sans-serif inside `width="370"`, and shorten line `124` to `'Adjacency List O(|V|+|E|) vs. Matrix O(|V|²)'`.

3. **Literal HTML Entity Rendered Inside JS String Prop (Ch 6):**
   - **Location:** `src/content/discrete/06-graph-theory-trees-matchings/planarityColoringMatching.tsx` (`chromatic-coloring-brooks`, line `549`).
   - **Verified Bug:** `CodeWalkthrough` step 1 uses `title: 'Simplify Degree &lt; k Nodes'` inside a single-quoted JS string literal, rendering literally as `&lt;` instead of `<`.
   - **Fix:** Replace `&lt;` with `<` (`'Simplify Degree < k Nodes'`).

4. **SVG Derivation Box Text Overflow in `LogicTruthSatLab` (Ch 1):**
   - **Location:** `src/content/discrete/01-propositional-predicate-logic/labs/LogicTruthSatLab.tsx` (`logic-truth-sat-lab`, lines `205` and `281`, rendered at `840–848`).
   - **Verified Bug:** Monospace `9.8px` `node.detail` strings (`66` chars in `xor-branch` step 3; `65` chars in `tseitin-and` step 3) span `~383–389px` starting at `x="436"`, overflowing the `width="372"` derivation box (`x: 422..794`, max `358px`).
   - **Fix:** Condense both `detail` strings to `≤ 56` characters (e.g., `'Two models exist; unit propagation cannot pick one.'` and `'Gate var g keeps CNF O(|φ|) and propagation local.'`).

5. **Widespread `<CheckQuestion>` Longest-Option Cueing Bias (18 of 34 Checks):**
   - **Verified Pattern:** Across the handbook, `18 / 34` `<CheckQuestion>` slides make the correct option `1.60×` to `4.12×` longer than the average distractor (`label` text alone), allowing test-wise learners to guess correctly without conceptual retrieval:
     - **Ch 2:** `deductiveProofMethods.tsx` (`check-contradiction-proofs`, `1.72x`), `inductionAndStructuralProofs.tsx` (`check-weak-strong-wop` `2.09x`, `check-structural-induction` `1.89x`, `check-final-induction-synthesis` `1.79x`).
     - **Ch 3:** `setsFunctionsEquivalence.tsx` (`check-sets-cardinality` `1.91x`), `posetsTopoSortLattices.tsx` (`check-posets-hasse` `2.64x`, `check-lattices-dataflow` `2.09x`, `check-final-crdt-lattice-synthesis` `2.01x`).
     - **Ch 4:** `enumerativeCountingAndPigeonhole.tsx` (`check-pigeonhole-compression` `2.04x`), `inclusionExclusionAndGeneratingFunctions.tsx` (`check-final-combinatorics-synthesis` `4.12x` — `77` chars vs `18.7` avg).
     - **Ch 5:** `divisibilityBezoutEuclidean.tsx` (`check-bezout-inverse` `1.67x`, `check-binary-gcd-and-overflow` `1.83x`), `fermatEulerCrtRsa.tsx` (`check-flt-euler-totient` `1.89x`, `check-crt-pairwise-coprime` `1.62x`, `check-rsa-crt-fault` `1.60x`).
     - **Ch 7:** `asymptoticAnalysisAndLinearRecurrences.tsx` (`check-asymptotic-limits-stirling` `2.70x`), `recursionTreesAndMasterTheorem.tsx` (`check-master-theorem-gaps` `2.06x`, `check-akra-bazzi-selection` `1.81x`).
   - **Fix:** Move explanatory justifications out of the correct `label` into `detail`/`explanation`, and balance all 4 option `label`s to comparable length and syntactic specificity.

---

#### P1 — High-Impact Slide Ergonomics, Narrative Flow & Canvas/Notes Balance
1. **Vertical `1440×900` Cramming (Stacked Heavy Primitives):**
   - `04-combinatorics-generating-functions/enumerativeCountingAndPigeonhole.tsx` :: `birthday-paradox-and-lossless-compression`: Stacks `CompressionPigeonholeSvg` + `MetricChart` (4 bars + footnote) + 3-step `Derivation` on one slide. **Fix:** Split Birthday Paradox (`MetricChart` + `Derivation`) and Lossless Compression (`CompressionPigeonholeSvg` + `Callout`) into 2 clean slides.
   - `02-proof-techniques-induction/inductionAndStructuralProofs.tsx` :: `full-binary-tree-and-ast-proof`: Stacks 3-step `Derivation` vertically above 8-line `CodeWalkthrough`. **Fix:** Arrange side-by-side in `.lab-grid-2` (matching Ch 4/Ch 7) or split into 2 slides.
   - `06-graph-theory-trees-matchings/graphsEulerTrees.tsx` :: `eulerian-circuits-hierholzer` & `hamiltonian-cycles-complexity`, and `planarityColoringMatching.tsx` :: `chromatic-coloring-brooks` & `halls-marriage-konig`: Each stacks `Svg`/`CodeWalkthrough`/`MetricChart`/`Derivation` + `lab-grid-2` + `Callout` in 3 vertical tiers. **Fix:** Move the bottom synthesis `Callout` into `notes` (or merge with the 2-column grid) so the canvas stays comfortably within `900px`.

2. **Backwards Ordering & Missing Concrete Walkthrough in Ch 6 (`06-graph-theory-trees-matchings`):**
   - **Location:** `planarityColoringMatching.tsx` :: `chromatic-coloring-brooks` (`6.2.2`).
   - **Issue:** Opens the very first slide of Graph Coloring (`6.2.2`) with Chaitin's compiler register-spilling heuristic (`CodeWalkthrough`) BEFORE illustrating basic proper vertex coloring, clique lower bound ω(G) ≤ χ(G), or a small BFS 2-coloring trace.
   - **Fix:** Lead `6.2.2` with a visual slide contrasting proper coloring / BFS 2-coloring on an even vs. odd cycle and Brooks' bound, then follow with `Chaitin` register allocation as the mechanism/application slide.

3. **Core Mechanisms Buried Only in `notes` (Hidden from Slide Canvas):**
   - `01-propositional-predicate-logic/predicateLogicResolution.tsx` :: `horn-clauses-and-2sat-internals`: Section title highlights **2-SAT Strongly Connected Components (SCC)**, yet the slide canvas shows only `horn_sat.py` while the entire 2-SAT implication-graph reduction ((a ∨ b) ≡ (¬a → b) ∧ (¬b → a), x and ¬x in same SCC) is buried in `notes` (lines `724–729`). **Fix:** Add a compact 2-SAT implication-graph card or mini SVG alongside Horn-SAT.
   - `05-modular-number-theory-crt/fermatEulerCrtRsa.tsx` :: `rsa-crt-speedup-and-fault-attack`: Shows the cost `MetricChart` and Bellcore fault `Callout`, while the actual 2-modulus RSA-CRT Garner equation sits only in `notes` (`683–686`, `814–838`). **Fix:** Add a compact formula panel above/beside the `MetricChart`.
   - `04-combinatorics-generating-functions/inclusionExclusionAndGeneratingFunctions.tsx` :: `egf-and-fft-sota`: Compresses Exponential Generating Functions (EGFs), Symbolic Combinatorics, and FFT/NTT into a text-only `lab-grid-3`; learners never step through an explicit `[xⁿ/n!]` EGF derivation on canvas.

4. **Missing Section `prerequisites` Metadata in Ch 6:**
   - **Location:** `src/content/discrete/06-graph-theory-trees-matchings/graphsEulerTrees.tsx` (sections `6.1.1`, `6.1.2`, `6.1.3`) and `planarityColoringMatching.tsx` (sections `6.2.1`, `6.2.2`, `6.2.3`).
   - **Issue:** Every section in Ch 1–5 and Ch 7 declares `prerequisites: [...]` for the Right TOC Rail; all `6` sections in Ch 6 omit `prerequisites`.
   - **Fix:** Add explicit `prerequisites` arrays to `6.1.1–6.2.3` linking back to Ch 2 (Induction), Ch 3 (Relations/Posets), and Ch 4 (Combinatorics/PHP).

5. **Header-to-Edge Tightness in `WeakVsStrongSvg` (Ch 2):**
   - **Location:** `src/content/discrete/02-proof-techniques-induction/inductionAndStructuralProofs.tsx` (`strong-induction-complete-history`, line `148`).
   - **Issue:** `'B. Strong Induction: Full Prefix (∀j ∈ [b..k], P(j) ⇒ P(k+1))'` at `x="436"` (`fontSize="11.8"`) reaches `x ≈ 808` against a panel right border at `806`. **Fix:** Trim slightly or reduce `fontSize` to `11`.

---

#### P2 — Visual Polish & Interactive Lab Upgrades
1. **Visual Anchors for the 3 Text-Only SOTA Grids:** Replace or augment the 3 text-only `lab-grid-3` SOTA slides (`mechanized-induction-sota` in Ch 2, `crdt-join-semilattices-sota` in Ch 3, `egf-and-fft-sota` in Ch 4) with a compact SVG diagram (e.g., CRDT replica merge lattice in Ch 3; EGF vs. OGF labeled/unlabeled split in Ch 4) and add a small tree diagram to `trees-characterizations` (`6.1.3` in Ch 6).
2. **Interactive Hypothesis Controls in Labs:** Upgrade at least `ModularCrtNumberLab` (user-selectable modulus m or base a for gcd(a, m) unit-orbit testing) and `LogicTruthSatLab` (clickable truth assignment toggles to watch clauses light up SAT/CONFLICT live) beyond fixed 4-step preset traces so learners can test custom counter-hypotheses.
3. **Minor Metadata & Visual Consistency:** Add `fragments: 0` explicitly to `check-*` and `*-lab` slides in Chapters 1–4 (matching Chapters 5–7), and in `03-sets-relations-posets-lattices/posetsTopoSortLattices.tsx :: kahn-vs-dfs-toposort` (`3.2.2`), add a compact 3-step `StateTrace` or SVG for DFS `GRAY`/`BLACK` post-order reversal to fulfill the section title's `Kahn vs. DFS` promise on canvas.

---

### Exact Remediation Locations Checklist
- `src/content/discrete/01-propositional-predicate-logic/labs/LogicTruthSatLab.tsx` (`lines 205, 281` — detail string overflow)
- `src/content/discrete/01-propositional-predicate-logic/predicateLogicResolution.tsx` (`horn-clauses-and-2sat-internals` — 2-SAT SCC on canvas)
- `src/content/discrete/02-proof-techniques-induction/deductiveProofMethods.tsx` (`check-contradiction-proofs` — option length balance)
- `src/content/discrete/02-proof-techniques-induction/inductionAndStructuralProofs.tsx` (`line 148` SVG header; `full-binary-tree-and-ast-proof` layout; `mechanized-induction-sota` visual anchor; `check-weak-strong-wop`, `check-structural-induction`, `check-final-induction-synthesis` option balance)
- `src/content/discrete/03-sets-relations-posets-lattices/setsFunctionsEquivalence.tsx` (`check-sets-cardinality` option balance)
- `src/content/discrete/03-sets-relations-posets-lattices/posetsTopoSortLattices.tsx` (`kahn-vs-dfs-toposort` DFS visual; `crdt-join-semilattices-sota` visual anchor; `check-posets-hasse`, `check-lattices-dataflow`, `check-final-crdt-lattice-synthesis` option balance)
- `src/content/discrete/04-combinatorics-generating-functions/enumerativeCountingAndPigeonhole.tsx` (`birthday-paradox-and-lossless-compression` split; `check-pigeonhole-compression` option balance)
- `src/content/discrete/04-combinatorics-generating-functions/inclusionExclusionAndGeneratingFunctions.tsx` (`egf-and-fft-sota` visual/worked EGF; `check-final-combinatorics-synthesis` option balance)
- `src/content/discrete/05-modular-number-theory-crt/divisibilityBezoutEuclidean.tsx` (`check-bezout-inverse`, `check-binary-gcd-and-overflow` option balance)
- `src/content/discrete/05-modular-number-theory-crt/fermatEulerCrtRsa.tsx` (`rsa-crt-speedup-and-fault-attack` RSA-CRT formula on canvas; `check-flt-euler-totient`, `check-crt-pairwise-coprime`, `check-rsa-crt-fault` option balance)
- `src/content/discrete/06-graph-theory-trees-matchings/graphsEulerTrees.tsx` (`lines 124, 252, 297` SVG overflow/margin; missing `prerequisites` in `6.1.1–6.1.3`; vertical cramming in `eulerian-circuits-hierholzer`, `hamiltonian-cycles-complexity`)
- `src/content/discrete/06-graph-theory-trees-matchings/planarityColoringMatching.tsx` (`lines 250–256, 266, 282` `KempeChainSvg` overlap & overflow; `line 549` `&lt;` entity bug; `chromatic-coloring-brooks` ordering + cramming; `halls-marriage-konig` cramming; missing `prerequisites` in `6.2.1–6.2.3`)
- `src/content/discrete/07-recurrences-asymptotic-bounds/asymptoticAnalysisAndLinearRecurrences.tsx` (`check-asymptotic-limits-stirling` option balance)
- `src/content/discrete/07-recurrences-asymptotic-bounds/recursionTreesAndMasterTheorem.tsx` (`check-master-theorem-gaps`, `check-akra-bazzi-selection` option balance)

---

## Persona 4 — Production Systems Practitioner

# Persona 4 — Production Systems Practitioner Audit: Discrete Mathematics (`discrete/01..07`)

**Target Group:** `src/content/discrete/` (`curriculum/discrete-mathematics.md`, `src/content/discrete/index.ts`, Chapters `01..07` + `labs/*.tsx`)  
**Rubric:** `REVIEW_GUIDANCE.md §5` (Theory-to-Practice Causal Bridges, Live CLI & Observability Diagnostics, Tuning Cliffs & Operational Traps, Case Studies / Incidents / CVEs across Perf/Security/Cloud/HFT/DB-AI, Sizing Math, Failure-Mode & P0 Technical Audit)

---

## Verdict & Practitioner Grade: **`B-`**

Discrete Mathematics is **structurally polished and theoretically rigorous** across Stages 1–4 and historical/academic Stage 5: there is **no Bottom-Missing theory** and **no Middle-Compressed subfield** across the 7-chapter budget (`curriculum/discrete-mathematics.md`), all 7 interactive POE labs honor `reducedMotion` and place stems above `Predict:`, all `Derivation`s set `revealAllByDefault={false}`, all `fragments: N` counts match `<Fragment index>`, and all cited papers are authentic.

However, from a **3 AM Production Systems Practitioner** lens, the handbook suffers from a **systemic Top-Missing Stage 6 gap**:
1. **Zero live CLI, profiler, or observability commands** appear anywhere in `discrete/01..07` (not a single `kissat`, `z3`, `tlc`, `llc`, `objdump`, `perf stat`, `openssl`, `cargo`, or `hyperfine` invocation).
2. **Chapter 7 (`07-recurrences-asymptotic-bounds`) has virtually zero Stage 6 production bridges**, omitting cache-line/SIMD/branch-misprediction constant-factor crossovers, parallel Fork-Join Work/Span bounds, and retry-storm recurrences.
3. **One P0 SVG geometry overlap** exists in `src/content/discrete/06-graph-theory-trees-matchings/planarityColoringMatching.tsx` (`KempeChainSvg`, slide `four-color-kempe-intuition`).

---

## 1. Verified Strengths (Theory-to-Practice Highlights)

- **Ch 05 (`05-modular-number-theory-crt`) is the practitioner gold standard of this handbook:**
  - `divisibilityBezoutEuclidean.tsx` (`divisibility-division-algorithm`, `binary-gcd-stein-internals`, `check-binary-gcd-and-overflow`): Explicitly traces C/C++/Rust/Go truncated `%` (`-7 % 3 == -1`) crashing circular buffers/hash indices (`arr[h % n]` → `rem_euclid`), `DIV`/`IDIV` (15–40 cycles non-pipelined) vs. `__builtin_ctzll` (`TZCNT`/`BSF`, `RBIT+CLZ`), 64-bit `(a * b) % m` wraparound (`__uint128_t` / `u128`), and timing side channels in OpenSSL/BoringSSL mitigated by constant-time `a^(p-2) mod p` or Bernstein–Yang `safegcd` (*IACR TCHES* 2019).
  - `fermatEulerCrtRsa.tsx` (`garner-algorithm-overflow-free`, `rsa-crt-speedup-and-fault-attack`, `check-rsa-crt-fault`): Explains Garner's algorithm keeping NTT CRT reductions inside native `u128 % m_i` registers, quantifies the 4× `RSA-CRT` bit-op speedup ($2048^3$ vs. $2 \times 1024^3$), and dissects the **Bellcore Fault Attack** ($\gcd(\hat{s}^e - m, N) = q$ → verify $\hat{s}^e \equiv m \pmod N$).
- **Ch 03 (`03-sets-relations-posets-lattices`) builds clean compiler & distributed systems bridges:**
  - `setsFunctionsEquivalence.tsx` (`set-algebra-power-sets`, `union-find-equivalence-closure`): `uint64_t` bitsets; Union–Find powering Hindley–Milner type inference, Kruskal MST, and `egg` e-graphs.
  - `posetsTopoSortLattices.tsx` (`toposort-cycle-trace`, `knaster-tarski-dataflow`, `crdt-join-semilattices-sota`): Links antichains to parallel build waves in Cargo/Bazel, Kildall/SCCP height-2 constant propagation in LLVM/HotSpot, and ACI Join-Semilattices to state-based CRDTs (Redis Enterprise, Riak, Automerge, Yjs) + the CALM theorem.
- **Ch 04 (`04-combinatorics-generating-functions`) includes strong systems sizing & overflow traps:**
  - `enumerativeCountingAndPigeonhole.tsx` (`combinatorial-enumeration-code`, `birthday-paradox-and-lossless-compression`): Highlights `21!` `uint64` overflow, `double` precision loss past $2^{53}$, Birthday Paradox 50% collision thresholds (`MetricChart`: CRC-32 $\sim 7.7 \times 10^4$, 64-bit hash $\sim 5.1 \times 10^9$ corrupting CAS/ZFS/Git dedup vs. 128/256-bit digests), and lossless compression impossibility (`gzip`/`Zstandard` header expansion on random blocks).
- **Ch 01 (`01-propositional-predicate-logic`) & Ch 02 (`02-proof-techniques-induction`)** anchor short-circuit `&&` vs. pure $\land$, Plaisted–Greenbaum polarity optimization, Horn-SAT in Datalog/Rust Polonius, `sqrt(2)**2` IEEE-754 error, `x *= 0.5` non-termination, and `TLA+` inductive-invariant strengthening (`Inv = S ∧ B`).

---

## 2. Verified Gaps & Technical Bugs (Prioritized P0 / P1 / P2)

### P0 — Must-Fix (Technical / Visual Bugs & Severe Top-Missing Stage 6 Gap)
1. **P0 SVG Label & Node Overlap (`06-graph-theory-trees-matchings/planarityColoringMatching.tsx`, `KempeChainSvg`, lines 196–256, slide `four-color-kempe-intuition`):**
   - Vertex `v₂` (`cx = 200 + 74·cos(-18°) = 270.4`, `cy = 122 + 74·sin(-18°) = 99.1`, `r = 17` → bounding box `x=[253.4, 287.4]`, `y=[82.1, 116.1]`) **directly overlaps** the `"No C1–C3 path"` callout `<rect x="266" y="88" width="114" height="36">` (`x=[266, 380]`, `y=[88, 124]`) by 21×28 px, while the dashed curve `M 220 50 Q 336 62 292 178` cuts behind that box. Additionally, `v₁` (`y=[31.0, 65.0]`) grazes the panel title baseline at `y=32`.
2. **P0 Top-Missing Stage 6 Production Bridges in Ch 07 (`07-recurrences-asymptotic-bounds/`):**
   - Neither `asymptoticAnalysisAndLinearRecurrences.tsx` nor `recursionTreesAndMasterTheorem.tsx` contains a single real-systems `<Callout kind="production">` (the only two `kind="production"` callouts, at `asymptoticAnalysisAndLinearRecurrences.tsx:580` and `recursionTreesAndMasterTheorem.tsx:659`, cover pure math: non-homogeneous resonance and floors/ceilings).
   - **Missing causal bridges:** Why $O(\cdot)$ hides L1/L2/L3 cache misses, branch mispredictions, and SIMD lanes (e.g., why Insertion Sort beats Quicksort below $n \approx 32$, why Strassen $O(n^{2.807})$ loses to cache-tiled / Tensor-Core GEMM $O(n^3)$ at practical matrix sizes, why $O(n)$ AVX2 scan beats $O(\log n)$ pointer-chasing trees for small/medium $n$); parallel Fork-Join Work/Span ($T_1, T_\infty$, Brent's Theorem); and retry-storm / exponential-backoff geometric amplification recurrences.

### P1 — High-Impact Practitioner Gaps (Across `01..07`)
3. **Systemic Gap — Zero Live CLI Diagnostics & Observability Tooling Across ALL 7 Chapters (`01..07`):**
   - Verified via grep across all `.tsx` files: **0 CLI invocations or observability commands** exist. Practitioners need concrete commands to prove/inspect the theory on live machines:
     - **Ch 01 (`predicateLogicResolution.tsx`, slide `sota-cdcl-drat-and-smt-bridge`):** Show a minimal DIMACS CNF + `kissat --time=10 model.cnf proof.drat && drat-trim model.cnf proof.drat` or `z3 -smt2 policy.smt2` (`check-sat` / `get-model` / `unsat-core`) trace instead of name-dropping `Kissat`/`CaDiCaL`/`Z3`/`AWS Zelkova`.
     - **Ch 02 (`inductionAndStructuralProofs.tsx`, slide `mechanized-induction-sota`):** Show a real 8-line Dafny `decreases` / TLA+ `TLC` counterexample trace (`tlc2.TLC`) or LLVM `opt` constant-folding signed-overflow UB pitfall (`-fsanitize=undefined`).
     - **Ch 03 (`posetsTopoSortLattices.tsx`, slides `kahn-vs-dfs-toposort`, `crdt-join-semilattices-sota`):** Show `cargo tree --duplicates` / `bazel query 'deps(...)'` cycle diagnostics, plus concrete CRDT production failure modes: **tombstone memory blowup** in OR-Sets and **clock-skew monotonicity breaks** in `LWW-Element-Set` (NTP backward jumps breaking $x \le x \sqcup y$).
     - **Ch 04 (`enumerativeCountingAndPigeonhole.tsx`, slide `birthday-paradox-and-lossless-compression`):** Add **HashDoS (`2011`)** collision-flooding incident dissection (predictable DJB2/Murmur hash → $O(n^2)$ bucket chain CPU 100% DoS → keyed `SipHash-1-3`/`2-4`) and practical **Bloom filter / HyperLogLog bit-sizing math** ($m \approx 1.44 n \log_2(1/\varepsilon)$).
     - **Ch 05 (`divisibilityBezoutEuclidean.tsx`, `fermatEulerCrtRsa.tsx`):** Add `objdump -d` verification of `tzcnt` vs. `idiv`, `openssl speed rsa2048` showing CRT vs. non-CRT throughput, and non-crypto modular wraparound traps (**RFC 1982 serial number arithmetic / TCP 32-bit `seq` wraparound** `((int32_t)(a - b) < 0)` and Prometheus counter rollover).
     - **Ch 06 (`planarityColoringMatching.tsx`, slides `chromatic-coloring-brooks`, `halls-marriage-konig`):** Bridge Chaitin register coloring to **GPU SM register-file occupancy cliffs** (`nvcc --ptxas-options=-v` / `llc -debug-only=regalloc` showing 1 extra spilled register halving warp occupancy) and **Kubernetes Pod/GPU-topology scheduling Hall deficiency** ($|S| - |N(S)|$ stranded pods under taints/NUMA affinity).
4. **Thin 2024–2026 SOTA & Engineering-Lens Coverage (Perf, HFT, Cloud/K8s, AI/GPU):**
   - **Ch 01 (`predicateLogicResolution.tsx`):** Name-drops `Polonius` and `Zelkova` without tracing *how* IAM policies or Python/Rust dependency resolution (`uv` / `pubgrub` CDCL) hit exponential SAT cliffs.
   - **Ch 03 (`posetsTopoSortLattices.tsx`):** `knaster-tarski-dataflow` omits **widening operators (`∇`)** on infinite-height lattices (e.g., Linux eBPF verifier / interval abstract interpretation), where naive Kleene iteration hangs without finite-height enforcement.
   - **Ch 06 (`graphsEulerTrees.tsx`, `planarityColoringMatching.tsx`):** `graphsEulerTrees.tsx` uses Python `dict[int, list[int]]` (`hierholzer.py`) without noting **CSR (Compressed Sparse Row)** cache-line layout for billion-edge production graphs; Stage 5 stops at 2008/2016 (`Gonthier`, `Babai`) without mentioning modern MLIR/LLVM SSA register allocation or datacenter Clos/NVSwitch Birkhoff–von Neumann scheduling.
5. **Missing "Apply Tomorrow" Sizing Math in Ch 01, 02, 03, 06, 07:**
   - Only Ch 04 (Birthday threshold) and Ch 05 (RSA-CRT $2048^3$ vs $2\cdot 1024^3$) compute back-of-the-envelope capacity/latency numbers. Add concrete sizing math to Ch 01 (Tseitin clause budget $\approx 3 \cdot |\text{gates}|$ & watched-literal memory), Ch 03 (worklist iteration cap $h(L)\cdot|V|$ & CRDT tombstone overhead), Ch 06 (CSR bytes $4(|V| + 2|E|)$ vs. $V^2$ bitmatrix; GPU registers-per-thread vs. SM occupancy), and Ch 07 (L1/L2 working-set crossover $n$, Fork-Join span speedup $T_1 / T_\infty$, retry-storm amplification $\sum (p \cdot r)^k$).

### P2 — Operational & Visual Polish
6. **Minor Edge-Behind-Badge Overlap (`06-graph-theory-trees-matchings/labs/GraphColorMatchingLab.tsx`, lines 169–180 & 800–856):**
   - In preset `k4-planar-kempe`, vertex `v₄` at `(255, 170)` places its `C4` pill badge at `x=281..329, y=160..180`, directly over edge `e24` (`(392, 236)` → `(255, 170)`). Shifting `v₄`'s badge slightly below (`y + 28`) or inside the lower-left gap clears the edge.
7. **Python `adj[v].remove(u)` Linear Scan Trap (`06-graph-theory-trees-matchings/graphsEulerTrees.tsx:312`):**
   - `HIERHOLZER_CODE` uses `adj[v].remove(u)` on a Python `list`, which is $O(\deg(v))$—degrading Hierholzer from $O(|V|+|E|)$ to $O(|V|\cdot\Delta)$ on dense/high-degree De Bruijn hubs! Flagging lazy edge-ID `used[]` tombstones or doubly-linked edge pointers in the step note turns this into a genuine production performance lesson.

---

## 3. Exact Remediation Locations

| Priority | Target File | Slide ID / Component | Concrete Remediation |
|---|---|---|---|
| **P0** | `src/content/discrete/06-graph-theory-trees-matchings/planarityColoringMatching.tsx` | `four-color-kempe-intuition` (`KempeChainSvg`, L196–256) | Move `"No C1–C3 path"` box out of `v₂`'s `[253..287, 82..116]` footprint (e.g., place below `v₃` or widen left panel / shift center `cx` left to `168` and place label at `x=280`), and drop `cy` slightly (`126`, `rad=68`) so `v₁` clears the `y=32` title. |
| **P0** | `src/content/discrete/07-recurrences-asymptotic-bounds/asymptoticAnalysisAndLinearRecurrences.tsx` & `recursionTreesAndMasterTheorem.tsx` | `asymptotic-notation-limits`, `master-theorem-watershed-three-cases`, `akra-bazzi-generalized-recurrences` | Add Stage 6 production bridges: cache/SIMD/branch-misprediction crossover cliffs (Insertion vs. Quicksort, Strassen vs. GEMM, AVX2 scan vs. tree), `perf stat` / `hyperfine` measurement callout, Fork-Join Work/Span ($T_1, T_\infty$), and retry-storm geometric recurrences. |
| **P1** | `src/content/discrete/01-propositional-predicate-logic/predicateLogicResolution.tsx` | `sota-cdcl-drat-and-smt-bridge` (L774–883) | Add concrete DIMACS CNF / SMT-LIB2 + `kissat`/`drat-trim`/`z3` CLI snippet and trace how IAM policies (Zelkova) or dependency solvers (`uv`/PubGrub) encode to CDCL + hit backtracking cliffs. |
| **P1** | `src/content/discrete/02-proof-techniques-induction/inductionAndStructuralProofs.tsx` | `full-binary-tree-and-ast-proof`, `mechanized-induction-sota` | Add a production compiler constant-folding UB pitfall (`-fsanitize=undefined` / LLVM `InstCombine` signed-overflow assumptions) and a concrete `dafny verify` / `tlc2.TLC` invariant violation trace. |
| **P1** | `src/content/discrete/03-sets-relations-posets-lattices/posetsTopoSortLattices.tsx` | `kahn-vs-dfs-toposort`, `knaster-tarski-dataflow`, `crdt-join-semilattices-sota` | Add `cargo tree` / `bazel query` cycle diagnostics, lattice widening (`∇`) for infinite-height static analyzers/eBPF verifier, and CRDT tombstone OOM + LWW clock-skew monotonicity breaks. |
| **P1** | `src/content/discrete/04-combinatorics-generating-functions/enumerativeCountingAndPigeonhole.tsx` | `birthday-paradox-and-lossless-compression` (L928–1042) | Add HashDoS (2011) collision-flooding postmortem (`SipHash` defense) and Bloom filter / HLL bit-budget sizing math. |
| **P1** | `src/content/discrete/05-modular-number-theory-crt/divisibilityBezoutEuclidean.tsx` & `fermatEulerCrtRsa.tsx` | `divisibility-division-algorithm`, `binary-gcd-stein-internals`, `rsa-crt-speedup-and-fault-attack` | Add `objdump -d` (`tzcnt` vs `idiv`), `openssl speed rsa2048` CRT benchmark comparison, and RFC 1982 / TCP 32-bit sequence-number wraparound arithmetic. |
| **P1** | `src/content/discrete/06-graph-theory-trees-matchings/planarityColoringMatching.tsx` | `chromatic-coloring-brooks`, `halls-marriage-konig` | Add GPU SM register-spilling occupancy cliff (`nvcc --ptxas-options=-v` / `llc`) and K8s/Clos topology Hall-deficiency scheduling bottleneck + CSR vs. adjacency list sizing. |
| **P2** | `src/content/discrete/06-graph-theory-trees-matchings/labs/GraphColorMatchingLab.tsx` & `graphsEulerTrees.tsx` | `k4-planar-kempe` badge (L800–856); `HIERHOLZER_CODE` (L312) | Offset `v₄` badge in `k4-planar-kempe` clear of edge `e24`; note `adj[v].remove(u)` $O(\deg v)$ pitfall vs. edge-ID `used[]` array for true $O(|V|+|E|)$. |


---
