# 4-Persona Independent Audit: Deep Learning & Large Language Models (Chapters 1–16)

**Date:** 2026-12-29 17:11 UTC  
**Scope:** `curriculum/deep-learning-and-llms.md` and `src/content/deeplearning/01-*` through `16-*` (16 Chapters, 16 Interactive Labs)  
**Framework:** [REVIEW_GUIDANCE.md](REVIEW_GUIDANCE.md)

---

## Persona 1 — Tenured CS Professor & NeurIPS / ICML PC Chair

# Persona 1 Independent Audit — Deep Learning & Large Language Models Handbook (Ch 1–16)

**Reviewer Lens:** Tenured CS Professor & NeurIPS / ICML Program Chair (`REVIEW_GUIDANCE.md` §2)  
**Scope Audited:** `REVIEW_GUIDANCE.md`, `curriculum/deep-learning-and-llms.md`, `src/content/deeplearning/index.ts`, all 16 chapter `index.ts` manifests, all 32 topic `.tsx` files, all 88 `<CheckQuestion>` blocks (verified structurally and conceptually), representative interactive `labs/*.tsx` simulators (Ch 3, 4, 10, 11, 16), and web verification of contested theorems and 2022–2026 citations.

---

## Overall Grade: **A-**

The handbook executes the 6-stage anti-compression mandate at a remarkably high level across all 16 chapters (56,565 total lines across 48 files). Every canonical topic in the syllabus—from Novikoff/Cybenko/Telgarsky through Kaiming/RMSNorm/Muon/μP, HiPPO/S4/Mamba-2 SSD/MLA, 1-WL/E(3)/eSEN/UMA, InfoNCE/DINOv3/I-JEPA, Flows/ELBO/FSQ/R3GAN, Score SDEs/Flow Matching/MeanFlow/DiT, WSD/BLT/Chinchilla, ICL/YaRN/CoT $TC^0$/o1/R1, DPO/IPO/SimPO/KTO/Dr. GRPO/DAPO/Kalai–Vempala, Superposition/TopK-JumpReLU SAEs/CLTs/TIES/TSV, DreamerV3/V-JEPA 2/Sora/Cosmos/Diffusion Forcing/$\pi_0$, and 2025–2026 MDLM/BD3-LM/LLaDA/Titans/NSA/MoBA/mHC/Transfusion/VAR/Huginn/Coconut—is taught with genuine derivations, tensor-shape discipline, production failure forensics, and interactive POE labs rather than hand-waving summaries.

A strict **A+** is withheld solely due to **6 P0 mathematical, diagrammatic, and citation defects** detailed below that must be fixed before student or public release.

---

## Top Strengths

1. **Uncompromising Formal & Tensor Rigor:** Derivations consistently preserve exact hypotheses, signs, and matrix dimensions (e.g., $\frac{1}{\sqrt{d_k}}$ attention variance, DeepSeek MLA low-rank KV absorption with decoupled RoPE, VP/VE SDE $\leftrightarrow$ Fokker–Planck PF-ODE $\leftrightarrow$ Conditional Flow Matching bridge, closed-form KL-regularized RLHF Gibbs bijection $\to$ exact DPO $Z(x)$ cancellation, and Johnson–Lindenstrauss / Welch bounds for superposition).
2. **Traceable Worked Numerical Examples:** Almost every mechanism includes concrete small-matrix or scalar arithmetic students can check by hand (XOR / MLP backprop, RoPE 4-pair wavelengths at $d_h=8$, 4-node MPNN/GIN vs. MEAN/MAX multiset collisions, DINO 3-prototype centering/sharpening, 2-state ELBO gap $+0.511 = D_{\mathrm{KL}}([0.5,0.5]\,\|\,[0.1,0.9])$, BPE $79 \to 70 \to 61 \to 54 \to 47$, BoN KL at $N=4, 43, 256$, and TIES disjoint mean).
3. **2024–2026 Frontier Accuracy & Attribution Honesty:** Web verification confirmed that even subtle 2025–2026 arXiv claims across the chapters—including `DINOv3` (`arXiv:2508.10104`), `V-JEPA 2` (`2506.09985`), `V-JEPA 2.1` (`2603.14482`), `mHC` (`2512.24880`), `Huginn` (`2502.05171`), `MeanFlow` (`2505.13447`), `BLT` (ACL 2025), `Sana` (ICLR 2025), `TarFlow`/`STARFlow`/`JetFormer`/`BSQ-ViT`, `eSEN` (ICML 2025), `UMA` (NeurIPS 2025), `LLaDA` (`2502.09992`), `Dream 7B`, and `TTT` (ICML 2025)—correspond to real papers, while failure modes of recent recipes (e.g., Vanilla GRPO $1/|o_i|$ length bias, DPO likelihood displacement, offline RM Goodhart curves, 1-step dLLM product-of-marginals KL) are cleanly analyzed.
4. **High-Signal `<CheckQuestion>` & POE Lab Integration:** Across all **88 `<CheckQuestion>` blocks**, `correctId` alignment is 100% consistent and distractors target real conceptual bugs (e.g., confusing RoPE OOD vs. attention dilution, conflating per-token loss vs. bits-per-byte, or misdiagnosing dead groups in GRPO).

---

## P0 Must-Fix Bugs / Mathematical / Citation Issues

### P0-1. Wrong Muon $\mu$P Hidden-Layer Scaling Exponent
- **File:** `src/content/deeplearning/03-optimization-dynamics-mup-generalization/optimizationGeometryAndMup.tsx`
- **Slide / Lines:** `mup-width-scaling-rules` (Width-Scaling Exponents table), **L1159**
- **Bug:** The `Muon Spectral Scale` cell for `Hidden Matrix (n → n)` states `Θ(√(d_out/d_in)) / √n`.
- **Why it is wrong:** Dividing by an extra $\sqrt{n}$ makes a square $n\times n$ Muon update scale as $\Theta(1/\sqrt{n})$. Because the polar factor $O_t = U V^\top$ has unit $\ell_2 \to \ell_2$ operator norm, its induced $\mathrm{RMS} \to \mathrm{RMS}$ norm is $\|O_t\|_{\mathrm{RMS}\to\mathrm{RMS}} = \sqrt{d_{\text{in}}/d_{\text{out}}}$. Thus spectral $\mu$P (keeping $\|\Delta W x\|_{\mathrm{RMS}} = \Theta(1)$) requires scaling the update by $\Theta(\sqrt{d_{\text{out}}/d_{\text{in}}})$ (which is $\Theta(1)$ for $n\times n$), **not** dividing by $\sqrt{n}$ (which collapses updates to the $O(1/\sqrt{n})$ lazy regime as $n \to \infty$ and directly contradicts L786 and L1131 in the same file).
- **Fix:** Change L1159 to `Θ(√(d_out/d_in)) [Θ(1) if n×n]`.

### P0-2. Wrong VAR Attention Compute Complexity
- **File:** `src/content/deeplearning/16-frontier-architectures-dllms-omni-recurrent/omniModalAndRecurrentDepth.tsx`
- **Slide / Lines:** `var-next-scale-prediction` (`VAR Multi-Scale Autoregressive Factorization`), **L356**
- **Bug:** Step 4 states `Attention compute: \mathcal{O}(n^4) \to \mathcal{O}(n^2 \log n)`.
- **Why it is wrong:** For an $n\times n$ grid ($N = n^2$ tokens), self-attention at the final scale alone attends over $n^2$ queries against $\approx \tfrac{4}{3}n^2$ cumulative keys, costing $\mathcal{O}((n^2)^2) = \mathcal{O}(n^4)$ compute—NOT $\mathcal{O}(n^2 \log n)$. As proven in Tian et al. (VAR, NeurIPS 2024, Appendix B), VAR reduces **total uncached autoregressive generation complexity** from $\mathcal{O}(n^6)$ (conventional raster AR without KV caching) down to **$\mathcal{O}(n^4)$**, while cutting sequential forward passes from $n^2$ to $K = \mathcal{O}(\log n)$.
- **Fix:** Change L356 to `\text{Uncached AR gen compute: } \mathcal{O}(n^6) \to \mathcal{O}(n^4)` (or distinguish sequential steps $n^2 \to K \approx 10$ vs. total attention FLOPs $\mathcal{O}(n^4)$).

### P0-3. Swapped Goodhart Formula for Best-of-N vs. RL (Gao, Schulman & Hilton, 2023)
- **File:** `src/content/deeplearning/13-llm-post-training-alignment-hallucinations/sftRlhfDpoAlignment.tsx`
- **Slide / Lines:** `GoodhartCurveSvg` (**L243**) and `goodhart-reward-overoptimization` notes (**L856–857**)
- **Bug:** L856 states `R_gold(d) = d(α_bof − β_bof log d) for Best-of-N (and a closely related shifted form for RL)`, and `GoodhartCurveSvg` L243 labels the curve `R_gold(d) = d·(α − β_RM · log d)`.
- **Why it is wrong:** In Gao, Schulman & Hilton (*Scaling Laws for Reward Model Overoptimization*, ICML 2023), the $\log d$ term belongs to **RL (PPO)**—$R_{\text{RL}}(d) = d(\alpha_{\text{RL}} - \beta_{\text{RL}} \log d)$—whereas **Best-of-N** is **linear** inside the parentheses: $R_{\text{BoN}}(d) = d(\alpha_{\text{BoN}} - \beta_{\text{BoN}} d)$ (which Chapter 12 `reasoningTestTimeCompute.tsx` L948 & L972 correctly states).
- **Fix:** Update `sftRlhfDpoAlignment.tsx` L243 and L856–857 to give $d(\alpha_{\text{RL}} - \beta_{\text{RL}} \log d)$ for RL and $d(\alpha_{\text{BoN}} - \beta_{\text{BoN}} d)$ for Best-of-N.

### P0-4. Three Incorrect Entries in 2D Cross-Correlation SVG Trace
- **File:** `src/content/deeplearning/04-cnns-spatial-equivariance/convArithmeticAndReceptiveFields.tsx`
- **Slide / Lines:** `CrossCorrTraceSvg`, **L135–139** (vs. input `X` at L60–65 and kernel `W = [[1,-1],[2,0]]` at L107–110)
- **Bug:** `Output Y (3x3)` renders `[[5, 4, 2], [2, 7, 4], [0, 6, 1]]`. Computing $(X \star W)$ from L60–110 gives:
  - $Y[0,2] = 0(1) + 1(-1) + 2(2) + 0(0) = \mathbf{3}$ (SVG shows `2`; note L402 even computes `3` and L431 remarks on the SVG discrepancy!)
  - $Y[2,1] = 4(1) + 1(-1) + 1(2) + 0(0) = \mathbf{5}$ (SVG shows `6`)
  - $Y[2,2] = 1(1) + 3(-1) + 0(2) + 2(0) = \mathbf{-2}$ (SVG shows `1`)
- **Fix:** Update L136–138 to `[[5, 4, 3], [2, 7, 4], [0, 5, -2]]` and remove the stale discrepancy note at L431–433.

### P0-5. Impossible ReLU Vector Arithmetic in Privileged-Basis SVG
- **File:** `src/content/deeplearning/14-mechanistic-interpretability-saes-merging/superpositionAndSparseAutoencoders.tsx`
- **Slide / Lines:** `PrivilegedBasisSvg`, **L76–79**
- **Bug:** Panel B sets `z = [1.0, −1.0]ᵀ`, `Rotate 45°: Qz = [0, −1.41]ᵀ`, and then prints `Qᵀ ReLU(Qz) = [−0.71, 0.71]ᵀ!`.
- **Why it is wrong:** Since both components of `[0, −1.41]ᵀ` are $\le 0$, $\mathrm{ReLU}([0, -1.41]^\top) = [0, 0]^\top$, so $Q^\top \mathrm{ReLU}(Qz) = [0, 0]^\top$, not $[-0.71, 0.71]^\top$! (Or under $+45^\circ$ rotation $Qz = [1.41, 0]^\top$, yielding $Q^\top \mathrm{ReLU}(Qz) = [1.0, -1.0]^\top \neq [1.0, 0.0]^\top$.)
- **Fix:** Fix L79 to `Qᵀ ReLU(Qz) = [0.0, 0.0]ᵀ ≠ [1,0]ᵀ!` (or rotate by $+45^\circ$ to `[1.41, 0]ᵀ` so `Qᵀ ReLU(Qz) = [1.0, −1.0]ᵀ ≠ [1.0, 0.0]ᵀ`).

### P0-6. Misattributed Coauthor in Tensor Programs V Citation
- **File:** `src/content/deeplearning/03-optimization-dynamics-mup-generalization/optimizationGeometryAndMup.tsx`
- **Slide / Lines:** `mup-width-scaling-rules` references, **L1116–1119**
- **Bug:** Lists `authors: 'Yang, Yu, Babuschkin, Sidor, Pachocki'`, `venue: 'ICML'`, `year: 2022`.
- **Why it is wrong:** The second author of *Tensor Programs V* (`arXiv:2203.03466`) is **Edward J. Hu** (`Hu`, as correctly cited in Ch 2 `backpropAndInitialization.tsx` L1188), **not** `Yu`. Furthermore, TP-V is `arXiv:2203.03466` (originally accepted/presented at NeurIPS 2021 proceedings / posted March 2022), not `ICML`.
- **Fix:** Align with Ch 2: `authors: 'Yang, Hu, Babuschkin, Sidor, Liu, Farhi, Ryder, Pachocki, Chen & Gao'`, `venue: 'NeurIPS / arXiv:2203.03466'`.

---

## P1 Improvements (High-Value Clarity, Precision & Cross-Link Fixes)

1. **Aliasing Diagram Fails to Demonstrate Aliasing (`04/.../convArithmeticAndReceptiveFields.tsx`, `AliasingDiagramSvg`, L311–328):**
   - Both `x = [0, 0, 1, 0, 1, 0]` and `Shift +1: [0, 0, 0, 1, 0, 1]` evaluate to `[0, 1, 1]` under stride-2 `MaxPool(k=2, s=2)`! Replacing with the sequence used in `StateTrace` at L1085 (`[0, 1, 0, 0, 1, 0] → [1, 0, 1]` vs. shifted `[0, 0, 1, 0, 0, 1] → [0, 1, 1]`) fixes the broken visual proof.
2. **Stale Cross-Chapter Numbers (Ch 2, Ch 6, Ch 8):** Several chapters appear to have been numbered against an earlier outline:
   - `02/.../residualsNormsAndStability.tsx` L575: cites `Chapter 13` for mechanistic interpretability (actual chapter is **Chapter 14**).
   - `06/.../positionalGeometryMoeExpressivity.tsx` L713: cites `Chapter 11` for CoT/test-time scaling (actual is **Chapter 12**); L934 says `Chapter 7 builds directly on this foundation to examine post-attention sequence models (SSMs/Mamba) and pre-training scaling laws` (SSMs were **Chapter 5**, Ch 7 is **GNNs**, scaling laws are **Chapter 11**).
   - `08/.../contrastiveInfoNceClipSiglip.tsx` L1372: cites `Chapter 9 / Multimodal VLMs` (Ch 9 is Flows/VAEs/GANs; multimodal omni-models are **Chapter 16**).
   - `08/.../nonContrastiveDinoMaeJepa.tsx` L1201: cites `Chapter 10/11` for generative video diffusion simulators (actual is **Chapter 15**).
3. **Raw Unrendered LaTeX in Prose / CheckQuestion Props (Ch 15 & Ch 16):**
   - `16/.../discreteDiffusionAndHybridMemory.tsx` L251: renders literal markdown `$L$` (`Emitting $L$ tokens takes $L$ full...`) instead of `<MathFormula tex="L" />`.
   - `15/.../latentDynamicsAndJepaWorldModels.tsx` L560 & L571: `x_{\le t}` appears verbatim inside the plain-text `<CheckQuestion scenario=...>` and option `label` strings; replace with Unicode `x_{≤t}` for clean rendering.
4. **Precision Terminology on `bf16` Mantissa Bits (`11/.../scalingLawsAndTrainingStability.tsx`, L1235):**
   - Writes `bf16's 8-bit mantissa represents logits with a spacing of 0.25 between 32 and 64`. IEEE `bfloat16` has an **8-bit exponent** and a **7-bit explicit mantissa** (8 bits of total significand precision including the implicit leading 1, giving $\mathrm{ulp}(32) = 32 \cdot 2^{-7} = 0.25$). Clarifying "7-bit explicit mantissa (8-bit significand)" prevents conflating exponent and mantissa bit widths.
5. **Minor arXiv Year vs. Conference Year Discrepancies (Ch 2 & Ch 11):**
   - `02/.../residualsNormsAndStability.tsx` L981 & `11/.../scalingLawsAndTrainingStability.tsx` L1074 cite `OLMo 2` (`arXiv:2501.00656`) with `year: 2024` (technical release was late Dec 2024, arXiv posting Jan 2025 — note `2024/2025` or `year: 2025`). Conversely, `09/.../gansDiagnosticsAndLab.tsx` L845 (`R3GAN`, NeurIPS 2024, `arXiv:2501.05441`) legitimately won NeurIPS 2024 before its Jan 2025 arXiv posting; adding a parenthetical clarifies why the arXiv prefix is `2501`.

---

## P2 Polish

1. **`YARN_CODE` Default Argument Bug Risk (`12/.../iclInductionLongContext.tsx`, L197):** `apply_rope` calls `yarn_attention_scale()` without passing `s`, silently hardcoding `s=16.0` even if `inv_freq` used another scale factor. Pass `s` explicitly into `apply_rope` / `yarn_attention_scale(s)`.
2. **PyTorch `std()` Bessel Correction vs. GRPO Population Std (`13/.../grpoRlvrHallucinations.tsx`, L19 vs. L68):** `GRPO_STEP_CODE` L19 uses `rewards.std(dim=-1, keepdim=True)` (default `unbiased=True`, giving $\sigma = 0.577$ on $[1,0,1,0]$), whereas `GrpoGroupDiagramSvg` L68 computes population std $\sigma_r = 0.50$. Passing `unbiased=False` in `GRPO_STEP_CODE` makes the code and SVG match identically.
3. **Lab Wording Clarity (`03/.../OptDynamicsAndMupLab.tsx`, L580):** `Output init ~ 1/n²` refers to initialization **variance** ($\sigma^2 = 1/n^2$, whereas std scales as $1/n$); writing `Output var ~ 1/n²` removes ambiguity.
4. **Balanced Forman Curvature Degenerate Edge Guard (`07/.../pathologiesExpressivityAndEquivariance.tsx`, L484):** Add Topping et al.'s (ICLR 2022) Definition 1 boundary guard $\min(d_i, d_j) = 1 \implies \mathrm{Ric}(i,j) = 0$ (which prevents division by zero on leaves when evaluating $\sharp_\Box$ / triangles).


---

## Persona 2 — Principal AI/ML Engineer (Consumer)

# Persona 2 Independent Audit: Deep Learning & Large Language Models (`src/content/deeplearning/`)

**Reviewer Persona:** Principal AI/ML Engineer (reading cold both as a first-principles refresher and as a Staff+ 2024–2026 reference)  
**Rubric:** `REVIEW_GUIDANCE.md` (§3) & `curriculum/deep-learning-and-llms.md`  
**Grade:** **`A-`**

---

## Executive Verdict

Across 16 chapters (`01-*` through `16-*`), `Deep Learning & Large Language Models` delivers one of the strongest Staff+ mathematical and architectural curricula possible: it climbs cleanly from single-neuron half-spaces (`XOR`, Telgarsky depth separation, reverse-mode VJP DAGs) through modern 2024–2026 frontiers (Muon, Mamba-2 SSD, Gated DeltaNet, MLA, V-JEPA 2, Flow Matching, Dr. GRPO/DAPO, SAEs/CLTs, Diffusion Forcing, $\pi_0$, Discrete Diffusion LLMs, Titans, NSA/MoBA, mHC, Transfusion/VAR, Coconut/Huginn). Cross-subject boundary hygiene with `ML & Systems for AI` (`src/content/ml/`) is remarkably clean.

The grade is held to **`A-`** (rather than `A`/`A+`) by a small set of **P0** clarity, prerequisite, and accuracy defects—most notably a worked-trace numerical contradiction in Ch 5 (`1.540` vs. `3.60`), an unrendered raw `$L$` LaTeX literal in Ch 16, false/missing prerequisite closures in Ch 5 and Ch 13 (`GAE`/`RLOO`/policy gradients), a forward RoPE dependency in Ch 6 MLA, skipped Stage 1 warmups in four subsections, and four stale chapter-number cross-references.

---

## Top Strengths

1. **Concrete Hand-Traceable Stage 1 Anchors Before Formalism:** Almost every major pillar opens with small-number hand arithmetic before deriving the general theorem—e.g., 4-op scalar DAG (`02-backprop-init-residuals-norms/backpropAndInitialization.tsx` · `dag-forward-backward-hand-trace`), 2D ravine $\kappa=100$ (`03-optimization-dynamics-mup-generalization/optimizationGeometryAndMup.tsx` · `landscape-ravine-intuition`), 3-step scalar DDPM $x_0=2$ (`10-diffusion-score-sdes-flow-matching/diffusionScoreSdesAndGuidance.tsx` · `dl10-ddpm-forward-intuition`), 4-token Mamba-2 SSD check (`05-rnns-ssms-mamba-linear-sequence/ssmsHippoMambaAndLinearSequence.tsx` · `worked-ssd-matrix-vs-recurrence`), $S_5$ cup-swap scratchpad (`12-icl-long-context-reasoning-test-time/reasoningTestTimeCompute.tsx` · `cot-cups-hand-trace`), and $120^\circ$ superposition packing (`14-mechanistic-interpretability-saes-merging/superpositionAndSparseAutoencoders.tsx` · `privileged-vs-rotation-invariant`).
2. **Cohesive Cross-Chapter Derivation Chains:** Advanced 2024–2026 derivations genuinely build on earlier chapters rather than dropping standalone formulas: Ch 10 derives DDPM ELBO from Ch 9 VAEs and connects Flow Matching to PF-ODEs; Ch 13 inverts the Ch 13.1.2 Gibbs optimum $\pi^*_\beta$ to cancel $Z(x)$ in DPO; Ch 15 bridges Ch 8 I-JEPA and Ch 10 DiT into `V-JEPA 2-AC`, `Sora`/`Cosmos`, and $\pi_0$ flow-matching action chunks; Ch 16 builds `BD3-LM`, `Titans`, `mHC` (previewed in Ch 2), `Transfusion`, and `Coconut`/`Huginn` directly on Ch 5, 6, 10, 12, and 15.
3. **High-Precision Reference & Lookup Ergonomics:** `<Callout kind="invariant">`, `<StateTrace>` failure matrices, `<MetricChart>` memory comparisons (e.g., 128K per-layer state in `linear-seq-state-memory-comparison`, KV elems in `mha-gqa-mqa-tradeoffs`), and Stage 6 Staff playbooks (e.g., `staff-frontier-architecture-matrix`, `post-training-forensics-table`) make lookup fast without fluff.
4. **Clean Cross-Subject Boundary vs. `src/content/ml/`:** `deeplearning/` owns mathematical theory, architectures, representation/alignment proofs, and interpretability; `src/content/ml/` owns Roofline/HBM mechanics, FlashAttention SRAM tiling, Triton/CUDA Graphs, FP8/FP4 quantization, DualPipe/DeepEP, vLLM PagedAttention, veRL/OpenRLHF cluster orchestration, and EPD disaggregation. Shared pillars (MLA, MoE, DPO/GRPO, DiT) are cleanly differentiated by abstraction layer.

---

## P0 Must-Fix Clarity, Prerequisite & Accuracy Gaps

### 1. Numerical Contradiction in Worked Mamba-2 SSD Trace (`Ch 5`)
- **File + Slide ID:** `src/content/deeplearning/05-rnns-ssms-mamba-linear-sequence/ssmsHippoMambaAndLinearSequence.tsx` · `worked-ssd-matrix-vs-recurrence` (line 751)
- **Issue:** The `takeaway` states: *"Evaluating $y_3$ recursively in $O(T)$ or via row 3 of $L \odot (CB^T)$ yields the exact same scalar **1.540** to machine precision."* However, the `<StateTrace>` and summary box immediately below (lines 774–799) compute $y_3 = 2.00 + 1.60 = \mathbf{3.60}$ and $0.20(1) + 0.40(2) + 1.60(1) + 1.00(1) = \mathbf{3.60}$.
- **Fix:** Update `1.540` in `takeaway` to `3.60`.

### 2. Unrendered Raw LaTeX Dollar Signs on Slide Canvas (`Ch 16`)
- **File + Slide ID:** `src/content/deeplearning/16-frontier-architectures-dllms-omni-recurrent/discreteDiffusionAndHybridMemory.tsx` · `dllm-escaping-ar-bottlenecks` (line 251)
- **Issue:** Card 1 (`Serial Decoding Ceiling`) renders literal `$L$` in JSX prose: `Emitting $L$ tokens takes $L$ full memory-bandwidth-bound forward passes.`
- **Fix:** Replace both `$L$` occurrences with `<MathFormula tex="L" />`.

### 3. False Prerequisite Claims & Missing RL / Linear Algebra Warmups (`Ch 5`, `Ch 13`)
- **Ch 5 Matrix Exponentials (`05-rnns-ssms-mamba-linear-sequence/index.ts` line 11 & `ssmsHippoMambaAndLinearSequence.tsx` · `dl-05-04-hippo-s4-diagonal-lti`, line 263):** Declares `prerequisites: 'Chapters 2–3 (Backprop through DAGs & Linear Algebra/Matrix Exponentials)'` and `'Chapters 2–3 (Matrix Exponentials & Complex Diagonalization)'`. Chapters 2–3 never teach matrix exponentials $\exp(\Delta A)$ or complex diagonalization. While `lti-ssm-dual-view-intuition` gives a helpful 1D scalar example, the prerequisite declaration is false and ZOH $(\Delta A)^{-1}(\exp(\Delta A) - I)\Delta B$ should include a 1-sentence note defining $\exp(M) = \sum_{k\ge 0} M^k/k!$ (or noting it reduces to scalar $e^{\Delta\lambda_n}$ under diagonalization).
- **Ch 13 Policy Gradients, `GAE`, and `RLOO` (`13-llm-post-training-alignment-hallucinations/sftRlhfDpoAlignment.tsx` · `dl-13-1-2-rlhf-ppo` line 654 & `ppo-four-model-internals` lines 751, 784–786; `grpoRlvrHallucinations.tsx` · `grpo-failure-modes-length-dead-groups` line 361):**
  - Section `13.1.2` declares `'Policy Gradients & Variance Reduction'` as a prerequisite, yet Chapters 1–12 never cover RL policy gradients (`REINFORCE`, value baselines, `GAE`, or importance-ratio clipping).
  - `ppo-four-model-internals` uses **`GAE`** (`+ GAE mechanics`, `Compute GAE advantages Â_t`) without ever expanding *Generalized Advantage Estimation* or explaining what $\gamma, \lambda, \delta_t$ mean.
  - `grpo-failure-modes-length-dead-groups` (line 361) cites `an unbiased RLOO-style baseline gradient` without expanding or defining **`RLOO`** (*REINFORCE Leave-One-Out*).
- **Fix:** Add a brief 1-slide Stage 1/2 Policy Gradient & Variance-Reduction warmup (or concise inline derivation box defining REINFORCE baseline $\to$ GAE $\delta_t$ $\to$ PPO clipping) in `13.1.2`, expand `GAE` and `RLOO` on first use, and link `ML & Systems Ch 12 (Post-Training Systems)` for distributed rollout infra.

### 4. Forward-Reference Ordering Leak: `RoPE` Used Before Definition (`Ch 6`)
- **File + Slide IDs:** `src/content/deeplearning/06-transformers-attention-positional-geometry/attentionMechanicsAndKvCompression.tsx` · `entropy-collapse-sinks-qknorm` (line 521) and `decoupled-rope-and-state-trace` (lines 797–917)
- **Issue:** Section `6.1.2` (`dl-06-mha-gqa-mla-compression`) proves MLA's Decoupled RoPE trick using $R_{j-t}$, `non-commutative rotary angles`, and `(q_{t,h}^R)^T k_j^R`, and CheckQuestion `check-mla-absorption-rope` tests why $W_h^{UQ \top} R_{j-t} W_h^{UK}$ blocks absorption—**before** Section `6.2.1` (`rope-complex-rotation-derivation`) defines what RoPE or $R_{j-t}$ is. A cold reader cannot verify why RoPE is non-commutative in Section 6.1.2 without flipping ahead.
- **Fix:** Either move `6.2.1` (Positional Geometry & RoPE) ahead of `6.1.2` (MLA), or add a crisp 2-line forward-box on `decoupled-rope-and-state-trace` defining $R_m$ as a $2\times 2$ block-diagonal rotation satisfying $R_t^\top R_j = R_{j-t}$.

### 5. Wrong Cross-Chapter References in Reference Mode (`Ch 2`, `Ch 6`, `Ch 8`)
- `02-backprop-init-residuals-norms/residualsNormsAndStability.tsx` · `post-act-pre-act-highway-topologies` (line 575): cites `mechanistic interpretability (Chapter 13)` — **should be Chapter 14**.
- `06-transformers-attention-positional-geometry/positionalGeometryMoeExpressivity.tsx` · `formal-expressivity-tc0-and-raspl` (line 713): cites `(Chapter 11)—explaining test-time scaling` — **should be Chapter 12**.
- `08-self-supervised-contrastive-jepa/contrastiveInfoNceClipSiglip.tsx` · `clip-blind-spots-forensics` (line 1372): cites `Chapter 9 / Multimodal VLMs` — Ch 9 is Flows/VAEs/GANs; VLMs/omni-modal are **Chapters 15–16**.
- `08-self-supervised-contrastive-jepa/nonContrastiveDinoMaeJepa.tsx` · `vjepa2-and-vjepa21-frontier` (line 1201): cites `Generative video diffusion simulators (Chapter 10/11)` — Ch 11 is LLM Pre-Training; video simulators are **Chapter 15** (building on Ch 10 Diffusion/DiT).

---

## P1 High-Impact Improvements

1. **Restore Missing Stage 1 Warmups & Fix Backwards Section Ordering:**
   - `04-cnns-spatial-equivariance/modernConvnetsAndGroupEquivariance.tsx` · `4.2.1` (`resnet-bottleneck-vs-inverted`): starts straight at `Stage 3`; add a brief Stage 1 motivating failure (why naive 3×3 stacking hits accuracy/FLOP saturation before bottlenecks) and define `Swin-T`/`ViT` briefly in `notes` (since ViTs/Transformers aren't covered until Ch 6).
   - `07-gnns-geometric-deep-learning/pathologiesExpressivityAndEquivariance.tsx` · `7.2.1` (`oversmoothing-dirichlet-energy-collapse`): starts at `Stage 2 · Proof`; precede it with a 2-step hand-traceable numerical example (e.g., 2-node/3-node averaging converging to equal values) before Dirichlet energy.
   - `13-llm-post-training-alignment-hallucinations/sftRlhfDpoAlignment.tsx` · `13.1.3` (`dpo-analytical-derivation`): starts directly at `Stage 2 · Exact Derivation`; add a quick Stage 1 numerical intuition slide (e.g., showing how raising $\log \pi_\theta(y_w) - \log \pi_{\text{ref}}(y_w)$ and lowering $y_l$ acts as an implicit reward margin).
   - `15-world-models-video-simulators-vla/videoSimulatorsDiffusionForcingAndVla.tsx` · `15.2.2` (`world-model-failure-taxonomy`): opens with `Stage 4 · Failure Modes` before introducing VLA concepts (`Stage 3/5`) and lacks a Stage 1 embodied-control bridge; reorder or open `15.2.2` with a crisp Stage 1 intuition slide on closing the perception-to-action loop, placing `world-model-failure-taxonomy` after `15.2.1` or after introducing the architectures.
2. **Eliminate Remaining Unexplained Acronyms on First Appearance:**
   - `06-transformers-attention-positional-geometry/attentionMechanicsAndKvCompression.tsx` · `entropy-collapse-sinks-qknorm` (lines 462, 490): expand `<BOS>` (*Beginning-of-Sequence* token) on first use.
   - `15-world-models-video-simulators-vla/videoSimulatorsDiffusionForcingAndVla.tsx` · `world-model-failure-taxonomy` (lines 684, 739) & `staff-eval-and-architecture-harness` (line 1036): expand `FVD` (*Fréchet Video Distance*) on first use.
   - `16-frontier-architectures-dllms-omni-recurrent/discreteDiffusionAndHybridMemory.tsx` · `ctmc-sedd-mdlm-derivation` (lines 290–322): expand `D3PM`, `CTMC` (*Continuous-Time Markov Chain*), `SEDD`, and `MDLM` inline on the canvas (not only in `notes` of slide 1 or the `references` footer).
3. **Align `DpoGrpoAlignmentLab.tsx` Formula With Slide/Step-Summary Text (`Ch 13`):**
   - In `13-llm-post-training-alignment-hallucinations/labs/DpoGrpoAlignmentLab.tsx` (lines 164 & 168), `computeRlhfGoodhart` computes `d * (alpha - gamma * Math.log(1 + d))` whereas `stepSummaries[2]` (line 56) and `sftRlhfDpoAlignment.tsx` (`goodhart-reward-overoptimization`, line 243) state $R_{\text{gold}}(d) = d(\alpha - \gamma \ln d)$ peaking at $d^* = \exp(\alpha/\gamma - 1)$. Using $\ln(1+d)$ shifts the empirical peak away from the stated formula $d^*$; either display the regularized $\ln(1+d)$ formula consistently in the lab subtitle/summary or align the analytical peak expression.

---

## P2 Polish

1. **Explicit Cross-Subject Links to `ML & Systems for AI`:** In Ch 6 (`mha-gqa-mqa-tradeoffs`, `deepseek-mla-low-rank-derivation`), Ch 10 (`dl10-production-forensics`), and Ch 13 (`ppo-four-model-internals`, `grpo-formal-objective-code`), add explicit 1-line cross-links to `AI Systems` chapters (Ch 4–5 FlashAttention/KV Roofline, Ch 8 MLA/EP All-to-All, Ch 11 DiT Sequence Parallelism/TeaCache, Ch 12 veRL/OpenRLHF) so Staff engineers know immediately where to look up kernel/cluster sizing.
2. **Note VAR Scale-Count Difference in Ch 16 Lab (`FrontierArchitectureLab.tsx` lines 291 vs. `omniModalAndRecurrentDepth.tsx` line 356):** The slide notes $K \approx 10$ scales for $16\times 16$ VAR (using non-dyadic intermediate steps), whereas the lab computes dyadic scales `Math.log2(gridDim) + 1` ($= 5$ for $16\times 16$). Adding a 4-word note `(dyadic 1, 2, 4, …, G)` in the lab prevents minor confusion.
3. **Minor Reference Hygiene:** In `16-frontier-architectures-dllms-omni-recurrent/omniModalAndRecurrentDepth.tsx` · `chameleon-discrete-vq-stability` (line 299), briefly clarify *"Swin-style norm reordering"* (applying norm after attention/FFN inside the residual block rather than before) for readers who haven't memorized Swin Transformer v2.


---

## Persona 3 — University Professor & Instructional / Slide Designer

# Persona 3 Pedagogy & Slide Design Audit — `Deep Learning & Large Language Models` (Ch 1–16)

**Overall Pedagogy & Slide Craft Grade:** **`B+`**  
*(450 slides across 32 topic `.tsx` files + 16 interactive `labs/*.tsx`; audited against `REVIEW_GUIDANCE.md` §4.)*

---

## Executive Summary
The curriculum exhibits standout visual-component diversity, strict `<Fragment>` discipline (zero mismatches across 364 tags), and strong interactive lab engineering (15/16 labs implement a 4-stage Predict → Compute/Observe → Verify → Explain cycle and all 16 honor `useSlidePlayback().reducedMotion`). However, four systemic defects prevent an `A`/`A-`: **(1)** 35 inline `gridTemplateColumns` rules omit `minmax(0, 1fr)` (24 wrapping KaTeX display/inline equations), **(2)** 6 files render literal LaTeX braces (`_{...}` / `^{...}`) inside SVG `<text>` nodes, **(3)** `04-cnns-spatial-equivariance/modernConvnetsAndGroupEquivariance.tsx` overflows an SVG container by ~52 px and Ch 07/Ch 04 place multi-preset labs ahead of covered concepts, and **(4)** **86/88 (97.7%)** `<CheckQuestion>` items make the correct answer the longest option (up to `3.50×` the average distractor).

---

## Top Strengths
1. **100% `<Fragment>` & `Derivation` Pacing Integrity:** Across all 450 slides and 364 `<Fragment>` tags, **0** slides have a `fragments: N` vs. `max(<Fragment index={N}>)` mismatch, **0** `<Fragment>` tags appear inside `notes`, and all **75** `revealAllByDefault={false}` usages are strictly on `<Derivation>` primitives.
2. **High Component Diversity & Zero Card-Grid Streaks:** Zero instances of 3+ consecutive `lab-grid-2`/`lab-grid-3` text-only slides. Visual load is distributed across **92** custom inline SVGs (plus lab SVGs), **79** `<Derivation>`, **43** `<StateTrace>`, **38** `<MetricChart>`, **34** `<CodeWalkthrough>`, **10** `<SequenceDiagram>`, **88** `<CheckQuestion>`, and **16** `<CustomLab>` modules (with **0** invalid `<Callout kind>` values).
3. **Balanced `<CheckQuestion>` Answer Keys:** Across all 88 questions, `correctId` is evenly distributed: **`a`: 19, `b`: 25, `c`: 25, `d`: 19**.
4. **Universal `reducedMotion` Gating & Strong POE Lab Architecture:** All 16 `labs/*.tsx` files destructure `useSlidePlayback().reducedMotion` and short-circuit `useGSAP` animations when enabled; 15/16 labs enforce a structured 4-step Predict → Observe → Explain workflow with hypothesis selection before revealing verdicts.

---

## P0 Design / SVG / Fragment / Lab Bugs

### 1. Unconstrained Inline `1fr` Grids Wrapping KaTeX Math (24 math grids; 35 total)
Unlike `.lab-grid-2` in `src/styles/primitives.css:614` (`repeat(2, minmax(0, 1fr))`), these inline grids use `1fr 1fr`, `1fr 1fr 1fr`, or `repeat(6, 1fr)` (`minmax(auto, 1fr)`), allowing wide KaTeX `.katex-display` equations to push columns past 50% and overflow the `1440×900` panel:
- **Ch 06:**
  - `06-transformers-attention-positional-geometry/attentionMechanicsAndKvCompression.tsx:469` (`entropy-collapse-sinks-qknorm`, KaTeX)
  - `06-transformers-attention-positional-geometry/positionalGeometryMoeExpressivity.tsx:370` (`alibi-vs-nope-causal-symmetry`, KaTeX), `:589` (`deepseek-aux-free-and-fine-grained-moe`, wide multi-sum KaTeX), `:671` (`formal-expressivity-tc0-and-raspl`, KaTeX)
- **Ch 10:**
  - `10-diffusion-score-sdes-flow-matching/diffusionScoreSdesAndGuidance.tsx:455` (`dl10-schedule-pathologies`, KaTeX), `:1079` (`dl10-cfg-pathologies-fixes`), `:1158` (`dl10-edm-preconditioning`, KaTeX)
  - `10-diffusion-score-sdes-flow-matching/flowMatchingDistillationAndDit.tsx:413` (`dl10-reflow-ot-coupling`, KaTeX), `:550` (`dl10-progressive-distillation`, KaTeX), `:759` (`dl10-one-step-landscape`)
- **Ch 11:**
  - `11-llm-tokenization-pretraining-scaling-laws/scalingLawsAndTrainingStability.tsx:347` (`why-kaplan-and-chinchilla-disagree`, `1fr 1fr 1fr`), `:433` (`inference-optimal-overtraining`, KaTeX), `:1019` (`stability-stacks-2024-2026`)
  - `11-llm-tokenization-pretraining-scaling-laws/tokenizationAndDataPipelines.tsx:450` (`vocabulary-size-scaling`, KaTeX), `:654` (`arithmetic-and-glitch-tokens`, KaTeX), `:1104` (`data-constrained-and-synthetic-data`, KaTeX)
- **Ch 12:**
  - `12-icl-long-context-reasoning-test-time/iclInductionLongContext.tsx:553` (`icl-pathologies-many-shot`), `:972` (`yarn-implementation-and-production-scaling`), `:1028` (`attention-sinks-streamingllm`, KaTeX), `:1317` (`ruler-babilong-nolima-context-rot`)
  - `12-icl-long-context-reasoning-test-time/reasoningTestTimeCompute.tsx:450` (`cot-unrolled-depth-mechanics`, KaTeX), `:517` (`cot-tradeoffs-faithfulness-latent`), `:701` (`bon-coverage-majority-hand-math`, KaTeX), `:863` (`beam-search-and-mcts`, KaTeX), `:1073` (`compute-optimal-test-time-scaling`, KaTeX)
- **Ch 14:**
  - `14-mechanistic-interpretability-saes-merging/circuitsSteeringAndModelMerging.tsx:549` (`attribution-graphs-2025`, KaTeX), `:1182` (`production-interp-merging-forensics`, KaTeX)
  - `14-mechanistic-interpretability-saes-merging/superpositionAndSparseAutoencoders.tsx:942` (`transcoders-clts-sota`, KaTeX)
- **Ch 15 (Lab):**
  - `15-world-models-video-simulators-vla/labs/WorldModelRolloutLab.tsx:916` (`repeat(6, 1fr)`)
- **Ch 16:**
  - `16-frontier-architectures-dllms-omni-recurrent/discreteDiffusionAndHybridMemory.tsx:245` (`dllm-escaping-ar-bottlenecks`, `1fr 1fr 1fr`), `:761` (`hybrid-jamba-zamba-hymba`, `1fr 1fr 1fr`), `:916` (`mhc-birkhoff-residual-stability`, KaTeX)
  - `16-frontier-architectures-dllms-omni-recurrent/omniModalAndRecurrentDepth.tsx:223` (`omni-modal-unification-intuition`), `:268` (`chameleon-discrete-vq-stability`, wide `\qquad` KaTeX), `:645` (`recurrent-depth-instabilities`, KaTeX)

**Fix:** Replace inline `gridTemplateColumns: '1fr 1fr'` with `className="lab-grid-2"` (or `minmax(0, 1fr)` equivalents).

### 2. SVG Box Margin Overflow & Literal LaTeX Braces in SVG `<text>`
- **SVG Container Overflow:**
  - `04-cnns-spatial-equivariance/modernConvnetsAndGroupEquivariance.tsx:240-242` (`GConvEquivarianceSvg`, slide `gconv-group-equivariance`): 75-character monospace string `'Rotating input by +90° cyclically shifts channels (0° → 90° → 180° → 270°)!'` (`fontSize="7.6"`, ~342 px rendered width) overflows `<rect x="254" width="290">` by ~26 px on both left and right edges.
  - `05-rnns-ssms-mamba-linear-sequence/rnnsBpttGatingAndAttention.tsx:57-63` (`UnrolledRnnBpttSvg`): `'shared (W_hh, W_xh)'` (~87 px monospace at `fontSize="7.6"`) sits inside an `88 px` box (`x="78" width="88"`), leaving ~0.5 px clearance against the stroke.
- **Literal LaTeX `{...}` Subscripts/Superscripts Rendered in SVG `<text>`:**
  - `02-backprop-init-residuals-norms/residualsNormsAndStability.tsx:94, 147, 168, 323, 347` (`x_{"{ℓ+1}"}` renders literal braces).
  - `03-optimization-dynamics-mup-generalization/optimizationGeometryAndMup.tsx:124, 128, 153, 189` (`v_{'{t-1}'}`, `θ_{'{t+1}'}`, `Σ_{'{j=1}'}^n`).
  - `06-transformers-attention-positional-geometry/labs/AttentionPositionalLab.tsx:885, 898, 901, 904, 907` (`c_t^{KV}`, `W^{'{DKV}'}`, `W^{'{UK}'}`, `W^{'{UV}'}`).
  - `09-normalizing-flows-vaes-gans/normalizingFlowsAndVaes.tsx:321, 326` (`Codebook E ∈ ℝ^{'{K×D}'}`, `z_q = e_{'{k*}'}`).
  - `15-world-models-video-simulators-vla/latentDynamicsAndJepaWorldModels.tsx:27, 81, 98, 131, 142, 238, 247, 256` (`p(x_{'{t+1}'} | x_{'≤t'})`, `ℝ^{'{N_p × d}'}`).
  - `15-world-models-video-simulators-vla/videoSimulatorsDiffusionForcingAndVla.tsx:36, 49, 59, 81, 160, 263, 275` (`A_t^τ ∈ ℝ^{'{50 × d_a}'}`, `E_{'{τ, ε}'}`).
  *(Use Unicode subscripts/superscripts or SVG `<tspan baselineShift="sub" fontSize="6">...`.)*

### 3. Premature Lab Placement Breaking Spiral Scaffolding (Ch 07 & Ch 04)
- **Ch 07 (`07-gnns-geometric-deep-learning/pathologiesExpressivityAndEquivariance.tsx:573`, slide `interactive-gnn-message-passing-lab`):** Placed at **slide 4/16** right after over-smoothing/over-squashing, **before** slides 6–10 teach 1-WL/GIN and slides 11–16 teach $E(3)/SE(3)$. Yet Presets 3 (`wl-gin`) and 4 (`e3-equivariance`) of `GnnMessagePassingLab.tsx:90-135` prompt learners to predict $C_6$ vs. $2\times C_3$ 1-WL failure and $\det([v_1, v_2, v_3])$ chirality. **Fix:** Move to slide 15 (after `staff-production-architecture-and-loss-forensics`).
- **Ch 04 (`04-cnns-spatial-equivariance/convArithmeticAndReceptiveFields.tsx:918`, slide `conv-receptive-field-lab-slide`):** Placed at **slide 9/14** before slide 12 (`nyquist-aliasing-blurpool-trace`) teaches BlurPool, even though Tab 2 of `ConvReceptiveFieldLab.tsx:625` exercises BlurPool shift equivariance. **Fix:** Move after slide 13 (`border-effects-and-coordinate-leaks`).

### 4. Systemic `<CheckQuestion>` Option-Length Giveaway (Bjork / Mazur Validity Bug)
- Across all **88** `<CheckQuestion>` slides, **86/88 (97.7%)** make the correct option the longest string; **67/88 (76.1%)** are `≥ 1.5×` the average distractor length, and **30/88 (34.1%)** are `≥ 2.0×` longer. Every question in Ch 01, 02, 05–16 exhibits `longest === correctId`.
- Worst offenders:
  - `11-llm-tokenization-pretraining-scaling-laws/scalingLawsAndTrainingStability.tsx:1209` (`check-loss-spike-forensics`): `correctId="c"` = **196 chars** vs. distractors **35 / 49 / 84 chars** (**3.50×** ratio).
  - `11-llm-tokenization-pretraining-scaling-laws/tokenizationAndDataPipelines.tsx:800` (`check-tokenizer-pathologies`): `correctId="d"` = **205 chars** vs. **75 / 72 / 40 chars** (**3.29×** ratio).
  - `12-icl-long-context-reasoning-test-time/reasoningTestTimeCompute.tsx:1001` (`check-verifiers-search`): `correctId="b"` = **245 chars** vs. **90 / 71 / 84 chars** (**3.00×** ratio).
  - `06-transformers-attention-positional-geometry/positionalGeometryMoeExpressivity.tsx:900` (`check-moe-and-expressivity`): `correctId="d"` = **308 chars** vs. **141 / 131 / 146 chars** (**2.21×** ratio).
- **Fix:** Normalize option `label` lengths across `a/b/c/d` (within ±20%) by writing equally specific, plausible mechanism-based distractors and moving multi-clause justifications into `detail`/`explanation`.

---

## P1 Improvements

1. **Unify `ConvReceptiveFieldLab.tsx` to 4-Step POE Across All Tabs:**
   - `04-cnns-spatial-equivariance/labs/ConvReceptiveFieldLab.tsx` is the only lab among the 16 missing a prediction step on 2 of its 3 modes: Tab 1 (`erf`, lines 370–386) has a 2-option guess banner, whereas Tabs 2 (`blurpool`, lines 625–769) and 3 (`arithmetic`, lines 772–907) have **zero** prediction prompts and immediately display explanations/verdicts. Upgrade to the 4-stage `Predict → Compute → Observe → Explain` pattern used by the other 15 labs.
2. **De-densify 4-Panel Text-Heavy Slides (Ch 12, Ch 08, Ch 09):**
   - Several 4-box `1fr 1fr` or `lab-grid-3` prose slides exceed ~180–248 visible words without a diagram or chart anchor and crowd the `1440×900` canvas:
     - `12-icl-long-context-reasoning-test-time/reasoningTestTimeCompute.tsx:508` (`cot-tradeoffs-faithfulness-latent`, ~248w)
     - `12-icl-long-context-reasoning-test-time/iclInductionLongContext.tsx:1308` (`ruler-babilong-nolima-context-rot`, ~237w) & `:543` (`icl-pathologies-many-shot`, ~216w)
     - `08-self-supervised-contrastive-jepa/nonContrastiveDinoMaeJepa.tsx:758` (`dinov2-registers-dinov3-gram`, ~198w)
     - `08-self-supervised-contrastive-jepa/contrastiveInfoNceClipSiglip.tsx:967` (`dimensional-collapse-modality-gap`, ~187w)
   - **Fix:** Condense each box to 1–2 crisp quantitative bullets + add `<Fragment index={1}>` progressive reveal on secondary cards or replace two prose panels with a `<MetricChart>` / compact SVG.
3. **Include `reducedMotion` in `useGSAP` Dependency Arrays (11 Labs):**
   - Labs in Ch 04, 06, 07, 08, 09, 10, 11, 12, 14, 15, and 16 check `if (reducedMotion) return;` inside `useGSAP` (good), but omit `reducedMotion` from `dependencies: [...]` (unlike Ch 01, 02, 03, 05, 13). Add `reducedMotion` to `dependencies` across all 11 labs for consistency.

---

## P2 Polish

1. **Clean Remaining Raw Caret Strings in Lab SVGs:**
   - `11-llm-tokenization-pretraining-scaling-laws/labs/ScalingLawsPretrainingLab.tsx:876, 1070` (`C^0.500`, `e^{0.88·S₁}`) and `02-backprop-init-residuals-norms/labs/BackpropVarianceFlowLab.tsx:480, 542, 553, 606` (`10^{exp}`, `0.5^{depth}`) render raw `^` and `{...}` characters in axis/telemetry labels; convert to Unicode superscripts or `<tspan>`.
2. **Respect `reducedMotion` on Inline CSS Transitions:**
   - `03-optimization-dynamics-mup-generalization/labs/OptDynamicsAndMupLab.tsx`, `14-mechanistic-interpretability-saes-merging/labs/SuperpositionSaeLab.tsx`, and `15-world-models-video-simulators-vla/labs/WorldModelRolloutLab.tsx` contain CSS `transition`/`@keyframes` rules alongside GSAP; guard those CSS transitions when `reducedMotion` is true.
3. **Verify `1440×900` Headless Chrome Screenshots After Grid & SVG Fixes:**
   - Capture screenshots of `positionalGeometryMoeExpressivity.tsx:589`, `omniModalAndRecurrentDepth.tsx:268`, `modernConvnetsAndGroupEquivariance.tsx:240`, and `AttentionPositionalLab.tsx:897` after patching `minmax(0, 1fr)` and SVG labels.

---

## Persona 4 — Production AI/ML Systems & Modeling Practitioner

# Persona 4 Audit — Deep Learning & Large Language Models (`src/content/deeplearning/`)

**Reviewer Persona:** Production AI/ML Staff Practitioner (frontier LLM pre-training, diffusion/video world models, and post-training pipelines)  
**Rubric:** `REVIEW_GUIDANCE.md` (§5) & `curriculum/deep-learning-and-llms.md`  
**Grade:** **`A-`**

---

## Executive Verdict

Across 16 chapters (`01-*` through `16-*`), the curriculum delivers unusually strong **Stage 5–6 causal bridges** from first-principles math to 3 AM training/serving forensics. Rather than merely name-dropping frontier models, the decks systematically connect mathematical invariants to exact failure signatures (`QK-Norm`, `z-loss`, `QK-Clip` for Muon, `YaRN` temperature scaling + `RULER`/`NoLiMa` context rot, zero-terminal-SNR + `v`-prediction + `APG`/`Autoguidance`, `Dr. GRPO`/`DAPO` length-bias & dead-group fixes, `RSSM` unimix/free-bits, `Diffusion Forcing` pyramid schedules, `BD3-LM` block KV caching, and `mHC` Birkhoff projections).

The grade is held back from `A`/`A+` to **`A-`** by **five P0 practitioner/code errors** inside `CodeWalkthrough` PyTorch snippets and the μP scaling table—places where an engineer copying the implementation or formula verbatim hits an autograd crash, zero-gradient freeze, shape/causality bug, or wrong width exponent.

---

## Top Strengths

1. **Concrete Theory → Telemetry → Remediation Causal Bridges:**
   - **Training Stability (Ch 2, 3, 11):** Traces `W_Q, W_K` spectral growth → attention entropy collapse (`∂a/∂z → 0`) → clip saturation (`was_clipped > 80%`) → Adam `β₂=0.999` `v_t` lag overshoot, and pairs this with `z-loss` gradient algebra (`2λ log Z · softmax(z)`), `Peri-LN` (`Gemma 2`/`OLMo 2`), `QK-Norm`, and Kimi K2 `QK-Clip` (`11-*/scalingLawsAndTrainingStability.tsx`).
   - **Long Context & Context Rot (Ch 12):** Connects RoPE wavelength bands (`r_i = L_train / λ_i`) to `YaRN` NTK-by-parts + softmax entropy `ln n` temperature (`√(1/t) = 0.1 ln s + 1`), `StreamingLLM` sink mass redistribution, and softmax margin dilution `Δ ≥ ln(n−1) + const` compounding across multi-hop chains (`a(n)^h`).
   - **Post-Training & RLVR Forensics (Ch 13):** Diagnoses DPO likelihood displacement (`reward_w < 0` despite rising margin), Goodhart `d = √KL` collapse, and GRPO's `1/|o_i|` wrong-response length inflation + `std(r)` difficulty bias + zero-variance dead groups (`Dr. GRPO`, `DAPO`).
   - **World Models & VLAs (Ch 15):** Cleanly bridges `DreamerV3` (`symlog` + `unimix` + `0.8/0.2` KL balancing + `1.0` nat free bits), `V-JEPA 2-AC` latent MPC planning, `3D Causal VAE` left-padding (`1 + ⌊(T-1)/c_t⌋`), `Diffusion Forcing`, `CausVid` Asymmetric DMD, `3DGS`/Plücker spatial permanence, and `π0` prefix-KV-cached Flow-Matching action chunking.
2. **High-Authenticity 2024–2026 Frontier Coverage:**
   - Accurately captures `Muon` (exact Jordan quintic Newton–Schulz coefficients `3.4445, -4.7750, 2.0315`), `Mamba-2` SSD `(L ⊙ CBᵀ)X` Tensor-Core duality, `Gated DeltaNet` Householder/WY rank-1 erasure (`β_t ∈ (0, 2)`), `DeepSeek-V3` `MLA` (`512 + 64 = 576` decoupled RoPE absorption) & aux-loss-free routing bias `b_i`, `FLUX`/`SD3` `MMDiT` + resolution timestep shifting, `o1`/`DeepSeek-R1`/`s1` test-time scaling, `LLaDA`/`Dream`/`BD3-LM`/`Mercury`, `Titans`, `NSA`/`MoBA`, `mHC`, `Transfusion`/`Show-o`/`VAR`, and `Huginn`/`Coconut`.
3. **Actionable "Apply Tomorrow" Decision Matrices:**
   - Strong workload-to-architecture matrices in Ch 4 (ConvNeXt V2 / HDC / Steerable), Ch 5 (GQA vs. 3:1 Hybrid vs. Pure SSM), Ch 6 (MHA/GQA/MLA + MoE), Ch 9 (FSQ vs. LFQ/BSQ vs. R3GAN/LADD), Ch 13 (SFT → KTO/SimPO/IPO → Dr. GRPO/DAPO → RAG+abstention), Ch 15 (RSSM vs. V-JEPA 2 vs. Causal VAE+DiT), and Ch 16 (dLLM vs. Titans/NSA vs. Transfusion/VAR vs. Huginn).

---

## P0 Practitioner / Code / Failure-Mode Errors

1. **Wrong `Muon` Width-Scaling Exponent in μP Table**
   - **Location:** `src/content/deeplearning/03-optimization-dynamics-mup-generalization/optimizationGeometryAndMup.tsx` — lines **1158–1159**, slide `mup-scaling-table-trace`.
   - **Issue:** For `Hidden Matrix (n → n)`, the `Muon Spectral Scale` column specifies `Θ(√(d_out/d_in)) / √n`.
   - **Why it breaks in practice:** For a polar-orthogonalized update `O_t = U Vᵀ` (`‖O_t‖₂ = 1`), the induced RMS-to-RMS operator norm is `√(d_in / d_out)`. Under Bernstein & Newhouse spectral μP, scaling the update by `η · √(d_out / d_in)` (which is `Θ(1)` when `d_out = d_in = n`) already preserves `‖Δh‖_RMS = Θ(1)` across all widths! Dividing by `√n` shrinks hidden updates as `1/√n → 0` as `n → ∞`, breaking μP feature-learning invariance—and directly contradicting line 786 (`muon-optimizer-mechanics`), which writes `η √max(1, d_out/d_in) O_t`.
   - **Fix:** Replace `Θ(√(d_out/d_in)) / √n` with `Θ(√(d_out/d_in))` (i.e., `Θ(1)` for square `n → n` hidden layers; note Moonshot's `0.2 · √max(d_out, d_in)` is specifically for matching AdamW's unscaled SP LR, not μP).

2. **JumpReLU SAE Code Has Zero Gradients on Thresholds + Missing Decoder Norm + Broken Line Highlights**
   - **Location:** `src/content/deeplearning/14-mechanistic-interpretability-saes-merging/superpositionAndSparseAutoencoders.tsx` — lines **276, 285, 290–295** (`SAE_VARIANTS_CODE`) and lines **734–754**, slide `sae-architectures-relu-topk-jumprelu`.
   - **Issue:**
     1. In `mode == "jumprelu"` (lines 290–294), `z = pre * (pre > theta).float()` and `loss_sparse = (pre > theta).float().sum(dim=-1).mean()` use raw PyTorch boolean comparison `.float()`, whose gradient wrt `theta` / `log_theta` (and `pre` in `loss_sparse`) is **identically zero**. Yet step 4 (line 754) claims: *"Kernel-smoothed Straight-Through Estimator (STE) backpropagates ∂L₀/∂θ without shrinking z > θ."* Copying this code leaves `log_theta` completely frozen during training.
     2. Line 276 comments `# unit-norm cols` while setting `W_dec = W_enc.data.t().clone()` (column norm `~0.02√d_model`, never normalized in `forward` or post-step).
     3. Line 285 adds `z.abs().sum()` with implicit weight `λ = 1.0`, which overwhelms `F.mse_loss(x_hat, x)`.
     4. All four `CodeWalkthrough` `lines` arrays (lines 734, 740, 746, 752) are shifted 2–4 lines off from the actual code lines (e.g., Step 1 highlights blank line 14 + `def forward`).
   - **Fix:** Implement an explicit `torch.autograd.Function` for `StepSTE` / `JumpReLUSTE` with rectangle/Epanechnikov kernel backward pass (matching the slide's own `Derivation` on line 775), normalize `W_dec` columns (`F.normalize(self.W_dec, dim=0)`), pass `l1_coeff` for `relu_l1`, and re-align all `lines` highlights.

3. **NSA Forward Snippet Has GQA Shape Mismatch, Missing Causal Mask & Wrong Head-Group Aggregation**
   - **Location:** `src/content/deeplearning/16-frontier-architectures-dllms-omni-recurrent/discreteDiffusionAndHybridMemory.tsx` — lines **188–205** (`NSA_CODE`), slide `nsa-moba-trainable-sparse-attention`.
   - **Issue:**
     1. `q` has `H` heads (`[B, H, T, D]`) while `k_cmp, v_cmp` have `H_kv` GQA heads (`[B, H_kv, T//B, D]`); `q @ k_cmp.transpose(-1, -2)` (line 192) and `p_cmp @ v_cmp` (line 193) raise a `RuntimeError` shape mismatch whenever `H ≠ H_kv`.
     2. Line 192 applies `softmax` with **no causal block mask**, leaking future block summaries (`block_end > t`) during training.
     3. Line 197 runs `p_cmp.sum(dim=1)`, collapsing all `H` heads into a single `[B, T, T//B]` index instead of summing *per KV group* (`[B, H_kv, G, T, T//B].sum(dim=2)` -> `[B, H_kv, T, T//B]`), contradicting DeepSeek NSA's GQA-grouped block selection.
     4. Line 204 `g_cmp, g_slc, g_win = sigmoid(gate_proj(q)).unbind(-1)` yields `[B, H, T]` scalars that fail to broadcast against `[B, H, T, D]` without `.unsqueeze(-1)`.
   - **Fix:** Reshape/repeat `q` or `k_cmp`/`v_cmp` across `G = H // H_kv`, apply causal block masking (`t >= (j + 1) * block_size - 1`) before `softmax`, sum `p_cmp` over query-group dim `G` to keep `[B, H_kv, T, T//B]`, and add `.unsqueeze(-1)` on gates.

4. **Transfusion Forward Snippet Crashes on `B > 1` / Interleaved Turns & Uses Undefined `eps`/`lambda_diff`**
   - **Location:** `src/content/deeplearning/16-frontier-architectures-dllms-omni-recurrent/omniModalAndRecurrentDepth.tsx` — lines **166–182** (`TRANSFUSION_CODE`), slide `transfusion-and-show-o-dual-objective`.
   - **Issue:**
     1. Lines 178–179 do `logits_txt = lm_head(h_out[~is_image_mask])` followed by `cross_entropy(logits_txt[:-1], tokens[1:])`. Boolean masking `h_out[~is_image_mask]` flattens `[B, L, D]` into 2D `[N_txt, D]`, while `tokens[1:]` slices along the batch axis `[B-1, L_txt]`—crashing for `B > 1` and corrupting shifted next-token alignment across interleaved image turns (`text_1, <boi>, img, <eoi>, text_2`).
     2. Lines 169 and 181 reference `eps` and `lambda_diff` without sampling `eps = torch.randn_like(img_latents)` or passing `lambda_diff=5.0`.
   - **Fix:** Shift `h_out[:, :-1]` against `target_ids[:, 1:]` masked by `~is_image_mask[:, 1:]` (and ignoring `<boi>`-to-`<eoi>` image spans), and define `eps` + `lambda_diff`.

5. **Barlow Twins PyTorch Loss Triggers Autograd In-Place `RuntimeError` on `.backward()`**
   - **Location:** `src/content/deeplearning/08-self-supervised-contrastive-jepa/nonContrastiveDinoMaeJepa.tsx` — lines **22–24** (`BARLOW_VICREG_CODE`), slide `barlow-vicreg-code-and-bn-myth`.
   - **Issue:** Line 22 runs `torch.diagonal(c).add_(-1.0).pow_(2).sum()`, mutating `c` in-place via a diagonal view (incrementing `c._version`), and line 24 subsequently indexes `c[off_mask].pow_(2)`. When `loss_barlow.backward()` executes, PyTorch autograd throws `RuntimeError: one of the variables needed for gradient computation has been modified by an inplace operation`.
   - **Fix:** Replace in-place `.add_(-1.0).pow_(2)` with out-of-place `(torch.diagonal(c) - 1.0).pow(2).sum()` and `c[off_mask].pow(2).sum()`.

---

## P1 High-Impact Practitioner Improvements

1. **`YARN_CODE` Precision Mismatch & Hardcoded Scale (`12-*/iclInductionLongContext.tsx:178–197`, slide `yarn-implementation-and-production-scaling`):**
   - Walkthrough step 4 warns that *"Positions above 2²⁴ lose integer precision in float32, which is why angles are computed in float64 before cos/sin"*, yet `yarn_inv_freq` (line 186) immediately truncates `return theta_new.float()` before `apply_rope` multiplies `pos[:, None].double() * inv_freq[None, :]` (line 193)! Also `apply_rope` calls `yarn_attention_scale()` with hardcoded `s=16.0` instead of taking `s` / `mscale`. Keep `inv_freq` in `float64` (or compute `theta_new` in `float64`) and pass `mscale` explicitly.
2. **DARE-TIES Quantile OOM/Crash & `p` Collision (`14-*/circuitsSteeringAndModelMerging.tsx:236–256`, slide `ties-and-dare-algorithms`):**
   - `ties_and_dare_merge` reuses the same `p` for both DARE drop rate (`1 - p`) and TIES trim quantile (`torch.quantile(..., p)`). After DARE zeros out `p = 0.5` of entries, the `0.5`-quantile of `taus.abs()` is `0.0`, silently disabling TIES trimming! Moreover, `torch.quantile` on dense LLM MLP matrices (`> 2²⁴ ≈ 16.7M` elements, e.g., `14336 × 4096`) throws `RuntimeError: quantile() input tensor is too large` in PyTorch (production `mergekit` uses `kthvalue`/`topk` or stratified subsampling). Separate `dare_drop_rate` from `ties_density` and note the `2²⁴` `torch.quantile` limit.
3. **Missing Runnable μP Parameter-Group Setup Code (`03-*/optimizationGeometryAndMup.tsx:1217–1299`):**
   - Ch 3 covers μP theory and Coordinate Checks thoroughly, but lacks a 20-line PyTorch `param_groups` snippet showing `base_lr / width_mult` on hidden weights, `1 / width_mult` logit multiplier (to avoid `bf16` underflow), `1 / d_head` attention scaling, and `weight_decay` coupling (`λ_hid = λ_base * width_mult` so `η * λ` stays constant!). Given how often engineers get μP weight decay and untied/tied head scaling wrong in production, adding this code block would close a key Ch 3 Stage 6 gap.
4. **`MHA_FORWARD_CODE` Missing `device=X.device` (`06-*/attentionMechanicsAndKvCompression.tsx:25`, slide `scaled-dot-product-attention`):**
   - `causal_mask = torch.triu(torch.ones(T, T, dtype=torch.bool), diagonal=1)` creates the mask on CPU, crashing on GPU (`RuntimeError: Expected all tensors to be on the same device`). Add `device=X.device`.
5. **BPE Tie-Breaking `TypeError` (`11-*/tokenizationAndDataPipelines.tsx:193–204`, slide `bpe-algorithm-walkthrough`):**
   - `corpus` stores merged symbols as nested tuples `((97, 98), 99)`, so on merge step ≥ 2, `min(pairs, key=lambda p: (-pairs[p], p))` raises `TypeError: '<' not supported between instances of 'tuple' and 'int'` whenever a `(tuple, int)` pair ties in frequency with an `(int, int)` pair (common on small inputs). Use `bytes` objects (`b'a' + b'b'`) or integer token IDs.
6. **`Genie 2` Architecture Conflation (`15-*/videoSimulatorsDiffusionForcingAndVla.tsx:359–362`, slide `genie-latent-actions`):**
   - Immediately after describing Genie 1's `|A|=8` VQ Latent Action Model + MaskGIT, line 360 writes *"Genie 2 (Dec 2024) generalizes this to rich 3D worlds..."*. Clarify explicitly that **Genie 2** is an *autoregressive latent diffusion* world model conditioned directly on keyboard/mouse actions rather than Genie 1's 8-code VQ LAM + MaskGIT.

---

## P2 Polish

1. **`CodeWalkthrough` Line-Highlight Alignment (`02-*/backpropAndInitialization.tsx:1218, 1225` & `04-*/modernConvnetsAndGroupEquivariance.tsx:590`):**
   - `INIT_AUDIT_CODE` (`audit_init_variance.py`) highlights blank lines `[14, 15, ...]` and `[21..25]` instead of `[15..20]` and `[22..27]`.
   - `CONVNEXT_V2_CODE` (`convnext_v2.py`, 37 lines) includes out-of-bounds line `38` in step 3 (`lines: [24..28, 32..38]`).
2. **`TEST_TIME_CODE` Char-vs-Token Mixing (`12-*/reasoningTestTimeCompute.tsx:188–191`):**
   - `while len(trace) < min_tokens:` and `max_new=max_tokens - len(trace)` compare string character length `len(trace)` against `min_tokens`/`max_tokens`. Rename to `tok_count(trace)` or `trace_ids` so token budget accounting is accurate.
3. **Unlabeled Illustrative Metrics (`15-*/videoSimulatorsDiffusionForcingAndVla.tsx:1043–1053`):**
   - The `MetricChart` *"Production World-Model Eval Signal Reliability"* cites specific numbers (`r ≈ 0.18`, `0.36`, `0.78`, `0.91`) without a footnote marking them as illustrative/synthetic heuristics (unlike `latentDynamicsAndJepaWorldModels.tsx:1144`, which cleanly labels its throughput chart as illustrative). Add an explicit `footnote` clarifying illustrative correlation ranges.
4. **Slight `PyTorch` vs. `ml/` Cross-Link Note on Distributed / Kernel Specs:**
   - The curriculum intentionally delegates FlashAttention SRAM tiling, FSDP/3D parallelism, FP8 quantization kernels, and vLLM PagedAttention to `src/content/ml/`. Where Ch 6 (`mean-pooling uptraining` `H_kv >= TP`), Ch 11 (`batch shard IDs` for spike replay), and Ch 13 (`GRPO` rollout bottlenecks) touch cluster reality, brief explicit cross-links to the corresponding `ml/` chapters (e.g., Ch 6/10/11 of `ML & Systems for AI`) will make navigation seamless for Staff readers.

