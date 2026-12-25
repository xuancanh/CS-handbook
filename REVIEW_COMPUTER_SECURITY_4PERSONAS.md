# 4-Persona Independent Audit: Computer Security (Chapters 1–8)

**Date:** 2026-12-25 16:09 UTC  
**Scope:** `curriculum/computer-security.md` and `src/content/sec/01-*` through `08-*` (8 Chapters, 8 Interactive Labs)  
**Framework:** [REVIEW_GUIDANCE.md](REVIEW_GUIDANCE.md)

---

## Persona 1 — Tenured CS Professor & Security PC Chair

# Persona 1 Audit Report — Computer Security (`src/content/sec/` & `curriculum/computer-security.md`)

**Reviewer Persona:** Tenured CS Professor & IEEE S&P / ACM CCS / USENIX Security PC Chair  
**Grade:** **A-**  
**Citation Integrity Verdict:** **PASS — Zero fabricated CVEs, RFCs, or academic citations.** Every cited CVE (`CVE-2016-5195`, `CVE-2021-44228`, `CVE-2022-0847`, `CVE-2024-3094`), RFC (`1918`, `3227`, `6238`, `6265bis`, `6454`, `7515`, `7636`, `8725`, `9106`, `9112`), NIST SP (`800-61`, `800-63B`, `800-162`, `800-207`), ISO/ECMA standard, and landmark paper (1883–2025) is authentic, with accurate authors, venues, and years.

---

## Top Strengths
1. **Unifying Compositional Trust Lineage (1988 → 2025):** Norm Hardy’s *Confused Deputy* (1988) is not treated as an isolated historical anecdote—it serves as the formal unifying thread across Lampson’s Access Matrix / Capsicum / WASI O-caps (`03-*`), SSRF & Capital One IMDSv2 (`05-*`), cross-account `sts:ExternalId` (`06-*`), and MCP Indirect Prompt Injection / **CaMeL Dual-LLM** capability quarantine (Debenedetti et al., 2025 in `08-*`).
2. **Protocol, Systems & Silicon Precision:**
   - **Identity (`02-*`):** Clean cryptographic derivation of PKCE `S256` preimage resistance, exact W3C WebAuthn `authenticatorData` byte/flag layout (`UP`, `UV`, `BE`, `BS`, `AT`, `ED`), `rpIdHash` + `clientDataJSON.origin` binding defeating Evilginx AiTM proxies, and RFC 8725 JWT pinning.
   - **Zanzibar (`03-*`):** Faithful Userset Rewrite algebra (`_this`, `computed_userset`, `tuple_to_userset`, `∪`, `∩`, `−`), Leopard `M2G(user) ∩ G2G_descendants(target_group)` flattening, and TrueTime-anchored Zookie snapshot fences defeating the *New Enemy* stale-ACL race.
   - **Memory & Hardware (`04-*`):** Exact x86-64 frame offset math, 32-bit wraparound arithmetic (`0x08000001 * 32 ≡ 32 mod 2³²`), ARMv8.5-A 64-bit tagged pointer layout (`[63:60]` PAC, `[59:56]` MTE under TBI, `[55]` TTBR, `[54:48]` PAC), and forensic `CVE-2022-0847` Dirty Pipe state trace (`PIPE_BUF_FLAG_CAN_MERGE` uninitialized in `copy_page_to_iter_pipe`).
   - **Supply Chain & Forensics (`07-*`):** Exact two-stage Wheeler Diverse Double-Compiling (DDC, 2009) equivalence check (`cc_1 == cc_2`), Sigstore Fulcio 10-min cert + Rekor SET validity-window verification, and `CVE-2024-3094` (`build-to-host.m4`, `bad-3-corrupt_lzma2.xz`, `IFUNC` hooking `RSA_public_decrypt` before `RELRO`).
3. **Diagnostic `CheckQuestion` Rigor:** All 25 `CheckQuestion` items across Chapters 1–8 are technically sound, unambiguous, and test causal/structural misconceptions rather than rote trivia.

---

## P0 — Must-Fix Bugs (Exact File + Line)

1. **Over-generalized Same-Account AWS IAM Evaluation Formula (`src/content/sec/06-cloud-iam-containers-kubernetes/cloudIamAlgebraAndEscalation.tsx`, lines 149, 286–297):**
   - **Issue:** The SVG summary (`line 149`) and `Derivation` (`lines 286–297`) assert as an unconditional Boolean identity:
     $$\text{Permit}(r) \iff \neg\text{ExplicitDeny}(r) \land (\text{Allow}_{\text{SCP}} \land \text{Allow}_{\text{Boundary}} \land \text{Allow}_{\text{Session}}) \land (\text{Allow}_{\text{ID}} \lor \text{Allow}_{\text{Res}})$$
   - **Why This Is Inaccurate in AWS IAM:** Within a single AWS account, a **Permissions Boundary** restricts *identity-based* grants (`Allow_ID`), **not** a same-account **Resource-based policy** that explicitly names the IAM user or role ARN in its `Principal` element (`Allow_Res_direct`). Under AWS’s single-account evaluation logic, `Allow_Res_direct` succeeds even if the entity’s Permissions Boundary omits the action (though `ExplicitDeny` and Organizations `SCP`/`RCP` still apply).
   - **Fix:** Scope the stated `Ceiling ∧ (Identity ∨ Resource)` formula explicitly to identity-granted / cross-account paths, or write the exact same-account rule:
     $$\text{Permit}_{\text{same}}(r) \iff \neg\text{ExplicitDeny}(r) \land \text{Allow}_{\text{SCP}}(r) \land \bigl((\text{Allow}_{\text{ID}}(r) \land \text{Allow}_{\text{Boundary}}(r) \land \text{Allow}_{\text{Session}}(r)) \lor \text{Allow}_{\text{Res,direct}}(r)\bigr)$$
     *(with session-policy nuance noted for assumed-role sessions vs. IAM users).*

2. **Missing Structured `references` Arrays Across All Slides in Chapters 4 and 8:**
   - **Affected Files:**
     - `src/content/sec/04-memory-corruption-os-exploitation/memoryPrimitivesAndLayout.tsx`
     - `src/content/sec/04-memory-corruption-os-exploitation/controlFlowHijackingAndDefenses.tsx`
     - `src/content/sec/04-memory-corruption-os-exploitation/siliconMitigationsRustAndDirtyPipe.tsx`
     - `src/content/sec/08-detection-incident-response-ai-security/runtimeDetectionAndTelemetry.tsx`
     - `src/content/sec/08-detection-incident-response-ai-security/incidentResponseAndCloudForensics.tsx`
     - `src/content/sec/08-detection-incident-response-ai-security/aiAndAgenticSecurity.tsx`
   - **Issue:** While Chapters 1, 2, 3, 5, 6, and 7 attach structured `references: [...]` blocks on core slides, Chapters 4 and 8 have **zero** `references` arrays—leaving landmark papers (Aleph One 1996, Cowan et al. USENIX Security 1998, Abadi et al. CCS 2005, Shacham CCS 2007, Watson et al. IEEE S&P 2015 CHERI, RFC 3227, NIST SP 800-61, Greshake et al. AISec 2023, Debenedetti et al. 2025 CaMeL) unindexed in Reference Mode.

---

## P1 — High-Impact Academic & Rigor Improvements

1. **Complete Saltzer & Schroeder’s 8 Canonical Principles (`src/content/sec/01-threat-modeling-security-principles/foundationsAndPrinciples.tsx`, lines 267–387):**
   - Notes (`line 354`) state *"their eight protection principles"*, yet **Separation of Privilege** (requiring two independent conditions/keys—the direct ancestor of MFA and multi-party approval) is omitted from both the visual and notes. Add it alongside Economy of Mechanism, Fail-Safe Defaults, Complete Mediation, Least Privilege, Least Common Mechanism, Open Design, and Psychological Acceptability.
2. **Add Formal Access-Control Decidability & Classical Lattice Models (`03-access-control-capabilities-zanzibar`):**
   - In `accessMatrixAndCapabilities.tsx` or `rbacAbacRebacAndPolicy.tsx`, briefly ground why general dynamic Access Matrix safety is **undecidable** (Harrison–Ruzzo–Ullman, *CACM* 1976) and contrast it with why restricted models like AWS Cedar (loop-free PARC, SMT-decidable) and Zanzibar’s fixed rewrite algebra remain tractable.
   - Briefly introduce **Bell–LaPadula** (*no read up, no write down* for Confidentiality) and **Biba** (*no read down, no write up* for Integrity) as the classical lattice duals of Mandatory Access Control (referenced implicitly in Ch 6 LSMs and Ch 8 CaMeL IFC).
3. **Add Formal Information-Flow / Side-Channel Boundary Note (`04-*` / `06-*`):**
   - Promote speculative/microarchitectural side channels (e.g., Spectre v1/v2 breaking software CFI/sandboxing boundaries via shared caches) from brief prose notes (`controlFlowHijackingAndDefenses.tsx` line 306; `k8sRbacPodSecurityAndMicroVms.tsx` line 453) into an explicit callout explaining **Non-Interference** vs. memory-safety bounds (even Rust/CFI/KVM microVMs without core scheduling remain exposed to transient execution).
4. **Fix Non-Existent Zanzibar RPC Name (`src/content/sec/03-access-control-capabilities-zanzibar/zanzibarLeopardAndZookies.tsx`, line 368):**
   - Step 4 of `zookie-causal-sequence` calls `ReadZookie(doc:ma) -> z_105`. Pang et al. (2019) define five Zanzibar RPCs (`Read`, `Write`, `Watch`, `Check`, `Expand`); fresh Zookies are returned by `Write` or obtained via a freshness-requiring `Check` / `ContentChangeCheck` call, not `ReadZookie`. Update to `Check` / `ContentChange` semantics.

---

## P2 — Polish & Precision Fixes

1. **XZ Utils Git-vs-Tarball Parity Command (`src/content/sec/07-supply-chain-security-provenance/forensicsSolarwindsAndXzUtils.tsx`, lines 329–330):**
   - `git archive --format=tar v5.6.1 | sha256sum` vs. `sha256sum xz-5.6.1.tar.gz` compares an uncompressed `.tar` stream against a `.tar.gz` tarball (and autotools tarballs legitimately add generated files like `configure`). Replace with unpacking both trees and running `diff -rq` to flag unreviewed M4/build-script discrepancies like `build-to-host.m4`.
2. **WebAuthn Spec Label & Distractor Typo (`src/content/sec/02-identity-authentication-webauthn/passwordMfaAndWebAuthn.tsx`, lines 529, 721):**
   - Line 529: Change `wordWidthLabel="8-bit flags field (RFC / W3C WebAuthn)"` to `"8-bit flags field (W3C WebAuthn / FIDO2)"` (WebAuthn is a W3C Recommendation, not an IETF RFC).
   - Line 721: Update `detail: 'Passing corp.com fails on .com; ...'` to match the scenario’s domains (`sso.corp.com` vs. `auth-corp-sso.com`).
3. **`CodeWalkthrough` Trailing Parenthesis Highlighting:**
   - `src/content/sec/02-identity-authentication-webauthn/jwtAndSpiffeIdentity.tsx` (`line 336`): include line `25` (`)`) in `lines: [18..25]`.
   - `src/content/sec/05-web-application-security/xssCspAndCsrf.tsx` (`line 173`): include line `30` (`)`) in `lines: [25..30]`.

---

## Persona 2 — Principal Security Architect (Consumer)

# Computer Security Curriculum Audit — Persona 2 (Principal Security Architect)

**Verdict / Grade: `A-`**  
Read cold as a Staff/Principal Security Architect, the `Computer Security` deck (`sec-01`..`sec-08`) is technically authoritative, remarkably accurate across protocol details and modern CVEs, and structured around true four-altitude progression (`Concept → Mechanism → Internals → SOTA & Failures`). Every cited RFC, bitfield, paper, and CVE checks out, and the interactive Step-0 POE labs + CLI walkthroughs give immediate production lookup value.

It falls just short of `A` / `A+` due to **acronym discipline leaks on the slide canvas** (several core acronyms appear unexpanded on canvas or only inside `terms`/`notes`/Fragment 1+ reveals) and **curriculum/prerequisite sync gaps** (`sec-04-memory-safety` vs. `sec-04-memory-corruption`, omitted Ch 2/3 prerequisites in Ch 7/8, and a few forward references).

---

## 1. Top Strengths
1. **Unifying First-Principles Spine (Confused Deputy → Capabilities → Control/Data Separation):** Norm Hardy's 1988 Confused Deputy (`sec-01`) cleanly threads through FreeBSD Capsicum / WASI preopens (`sec-03`), Capital One SSRF / SQL AST separation (`sec-05`), `sts:ExternalId` / `iam:PassRole` (`sec-06`), and Indirect Prompt Injection vs. **CaMeL Dual-LLM** capability quarantine (`sec-08`).
2. **2024–2026 Frontier & Forensics Precision:** Covers genuine Staff+ topics without hand-waving—Evilginx AiTM vs. WebAuthn `rpIdHash` + `BE`/`BS` flags, AWS Cedar SMT verification vs. OPA/Rego, Zanzibar Leopard `M2G ∩ G2G` + Zookies, ARM64 `TBI`/`PAC`/`MTE` bitfields + `CHERI` + Dirty Pipe (`CVE-2022-0847`), HTTP `CL.TE`/`H2.1` desync, Firecracker/Nitro PCRs, Sigstore Fulcio/Rekor + XZ Utils `CVE-2024-3094` `IFUNC` hook, and eBPF/Tetragon + `PICERL` + `CaMeL`.
3. **Zero-Hallucination Accuracy & Clean Code Walkthroughs:** Every `CodeWalkthrough` line highlight matches its target snippet (`verify_jwt.py`, `sandbox_worker.c`, `wasi_job.rs`, `session_alloc.c`, `profile_handler.py`, `find_user.sql`, `verify_supply_chain.sh`, `triage_runtime_alert.sh`), and every `BitField` (`authenticatorData` flags, ARMv8.5-A 64-bit pointer) is bit-exact.

---

## 2. P0 Clarity, Acronym & Prerequisite Gaps

### A. Unexpanded or Late-Expanded Core Acronyms on Slide Canvas
*(Rule: Every core acronym must be expanded clearly on first **canvas** appearance—not hidden in `terms`, `summary`, `notes`, or deferred to a later slide/fragment.)*

| Acronym | Exact Location (`file` + `line` + `slide id`) | Finding |
|---|---|---|
| **`SVID`** | `src/content/sec/02-identity-authentication-webauthn/jwtAndSpiffeIdentity.tsx` (`static-secrets-to-spiffe-id` L389; `spire-attestation-svid-rotation` L435, L440, L450, L458; SVG L80–86) | **Never expanded on any slide canvas** in Ch 2 (`SPIFFE Verifiable Identity Document` appears only in topic `summary` L190 and `terms` L377). |
| **`SPIRE`** | `src/content/sec/02-identity-authentication-webauthn/jwtAndSpiffeIdentity.tsx` (`spire-attestation-svid-rotation` L435; SVG L60, L106) | Expanded only in `notes` L472 (`SPIFFE Runtime Environment`), never on canvas. |
| **`AiTM`** | `src/content/sec/02-identity-authentication-webauthn/passwordMfaAndWebAuthn.tsx` (`mfa-failure-taxonomy` L271, L289, L303) | Used 3 times on canvas before being expanded on the *next* slide (`evilginx-aitm-vs-webauthn-diagram`, L363). |
| **`TOTP` / `FIDO2` / `WebAuthn` / `OTP`** | `src/content/sec/02-identity-authentication-webauthn/passwordMfaAndWebAuthn.tsx` (`mfa-failure-taxonomy` L266, L271, L288, L302, L309) | `TOTP` (`Time-Based One-Time Password`) and `WebAuthn` (`Web Authentication`) are never expanded on canvas (`terms` / `references` only); `FIDO2` (`Fast Identity Online 2`) is only in `notes` L388; `OTP` (`One-Time Password`) is only in `summary` L182. |
| **`PKCE`** | `src/content/sec/02-identity-authentication-webauthn/oauthPkceAndOidc.tsx` (`why-implicit-died-oauth21` L209, L213, L218, L233, L238) | Used in `subtitle`, `takeaway`, and Fragment 0 `StateTrace` before Fragment 1 `Callout` expands `Proof Key for Code Exchange (PKCE)` at L249. |
| **`ASLR` / `KASLR`** | `src/content/sec/04-memory-corruption-os-exploitation/controlFlowHijackingAndDefenses.tsx` (`canaries-aslr-cet-preview` L224, L229, L245–247, L260–289) | **Never expanded on slide canvas** (`Address Space Layout Randomization` / `Kernel ASLR` appear only in `terms` L176). |
| **`W^X` / `IBT`** | `src/content/sec/04-memory-corruption-os-exploitation/controlFlowHijackingAndDefenses.tsx` (`nx-wx-rop-jop-gadgets` L182, L187; SVG L70); `siliconMitigationsRustAndDirtyPipe.tsx` (`cfi-intel-cet-arm-pac-mte` L198; SVG L67) | `W^X` (`Write XOR Execute`) and `IBT` (`Indirect Branch Tracking`) are only expanded in `terms`/`notes`, never on canvas. |
| **`IMDS`** | `src/content/sec/05-web-application-security/injectionSsrfAndSmuggling.tsx` (`ssrf-capital-one-imdsv2` L243, L248, L253, L257, L271, L295) | `IMDSv1`/`IMDSv2`/`AWS IMDS` appear 6+ times on canvas without ever expanding `Instance Metadata Service` (`terms` L165 only; first canvas expansion is in Ch 8 L216). |
| **`SBOM`** | `src/content/sec/07-supply-chain-security-provenance/slsaSigstoreSbomAndReproducible.tsx` (`sbom-spdx-cyclonedx-and-reproducible` L298, L303, L318, L332) | **Never expanded on slide canvas** (`Software Bill of Materials` is only in `summary` L169 and `notes` L251/L340). |

### B. Prerequisite Closure & Curriculum Sync Defects
1. **Broken Module ID in Curriculum Blueprint (`curriculum/computer-security.md` L77 & L86):**
   - Blueprint lists `sec-04-memory-safety` as a prerequisite for Ch 6 and Ch 7.
   - Actual exported module ID in `src/content/sec/04-memory-corruption-os-exploitation/index.ts:7` (and `06-*`/`08-*` indexes) is **`sec-04-memory-corruption`**.
2. **Omitted Module Prerequisites in `index.ts` & Topic Files:**
   - `src/content/sec/08-detection-incident-response-ai-security/index.ts:13` omits `sec-02-identity-authentication` and `sec-03-access-control`, despite Ch 8 (`aiAndAgenticSecurity.tsx:297, 326, 386, 400`) explicitly building on OAuth tokens and Ch 3 Object Capabilities (while `curriculum/computer-security.md:95` declares `Ch 1–7`).
   - `src/content/sec/07-supply-chain-security-provenance/index.ts:13` omits `sec-02-identity-authentication`, despite Sections 7.1 (`ephemeral-ci-oidc-and-mitigations`) and 7.2 (`sigstore-fulcio-rekor-architecture`) relying heavily on OIDC JWTs from Ch 2.
   - `src/content/sec/06-cloud-iam-containers-kubernetes/index.ts:13` omits `sec-02-identity-authentication`, despite Section 6.3 (`k8s-rbac-traps-and-tokens`) relying on JWTs and OIDC web-identity federation (`sts:AssumeRoleWithWebIdentity`).
   - `src/content/sec/05-web-application-security/browserOriginIsolation.tsx:135` omits `sec-03-access-control` from topic `prerequisites` even though `05-web-application-security/index.ts:13` declares `Ch 1–3`.
3. **Intra-Chapter Forward References (Tested/Used Before Taught):**
   - **Ch 4 (`4.2` → `4.3` leak):** `controlFlowHijackingAndDefenses.tsx` (`check-rop-and-defenses` L340, L357) and `MemoryMitigationBypassLab.tsx` use/test **`SHSTK`** (`Shadow Stack`) and **`SSP`** (`Shadow Stack Pointer`) before Topic `4.3` (`siliconMitigationsRustAndDirtyPipe.tsx:31–62`) introduces those terms/acronyms.
   - **Ch 2 (`2.2` → `2.3` leak):** `oauthPkceAndOidc.tsx:404` (`SequenceDiagram` step 5) uses **`JWKS`** (`via JWKS`) before `jwtAndSpiffeIdentity.tsx` (`2.3`) defines `JSON Web Key Set (JWKS)`.
   - **Ch 2 (`2.3` → `Ch 5` leak):** `jwtAndSpiffeIdentity.tsx:245` (`StateTrace`) uses **`SQLi`** unexpanded (`kid Path Traversal / SQLi`) three chapters before Ch 5 introduces SQL Injection.

---

## 3. P1 Improvements (High-Impact Clarity & Scannability)
1. **Expand Secondary Technical Acronyms on Canvas:**
   - **Ch 1:** `VPN` on `attack-trees-or-and` (`foundationsAndPrinciples.tsx:658`) and `RCE` / `KMS` in `ThreatModelBlastRadiusLab.tsx:56, 100` appear before their later chapters.
   - **Ch 2:** Expand `IdP` (`Identity Provider`) and `RP` (`Relying Party`) directly on `evilginx-aitm-vs-webauthn-diagram` (`passwordMfaAndWebAuthn.tsx` SVG L68, L139), `COSE` (`CBOR Object Signing and Encryption`, L439), `TPM` (`Trusted Platform Module`, L558), `EdDSA` (`Edwards-curve Digital Signature Algorithm`, `jwtAndSpiffeIdentity.tsx:206`), and `CSR` (`Certificate Signing Request`, SVG L160).
   - **Ch 3:** `rbacAbacRebacAndPolicy.tsx:172` name-drops `Leopard` before Topic 3.3 explains it; expand `DAG` (`Directed Acyclic Graph`, L277), `BFS` (`Breadth-First Search`, `zanzibarLeopardAndZookies.tsx:243`), and `SLO` (`Service Level Objective`, L253).
   - **Ch 4:** Expand `RSP` (`Stack Pointer`, `memoryPrimitivesAndLayout.tsx:178`), `OOB` (`Out-of-Bounds`, SVG L70), `ABI` (`Application Binary Interface`, L179), `LIFO` (`Last-In, First-Out`, L228), `CWE` (`Common Weakness Enumeration`, L342), `MMU` (`Memory Management Unit`, `controlFlowHijackingAndDefenses.tsx` SVG L61), and `RELRO` (`RELocation Read-Only`, `siliconMitigationsRustAndDirtyPipe.tsx:422`).
   - **Ch 5:** Expand `SQL` (`Structured Query Language`, `injectionSsrfAndSmuggling.tsx:181`), `VPC` (`Virtual Private Cloud`, L294), and `CRLF` (`Carriage Return Line Feed`, L345).
   - **Ch 6:** Expand `KVM` (`Kernel-based Virtual Machine`) on `microvm-sandboxing-and-nitro` (`k8sRbacPodSecurityAndMicroVms.tsx` SVG L153) rather than waiting for the next slide (`tcb-surface-comparison-chart`, L444).
   - **Ch 7:** Expand `RCE` (`Remote Code Execution`, `trustingTrustAndPackageEcosystems.tsx:230`), `LLM` (`Large Language Model`, L280), `CVE` (`Common Vulnerabilities and Exposures`, `slsaSigstoreSbomAndReproducible.tsx:303`), `SET` (`Signed Entry Timestamp`, SVG L144), and `PLT` (`Procedure Linkage Table`, `forensicsSolarwindsAndXzUtils.tsx:355`).
2. **Fix Fragment-0 vs. Fragment-1 Expansion Ordering:**
   - In `slsaSigstoreSbomAndReproducible.tsx` (`sbom-spdx-cyclonedx-and-reproducible`), `siliconMitigationsRustAndDirtyPipe.tsx` (`arm64-bitfield-cheri-rust`, `CHERI` in title vs. Fragment 1), `incidentResponseAndCloudForensics.tsx` (`picerl-lifecycle-state-trace`, `AVML`/`EBS`/`WORM` in Fragment 0 `StateTrace` vs. Fragment 1 `Callout`), and `aiAndAgenticSecurity.tsx` (`camel-dual-llm-capability-defense`, `CaMeL` and `HITL` in Fragment 0 SVG vs. Fragment 1 `Callout`), ensure acronyms are expanded in the `subtitle`, `takeaway`, or Fragment 0 rather than waiting for Fragment 1.
3. **Break Up Three Dense Callout Blocks in Ch 8:**
   - `runtimeDetectionAndTelemetry.tsx:263` (`Falco Detection vs. Tetragon Inline Enforcement`) and `incidentResponseAndCloudForensics.tsx:121` (`Expanding PICERL, Cloud Acronyms & NIST SP 800-61`) each stack 6–7 acronyms in a single 5-line prose callout—splitting into crisp 2-bullet summaries will eliminate mini-jargon avalanches in Slide Mode.

---

## 4. P2 Polish
1. **Minor Unexpanded Ecosystem Abbreviations:** `DMZ` (`Demilitarized Zone`, `foundationsAndPrinciples.tsx` SVG L89), `NIST` (`confusedDeputyAndZeroTrust.tsx` SVG L98), `SS7` (`Signaling System 7`, `passwordMfaAndWebAuthn.tsx:289`), `RFC` (`Request for Comments`, L217), `PEM` (`Privacy-Enhanced Mail`, `jwtAndSpiffeIdentity.tsx:236`), `ECS` (`Elastic Container Service`, `cloudIamAlgebraAndEscalation.tsx:330`), `DEB`/`RPM` (`forensicsSolarwindsAndXzUtils.tsx` SVG L71), `ELF` on canvas in Ch 7 (`forensicsSolarwindsAndXzUtils.tsx` SVG L16—currently expanded in Ch 7 `notes` and Ch 8 canvas), and `NVMe` (`incidentResponseAndCloudForensics.tsx:165`).
2. **SVG Minor Consistency:** In `SiliconMitigationsSvg` (`siliconMitigationsRustAndDirtyPipe.tsx:132`), update `ARM MTE (4-Bit Lock-and-Key Memory Tagging)` to include `Extension` so the full acronym matches BitField L270 (`Memory Tagging Extension (MTE)`).
3. **Ch 3 Title/Takeaway Polish:** In `rbacAbacRebacAndPolicy.tsx:55, 60`, `RBAC`, `ABAC`, and `ReBAC` are expanded inside `StateTrace` step summaries (L71, L82, L93); echoing the expansions in `takeaway` makes them scannable without opening each step summary.


---

## Persona 3 — University Professor & Instructional / Slide Designer

# Persona 3 Audit Report — Computer Security (`src/content/sec/01-*` – `08-*`)

**Reviewer Persona:** University Professor & Instructional / Slide Course Designer (`REVIEW_GUIDANCE.md` §4)  
**Scope Audited:** `curriculum/computer-security.md`, `src/content/sec/index.ts`, all 8 chapter `index.ts` files, 23 topic `.tsx` files (95 slides, 25 `<CheckQuestion>`, 9 `<Derivation>`, 14 topic SVGs), and all 8 `labs/*.tsx` files.

---

## Overall Grade: **A-**

The `Computer Security` deck demonstrates strong visual instructional design: 91 of 95 slides anchor on custom SVGs, `SequenceDiagram`, `StateTrace`, `BitField`, `CodeWalkthrough`, `MetricChart`, `Derivation`, `CustomLab`, or `CheckQuestion` (with **zero** consecutive text-card streaks), all 9 `<Derivation>` components explicitly set `revealAllByDefault={false}`, and all 8 bespoke labs enforce Step-0 Predict–Observe–Explain (POE) plus `reducedMotion` in `useGSAP`. The grade is held back from an **A/A+** by **premature lab placement** in 3 chapters (Ch 1, Ch 4, Ch 7), **SVG label/box geometry overlaps & string truncation** in 4 files, and **12 dead `<Fragment>` beats** in Ch 4–5.

---

## Top Strengths

1. **Universal Step-0 POE & `reducedMotion` Compliance (8/8 Labs):** Every lab initializes `useState<number>(0)` with explicit `Predict` hypothesis buttons before revealing observations/verdicts, calls `useSlidePlayback().reducedMotion`, and passes `reducedMotion` in `useGSAP` `dependencies` (`ThreatModelBlastRadiusLab.tsx:L250-274`, `OAuthPkceAndWebAuthnLab.tsx:L323-349`, `ZanzibarAuthzGraphLab.tsx:L289-315`, `MemoryMitigationBypassLab.tsx:L313-339`, `WebOriginAndInjectionLab.tsx:L234-258`, `CloudIamAndPodEscapeLab.tsx:L312-338`, `SupplyChainProvenanceLab.tsx:L255-279`, `IrKillChainAndPromptSecLab.tsx:L281-313`).
2. **100% Explicit `revealAllByDefault={false}` on `<Derivation>` (9/9):** Every derivation across Ch 1–8 (`foundationsAndPrinciples.tsx:L181, L644`, `passwordMfaAndWebAuthn.tsx:L610`, `oauthPkceAndOidc.tsx:L345`, `accessMatrixAndCapabilities.tsx:L224`, `zanzibarLeopardAndZookies.tsx:L170`, `memoryPrimitivesAndLayout.tsx:L174`, `xssCspAndCsrf.tsx:L82`, `cloudIamAlgebraAndEscalation.tsx:L277`, `slsaSigstoreSbomAndReproducible.tsx:L309`, `aiAndAgenticSecurity.tsx:L195` — 11 instances total, 0 omissions) enforces progressive step reveal.
3. **High Visual Diversity & Zero Card-Grid Streaks:** Across 95 slides, there are **0** consecutive `lab-grid-2`/`lab-grid-3` card-only slides. All 24 SVG `<marker>` ID prefixes are globally unique (preventing Reference Mode DOM ID collisions), and all 14 topic SVGs use consistent `840×340` / `840×318` / `840×302` `viewBox` framing with outer container padding.
4. **High-Quality Misconception-Driven `<CheckQuestion>`s (25 total):** All 25 checks test causal transfer/misconceptions rather than trivial recall, with tight option-length parity (24/25 have max/min label length ratio `≤ 1.17`; highest is `1.36` at `xssCspAndCsrf.tsx:L304`).

---

## P0 Design / SVG / Lab Order Issues

1. **Premature Lab Ordering Violating `Concept → Mechanism → Internals → Lab → CheckQuestion` (3 Chapters):**
   - **Ch 1 — `src/content/sec/01-threat-modeling-security-principles/foundationsAndPrinciples.tsx:L799-829`:** `ThreatModelBlastRadiusLab` is placed at the end of Section 1.2 (`depth: 'mechanism'`), *before* Section 1.3 (`confusedDeputyAndZeroTrust.tsx`, `depth: 'sota'`), even though Presets 3 (`3. Confused Deputy`) and 4 (`4. Explicit Capability` + mTLS) directly test Norm Hardy's Confused Deputy (1988) and Zero Trust mTLS taught in Section 1.3 (acknowledged in notes at `L823`: *"examined in depth in Section 1.3"*).
   - **Ch 4 — `src/content/sec/04-memory-corruption-os-exploitation/controlFlowHijackingAndDefenses.tsx:L313-330`:** `MemoryMitigationBypassLab` is placed in Section 4.2 (`depth: 'mechanism'`), *before* Topic 4.3 (`siliconMitigationsRustAndDirtyPipe.tsx`, `depth: 'internals'`), even though Preset 4 (`4. Intel CET Shadow Stack`) tests `#CP` fault and `SSP` hardware enforcement and the live `checksec` strip (`Intel CET SHSTK`) taught in Topic 4.3.
   - **Ch 7 — `src/content/sec/07-supply-chain-security-provenance/slsaSigstoreSbomAndReproducible.tsx:L348-363`:** `SupplyChainProvenanceLab` is placed in Section 7.2 (`depth: 'mechanism'`), *before* Topic 7.3 (`forensicsSolarwindsAndXzUtils.tsx`, `depth: 'sota'`), even though Preset 2 (`2. Tampered CI Binary`, SolarWinds SUNBURST) and Preset 3 (`3. XZ IFUNC Anomaly`, `build-to-host.m4`, `bad-3-corrupt_lzma2.xz`, `crc64_resolve`, `nm`/`objdump`) test Topic 7.3 forensics before Topic 7.3 is taught.
   - *Fix:* Move each lab (and its synthesis `CheckQuestion`) to the end of its chapter's final Internals/SOTA topic (matching Ch 3, Ch 5, Ch 6, and Ch 8).

2. **SVG Edge-Label Pills Overlapping Node Boxes & Node Text (2 Lab SVGs):**
   - **`src/content/sec/06-cloud-iam-containers-kubernetes/labs/CloudIamAndPodEscapeLab.tsx:L226-235, L535-555`:** Edge label `<rect x={midX - 42} y={midY - 12} width="84" height="15">` sits centered at `midY = node.y + 24` across horizontal gaps between nodes that are only **26–36 px** wide (e.g., `pod-docker-sock-escape` has gaps of 36 px, 34 px, 34 px; `iam-boundary-scp-veto` has gaps of 26 px, 34 px, 36 px). The 84 px pill overlaps adjacent node borders and text.
   - **`src/content/sec/03-access-control-capabilities-zanzibar/labs/ZanzibarAuthzGraphLab.tsx:L84-85, L168-169, L209-211, L510-530`:** Same bug—edge label `<rect width="76">` centered at `midY = node.y + 24` spans **24–34 px** horizontal gaps (`grp → user` 34 px, `m2g → user` 26 px, `chk → bob` **24 px**), overlapping node rectangles (especially `bob` at `w=86`).
   - *Fix:* Route edge labels above/below the connectors (`y = min(y1,y2) - 16`), widen inter-node gaps, or use narrower badges (`width <= gap - 4`).

3. **Hard-Truncated SVG Explanation Text:**
   - **`src/content/sec/04-memory-corruption-os-exploitation/labs/MemoryMitigationBypassLab.tsx:L282, L583`:** `{preset.sspCell.note.slice(0, 56)}` slices `'Shadow stack pages reject normal MOV/strcpy writes; RET verifies match!'` (71 chars) mid-sentence into `'Shadow stack pages reject normal MOV/strcpy writes; RET '`.
   - *Fix:* Shorten `sspCell.note` cleanly (or wrap into 2 `<text>` lines) and remove `.slice(0, 56)`.

4. **SVG Text Collision / Right-Border Overflow:**
   - **`src/content/sec/01-threat-modeling-security-principles/labs/ThreatModelBlastRadiusLab.tsx:L194, L618-634`:** In Preset 4 (`explicit-capability`), `ATTACK TREE:` value `'Forged Path Denied (No Caller Capability for /sys/bill)'` (55 monospace chars at `x=122`, `fontSize=10.2`) extends to `x ≈ 457`, colliding with `ATTACKER COST:` at `x=450`.
   - **`src/content/sec/04-memory-corruption-os-exploitation/controlFlowHijackingAndDefenses.tsx:L83, L112`:** In `StackRopLayoutSvg` (`viewBox="0 0 840 340"`, right panel ends at `x=828`), `<text x="614" y="72">` (`'Executable .text / libc (R-X, Valid NX!)'`, 40 bold chars) reaches `x ≈ 830`, touching/clipping past the right panel border (`x=828`), while `'Writable Stack (RSP advances +8 on each RET)'` at `x=366` runs to `x ≈ 604` leaving ~10 px before `x=614`.

---

## P1 Improvements

1. **Eliminate 12 Dead/No-Op `<Fragment>` Beats in Ch 4 & Ch 5:**
   Slides declare `fragments: 2` while their `<Fragment>` children only use `index={0}` and `index={1}` (no `index={2}`). Because `DeckViewer.tsx:L243` gates the bottom takeaway bar on `fragmentStep >= maxFragments`, learners must click Next an extra time on Beat 2 with zero new canvas reveal:
   - `memoryPrimitivesAndLayout.tsx:L162` (`stack-frame-spatial-layout`), `L218` (`heap-uaf-double-free-int-fmt`)
   - `controlFlowHijackingAndDefenses.tsx:L227` (`canaries-aslr-cet-preview`)
   - `browserOriginIsolation.tsx:L150` (`sop-origin-tuple`), `L203` (`cors-preflight-and-credentials`), `L291` (`cookie-flags-and-prefixes`)
   - `xssCspAndCsrf.tsx:L74` (`xss-taxonomy-and-sinks`), `L138` (`trusted-types-and-strict-csp`), `L219` (`csrf-and-fetch-metadata`)
   - `injectionSsrfAndSmuggling.tsx:L174` (`sqli-and-log4shell-ast`), `L246` (`ssrf-capital-one-imdsv2`), `L331` (`http-request-smuggling-desync`)
   - *Fix:* Change `fragments: 2` → `fragments: 1` (or promote the second element to `index={2}` with `index={1}` on the primary visual if two beats are desired).

2. **Split or Trim Vertically Crammed Dual-Widget Slides (`1440×900` Fit):**
   - `siliconMitigationsRustAndDirtyPipe.tsx:L357-458` (`dirty-pipe-and-checksec`): Stacks a 4-step `StateTrace` AND a 3-step `CodeWalkthrough` on one slide—split into two slides (Dirty Pipe forensics vs. `checksec` CLI hardening).
   - `cloudIamAlgebraAndEscalation.tsx:L261-303` (`iam-policy-evaluation-algebra`): Stacks a 340 px SVG + a 4-step `Derivation` (~300 px), risking vertical scroll once all steps expand.
   - `oauthPkceAndOidc.tsx:L333-411` (`pkce-cryptographic-binding-math`): Stacks a 3-step `Derivation` + a 5-step `SequenceDiagram`.
   - `incidentResponseAndCloudForensics.tsx:L36-126` (`picerl-lifecycle-state-trace`): 6-step `StateTrace` + dense `Callout` (~373 tokens).

3. **Align Section `depth` Metadata & Add Visual Anchors to 4 Ch 2 Card Slides:**
   - Section `depth` order flips in Ch 3 (`3.1` `internals` → `3.2` `mechanism` → `3.3` `sota`), Ch 6 (`tcb-surface-comparison-chart` tagged `Internals` *after* `microvm-sandboxing-and-nitro` tagged `SOTA`), and Ch 8 (`8.1` `internals` → `8.2` `mechanism` → `8.3` `sota`).
   - Four slides in Ch 2 (`passwordMfaAndWebAuthn.tsx:L200, L643`; `oauthPkceAndOidc.tsx:L154`; `jwtAndSpiffeIdentity.tsx:L382`) contain only `lab-grid-2` + `Callout`; adding a crisp mini-diagram or `StateTrace`/`MetricChart` will match the visual rigor of Ch 1 and Ch 3–8.

4. **Rebalance `<CheckQuestion>` `correctId` Distribution:**
   - Current distribution across 25 checks: `a: 4 (16%)`, `b: 8 (32%)`, `c: 6 (24%)`, `d: 7 (28%)`. Swap 2 `'b'` questions to `'a'` (`6 / 6 / 6 / 7`) so `'b'` is not 2× as common as `'a'`.

---

## P2 Polish

1. **`passwordMfaAndWebAuthn.tsx:L163` (`WebAuthnOriginBindSvg`):** Monospace line `'3. Signature covers SHA256(authData || SHA256(clientDataJSON))'` at `x=458` reaches `x ≈ 806` inside a box ending at `x=810` (4 px margin); tighten fontSize (`9.0`) or abbreviate `SHA256` label slightly for breathing room.
2. **`CodeWalkthrough` Trailing Line Highlights:**
   - `jwtAndSpiffeIdentity.tsx:L336`: Step 4 highlights `lines: [18..24]`, stopping on `leeway=15,` and omitting closing `)` on line 25.
   - `xssCspAndCsrf.tsx:L173`: Step 4 highlights `lines: [25..29]`, omitting closing `)` on line 30.
3. **Cross-Chapter Metric Unit Consistency:** Ch 1 `tcb-attack-surface-blast-radius` (`foundationsAndPrinciples.tsx:L427`) reports Linux Monolithic Kernel TCB as `~30M+ SLOC`, while Ch 6 `tcb-surface-comparison-chart` (`k8sRbacPodSecurityAndMicroVms.tsx:L410`) reports `~28,000 kLoC (C)`. Standardize on one convention (`~28–30M SLOC`).
4. **Independent Parameter Toggles in Labs:** `MemoryMitigationBypassLab` and `CloudIamAndPodEscapeLab` use preset chips rather than independent toggle switches (`NX` / `Canary` / `ASLR` / `CET` checkboxes or IAM policy toggles); adding free-form toggles as an exploratory tab would deepen hypothesis testing.

---

## Persona 4 — Production Security Practitioner

# Security Practitioner Audit — `Computer Security` (Ch 1–8)

**Reviewer Persona:** Persona 4 — Production Staff Security Engineer (AppSec, Cloud IAM, Kubernetes, Supply Chain & Incident Response)  
**Scope Audited:** `curriculum/computer-security.md` and all `.tsx` / `.ts` slide decks & interactive labs across `src/content/sec/01-*` through `08-*`.

---

## Grade: **A-**

The curriculum is unusually authentic and practitioner-grounded: it nails real exploit mechanics (Hardy Confused Deputy, Dirty Pipe, Capital One IMDSv1, SUNBURST, XZ Utils `IFUNC`), modern IAM/K8s/supply-chain standards (IAM evaluation algebra, PSS Restricted, Firecracker/gVisor/Nitro, SLSA v1.0, Sigstore Fulcio+Rekor, CaMeL Dual-LLM), and mostly accurate CLI/code workflows. It misses an **A / A+** solely due to **two P0 errors**—one genuine **SSTI/RCE vulnerability inside a "safe" Flask code snippet** and one **broken tarball-vs-Git `sha256sum` forensic command**—plus several **P1 operational & policy edge-case gaps**.

---

## Top Strengths

1. **Authentic Postmortem & Exploit Mechanics:**
   - **Hardy Confused Deputy (1988)** (`01-.../confusedDeputyAndZeroTrust.tsx`, `03-.../accessMatrixAndCapabilities.tsx`): Accurately traces `(SYSX)BILL` designation-vs-authority confusion and threads it cleanly into SSRF, `sts:ExternalId`, and MCP agentic tool abuse.
   - **Dirty Pipe (`CVE-2022-0847`)** (`04-.../siliconMitigationsRustAndDirtyPipe.tsx:357-520`): Precisely isolates uninitialized `pipe_buffer.flags` (`PIPE_BUF_FLAG_CAN_MERGE = 0x10`) in `copy_page_to_iter_pipe()`, explains why CFI/CET/ASLR cannot stop non-pointer state corruption, and notes that page-cache writes occur without dirtying disk writeback flags.
   - **XZ Utils (`CVE-2024-3094`)** (`07-.../forensicsSolarwindsAndXzUtils.tsx:268-306`): Accurately captures the 2-year social-engineering takeover, `tests/files/bad-3-corrupt_lzma2.xz`, tarball-only `build-to-host.m4`, `sshd → libsystemd → liblzma.so`, and `crc64_resolve()` `IFUNC` execution inside `ld.so` prior to `main()` and Full RELRO locking.
   - **SolarWinds SUNBURST (2020)** (`07-.../forensicsSolarwindsAndXzUtils.tsx:192-266`): Faithfully models SUNSPOT intercepting `MSBuild.exe` on `Orion.sln` before Authenticode signing.
2. **High-Precision Silicon, IAM & Protocol Internals:**
   - **ARMv8.5-A Pointer Bit-Layout** (`04-.../siliconMitigationsRustAndDirtyPipe.tsx:245-311`): Silicon-accurate `[63:60]` PAC Upper, `[59:56]` MTE tag inside TBI, `[55]` TTBR selector, `[54:48]` PAC Lower, and `AUT*` error-code poisoning in `[54:53]`.
   - **Cloud IAM Algebra & `sts:ExternalId`** (`06-.../cloudIamAlgebraAndEscalation.tsx`): Correctly formalizes `Explicit Deny > SCP > Boundary > Session > Identity/Resource`, `iam:PassRole` + compute escalation (`iam:PassedToService`), and why the **SaaS vendor** (not the customer) must generate high-entropy `sts:ExternalId` values.
   - **Sigstore Keyless Verification & CaMeL Dual-LLM** (`07-.../slsaSigstoreSbomAndReproducible.tsx`, `08-.../aiAndAgenticSecurity.tsx`): Clearly explains how Rekor SET/Merkle inclusion proofs validate expired 10-minute Fulcio certificates, and accurately models Debenedetti et al. (2025) CaMeL (Planner vs. zero-tool Quarantined Reader, provenance taint gates, and the data-dependent control-flow HITL trade-off).
3. **Strong Operational Hygiene & Live Forensics:**
   - `06-.../containerIsolationAndBreakouts.tsx:10-20` uses real `/proc/self/status` fields, Docker's real default `CapEff` mask (`00000000a80425fb`), and valid `kubectl auth can-i --as=... --list`.
   - `08-.../runtimeDetectionAndTelemetry.tsx:358-402` demonstrates `falco --modern-bpf -o json_output=true` and `/proc/<pid>/exe` recovery of `memfd_create`/unlinked ELFs while warning against premature `kill`/`kubectl delete pod` (RFC 3227 Order of Volatility).

---

## P0 Practitioner / CLI / Code Errors (Must Fix)

### 1. Critical Server-Side Template Injection (SSTI) → RCE in "Hardened" Flask Example
- **Location:** `src/content/sec/05-web-application-security/xssCspAndCsrf.tsx`, lines `11–33` (`SAFE_CSP_RENDER_PYTHON`, slide `trusted-types-and-strict-csp`).
- **Defect:**
  ```python
  safe_name = html.escape(display_name, quote=True)
  body = render_template_string(
      f"""... <h1>Hello, {safe_name}</h1> ..."""
  )
  ```
  `html.escape(..., quote=True)` only escapes `& < > " '`; it does **not** escape Jinja2 delimiters (`{{ ... }}`, `{% ... %}`). Interpolating `{safe_name}` via an f-string directly into `flask.render_template_string(...)` creates a textbook **SSTI → Python RCE** vulnerability (e.g., `?name={{7*7}}` or `{{config.__class__.__init__.__globals__['os'].popen('id').read()}}`) inside a snippet explicitly presented as safe production code.
- **Fix:** Pass `name=display_name` and `nonce=nonce` as template context arguments (`render_template_string("...<h1>Hello, {{ name }}</h1><script nonce=\"{{ nonce }}\">...", name=display_name, nonce=nonce)` or `render_template("profile.html", ...)`), letting Jinja2's autoescaping encode HTML safely without parsing user input as template syntax.

### 2. Invalid Tarball-vs-Git `sha256sum` Parity Command in XZ Forensics
- **Location:** `src/content/sec/07-supply-chain-security-provenance/forensicsSolarwindsAndXzUtils.tsx`, lines `328–330` and `344–349` (slide `forensic-verification-cli`).
- **Defect:**
  ```bash
  git archive --format=tar v5.6.1 | sha256sum
  sha256sum xz-5.6.1.tar.gz   # Catch tarball files absent from Git (e.g. build-to-host.m4)
  ```
  Comparing the SHA-256 of an **uncompressed** `git archive --format=tar` stream directly to a **gzip-compressed** Autotools release tarball (`xz-5.6.1.tar.gz`) will **never match**, even on a completely clean release—both because of gzip framing/headers and because GNU Autotools release tarballs legitimately include generated `configure` / `Makefile.in` files absent from Git.
- **Fix:** Replace with a structural tree/file diff comparing unpacked tarball contents against the Git tag (e.g., listing/diffing extracted tarball files vs. `git ls-tree -r --name-only v5.6.1` or running `autoreconf` deterministically and diffing against the Git tree) to surface unexpected injected files like `build-to-host.m4`.

---

## P1 Improvements (Operational Reality, CLI Accuracy & Production Edge Cases)

1. **`objdump -d -j .plt /usr/sbin/sshd` Cannot Catch XZ `IFUNC` Runtime Hooks**
   - **Location:** `src/content/sec/07-supply-chain-security-provenance/forensicsSolarwindsAndXzUtils.tsx:334, 351–356`.
   - **Issue:** On CET/IBT-hardened distros (`-fcf-protection=full`, taught in Ch 4) or `-fno-plt` builds, PLT stubs live in `.plt.sec`/`.plt.got` rather than `.plt`. More importantly, `/usr/sbin/sshd` on disk is unmodified—the `IFUNC` hijack happens dynamically inside `ld.so` when `liblzma.so.5` patches `RSA_public_decrypt@GOT` in memory.
   - **Upgrade:** Inspect `readelf -Ws /lib/x86_64-linux-gnu/liblzma.so.5 | grep IFUNC` for unexpected `STT_GNU_IFUNC` resolvers and demonstrate `LD_DEBUG=bindings` or runtime GOT inspection (`gdb`) to observe where `RSA_public_decrypt` actually resolves.

2. **Log4Shell (`CVE-2021-44228`) `formatMsgNoLookups` Bypass Nuance**
   - **Location:** `src/content/sec/05-web-application-security/injectionSsrfAndSmuggling.tsx:216–218`.
   - **Issue:** Listing `log4j2.formatMsgNoLookups=true` alongside `2.17.1+` omits that `formatMsgNoLookups=true` only worked on Log4j `2.10–2.14.1`, was **bypassed** in `2.15.0` via non-default `PatternLayout` context lookups (`${ctx:...}`, `CVE-2021-45046`), and that `2.15.0`/`2.16.0`/`2.17.0` required emergency follow-up patches up to `2.17.1` (`CVE-2021-45105`, `CVE-2021-44832`).

3. **IMDSv2 `HttpPutResponseHopLimit=1` vs. On-Host Proxies**
   - **Location:** `src/content/sec/05-web-application-security/injectionSsrfAndSmuggling.tsx:277–279, 295`.
   - **Issue:** Clarify that `HttpPutResponseHopLimit=1` specifically blocks **bridged containers/Pods** or multi-hop NAT routers on an EC2 host from reaching IMDSv2 (`PUT` response/packets drop at hop 2), whereas an SSRF proxy running **directly on the EC2 host** (like Capital One's WAF) is 1 hop away and is stopped by the `PUT /latest/api/token` + custom `X-aws-ec2-metadata-token` header requirement.

4. **AWS IAM Operational Traps: KMS Key Policy Exception & `aws:TokenIssueTime` Outage Blast Radius**
   - **Location:** `src/content/sec/06-cloud-iam-containers-kubernetes/cloudIamAlgebraAndEscalation.tsx:149, 290–293` and `src/content/sec/08-detection-incident-response-ai-security/incidentResponseAndCloudForensics.tsx:267`.
   - **Issue:**
     - In same-account AWS IAM, **KMS Key Policies** are a notorious exception to `Identity OR Resource`: `kms:*` in an Identity Policy is still denied unless the KMS Key Policy delegates to the account root (`arn:aws:iam::<acct>:root`) or grants the principal explicitly. Also note SCP exemptions (management account, service-linked roles).
     - Attaching `AWSRevokeOlderSessions` (`aws:TokenIssueTime < T`) to a shared production IAM role causes an immediate **self-inflicted outage** across healthy pods sharing that role until they re-assume, and does not revoke long-lived `AKIA` keys, pre-signed URLs, or active KMS grants.

5. **Container vs. MicroVM Operational Density & Compatibility Trade-Offs**
   - **Location:** `src/content/sec/06-cloud-iam-containers-kubernetes/k8sRbacPodSecurityAndMicroVms.tsx:342–460`.
   - **Issue:** TCB/boot/memory-overhead numbers are accurate, but practitioners also hit **density and compatibility cliffs**: Firecracker loses host Linux page-cache sharing across identical containers (increasing aggregate RAM for dense fleets) and restricts GPU/SR-IOV passthrough; gVisor incurs `2–10×` overhead on `stat`/filesystem-heavy workloads (e.g., `npm install`, databases) and lacks `io_uring`/FUSE/eBPF support.

6. **WAF False Positives & Tetragon `SIGKILL` Rollout Risk**
   - **Location:** `src/content/sec/05-web-application-security/` and `src/content/sec/08-detection-incident-response-ai-security/runtimeDetectionAndTelemetry.tsx:263–265`.
   - **Issue:** Ch 8 covers Sigma alert fatigue (`~48,000/day` vs. `1–3/day`), but omits the operational trade-off of **Cilium Tetragon inline `SIGKILL`** (an untuned policy kills production services, so fleets stage in observe/audit mode and alert on eBPF ring-buffer drops; `--modern-bpf` also requires Linux `>= 5.8` BTF/CO-RE). Similarly, Ch 5 would benefit from a brief callout on **WAF false positives & parser-differential bypasses** (why regex WAF rules break valid JSON/SQL payloads while missing H2/chunked smuggling).

---

## P2 Polish

1. **`openssl s_client` TLS 1.3 `</dev/null` Caveat** (`01-.../confusedDeputyAndZeroTrust.tsx:381`): Under TLS 1.3, `openssl s_client -connect ... </dev/null` can close stdin and exit before receiving a server's post-handshake `certificate_required` alert. Prefer piping an HTTP probe (`printf 'HEAD / HTTP/1.0\r\n\r\n' | openssl s_client ... -ign_eof` or `-brief`).
2. **JWT Key-Type Pinning per `kid` & Line Highlighting** (`02-.../jwtAndSpiffeIdentity.tsx:24, 336`): Map `kid → (expected_alg, public_key)` (or `PyJWK`) rather than allowing any `kid` to pair with either `EdDSA` or `ES256`, add a note on rate-limited JWKS refresh during key rotation, and extend step 4's `lines` array (`[18..26]`) to cover `leeway=15`.
3. **Kubernetes Pod-Level `securityContext` Audit** (`06-.../containerIsolationAndBreakouts.tsx:17`): Remind operators to inspect Pod-level `.spec.securityContext` (where `runAsNonRoot` and `seccompProfile` are often set) and `.spec.initContainers[*].securityContext` alongside `.spec.containers[0].securityContext`.
4. **Forensic Output Destination on Compromised Hosts** (`08-.../runtimeDetectionAndTelemetry.tsx:367`): `cp /proc/4812/exe /evidence/...` should note streaming to an external forensic volume or WORM bucket rather than writing onto a potentially compromised/ephemeral host rootfs, plus `CAP_SYS_PTRACE` / root requirement.
5. **Unused Import in WASI Rust Snippet** (`03-.../accessMatrixAndCapabilities.tsx:33`): Remove unused `use std::fs::File;` in `WASI_RUST_CODE`.

