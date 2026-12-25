# 4-Persona Independent Audit: Cryptography (Chapters 1–8)

**Date:** 2026-12-25 09:47 UTC  
**Scope:** `curriculum/cryptography.md` and `src/content/crypto/01-*` through `08-*` (8 Chapters, 8 Interactive Labs)  
**Framework:** [REVIEW_GUIDANCE.md](REVIEW_GUIDANCE.md)

---

## Persona 1 — Tenured CS Professor & IACR CRYPTO PC Chair

## Persona 1 Audit Report — `Cryptography` (`curriculum/cryptography.md` + `src/content/crypto/01-*`–`08-*`)

**Grade: `A-`**
*(PhD-qualifying-exam ready in breadth, canonical layering, and algebraic depth across Ch 1–8; held back from `A` by one genuine ML-KEM Barrett constant bug in code/prose, one misattributed author on KyberSlash, one leaked scratchpad string in a `StateTrace`, and several minor formal/RFC caveats.)*

---

### Top Strengths
1. **Unusually strong formal-to-systems continuity:** Every chapter pairs exact mathematical objects (Shannon Bayes-rule cancellation, PRP/PRF Switching Lemma $\binom{q}{2}2^{-n}$, Birthday bound $1.177 \cdot 2^{n/2}$, $\mathbb{F}_{2^{128}}$ Frobenius square root $Y^{2^{127}}$, Bellcore $\gcd((s')^e - m, N)$, Curve25519 $\mathbb{F}_{2^{255}-19}$ Montgomery ladder + twist order $4\ell'$, Fujisaki–Okamoto implicit rejection, KZG pairing check, Shamir Lagrange basis, Welch's $t$-test) with runnable BigInt/byte-level interactive POE labs and real CLI tooling (`openssl`, `step`, `age`, `testssl.sh`).
2. **Sharp handling of subtle protocol/implementation traps:** Highlights non-obvious failure modes often omitted from textbooks—ECDSA `(r, n-s)` malleability & sEUF-CMA, Ed25519 cofactor-8 single-vs-batch consensus splits (ZIP-215), Signal Double Ratchet requiring a *full* DH ping-pong for PCS healing, MLS TreeKEM unblanked tree caveat, Weak Fiat–Shamir (*Frozen Heart*), CKKS $\text{IND-CPA}^D$ decryption-leakage trap, and LLVM `cmov`/PHI folding + DSE stripping `memset()`.
3. **2024–2026 frontier accuracy:** Final NIST FIPS 203/204/205 parameters (e.g., ML-KEM-768 `1,184 B` pk / `1,088 B` ct, ML-DSA-65 `1,952 B` pk / `3,309 B` sig, SLH-DSA-128s `32 B` pk / `7,856 B` sig), hybrid `X25519MLKEM768` TCP MSS/IW10 budgets, RFC 9420 MLS TreeKEM, and RFC 9591 FROST are current and accurately integrated.
4. **High-rigor `<CheckQuestion>` suite:** All 24 retrieval checks across Ch 1–8 test genuine conceptual transfer and common misconceptions without forward-referencing leaks or ambiguous distractors.

---

### P0 Must-Fix Bugs (Mathematical, Code, and Citation Accuracy)

1. **Broken Barrett constant in KyberSlash fix (`80635` fails at `t = 832`)**
   - **Locations:**
     - `src/content/crypto/06-post-quantum-cryptography/quantumThreatAndMlKem.tsx:31-36` (`t *= 80635; t >>= 28;`, claiming `exact for 0 <= t < 3329`)
     - `src/content/crypto/06-post-quantum-cryptography/quantumThreatAndMlKem.tsx:639`
     - `src/content/crypto/06-post-quantum-cryptography/quantumThreatAndMlKem.tsx:673-676` (also misstates $2^{28}/3329 \approx 80635.148$; actual value is $268{,}435{,}456 / 3329 \approx 80635.463$)
     - `src/content/crypto/08-implementation-side-channels-kms/labs/ConstantTimeLeakLab.tsx:123` (`* 80635 >> 28`)
   - **Bug:** At $t = 832$, $(2t + 1665) = 3329$, so exact division gives $\lfloor 3329/3329 \rfloor = 1$, whereas $3329 \times 80635 = 268{,}433{,}915 < 2^{28} = 268{,}435{,}456$, causing `>> 28` to return **`0`** instead of **`1`**.
   - **Fix:** Replace `80635` with **`80636`** ($\lceil 2^{28}/3329 \rceil$), which gives **0 mismatches** across all $0 \le t < 3329$, and update the ratio explanation to $2^{28}/3329 \approx 80635.463$.

2. **Author misattribution on KyberSlash**
   - **Location:** `src/content/crypto/06-post-quantum-cryptography/quantumThreatAndMlKem.tsx:670, 683`
   - **Bug:** Credits `Daniel J. Bernstein, Emre Karabulut, et al.` / `Bernstein, D. J., Karabulut, E., et al.` for KyberSlash. Emre Karabulut is **not** an author of KyberSlash.
   - **Fix:** Update to the actual KyberSlash authors: **Daniel J. Bernstein, Karthikeyan Bhargavan, Shivam Bhasin, Anupam Chattopadhyay, Tee Kiah Chia, Matthias J. Kannwischer, Franziskus Kiefer, Thales B. Paiva, Prasanna Ravi, and Goutam Tamvada** (`IACR TCHES` / `kyberslash.cr.yp.to`).

3. **Leaked author scratchpad comment inside `StateTrace` slide**
   - **Location:** `src/content/crypto/01-foundations-security-definitions/secrecyAndSecurityGames.tsx:493-502`
   - **Bug:** Line 495 contains raw debugging prose (`"Offset 4 -> "the " ^ (1d 15 04 0c) = 69 7d 61 2c... Wait: check offset 4 on "user=ali": P1[4..7]=" the" (" " at 4, "the" at 5..7)!"`) and mismatches the step label (`offset 4` on line 493 vs `offset 5` on line 500).
   - **Fix:** Clean up step 4 to cleanly test `" the"` at offset 4 (`20 74 68 65 ^ 1d 15 04 0c = 3d 61 6c 69` → `"=ali"`).

---

### P1 Improvements (Formal Rigor, Caveats & Citation Precision)

1. **Missing parentheses in GHASH Horner expression (`02-hashes-macs-aead-kdfs/hashesMacsAndAead.tsx:918`)**
   - `((A*H + C1)*H + C2)*H + len(A)||len(C) * H` omits the outer parentheses around the length addition, reading as `... + (len * H)` instead of `((((A*H + C1)*H + C2)*H) + (len(A)||len(C))) * H`.

2. **Poly1305 `0x01` block padding omitted (`02-hashes-macs-aead-kdfs/hashesMacsAndAead.tsx:717`)**
   - Writing $m_i$ directly in $\sum_{i=1}^q m_i r^{q+1-i} \bmod (2^{130}-5)$ omits the mandatory `0x01` high byte appended to each block ($c_i = m_i + 2^{128}$ for full 16-byte blocks per RFC 8439 §2.5), which is required so zero-padded prefixes/blocks cannot forge collisions.

3. **BFV vs. BGV LWE noise-growth conflation (`07-zero-knowledge-mpc-fhe/mpcAndFhe.tsx:486, 504`)**
   - Line 486 defines **BFV** MSB encoding ($b = \langle \mathbf{a},\mathbf{s}\rangle + e + \Delta m$ with $\Delta = \lfloor q/t\rfloor$), while line 504 states multiplication noise grows as $\approx t \cdot (e_1 e_2)$—which is the **BGV** LSB-encoding ($m + t e$) cross-term; in BFV, scaling by $t/q$ gives additive-multiplicative noise $\approx O(t \cdot \max(e_1, e_2)) + \frac{t}{q} e_1 e_2$. Clarify BFV vs. BGV encoding in the note/callout.

4. **Minor TLS 1.3 key-schedule transcript-hash grouping in SVG (`05-protocols-tls-noise-messaging/tlsAndNoiseProtocols.tsx:79-82, 141-144`)**
   - `binder_key` uses `Transcript-Hash("")` (empty transcript), not `ClientHello` (only `c_e_traffic` and `e_exp_master` hash `ClientHello`); `res_master` hashes `CH..CFin` (including `ClientFinished`), whereas `c_ap_traffic`/`s_ap_traffic` hash `CH..SFin`.

5. **IND-CPA advantage normalization inconsistency (`01-foundations-security-definitions/labs/OtpAndIndCpaLab.tsx:58` vs `:63, :75, :659`)**
   - Line 58 prints `Adv_IND-CPA = 1.0`, whereas the rest of the lab and `secrecyAndSecurityGames.tsx:727` use the $|\Pr[b'=b] - 1/2|$ convention (yielding `0.5` for deterministic ECB and `0.25` for biased PRG). Standardize on `0.5` (or explicitly state $2|\Pr[b'=b]-1/2|$).

6. **Venue/citation cleanup (all real papers, minor venue/year imprecision):**
   - `02-hashes-macs-aead-kdfs/hashesMacsAndAead.tsx:1021, 1052`: Böck et al. (2016) *Nonce-Disrespecting Adversaries* was **USENIX WOOT 2016** (not `CCS 2016` / `USENIX WOOT / ACM CCS`).
   - `07-zero-knowledge-mpc-fhe/zkpProofSystems.tsx:562`: Ben-Sasson et al. (2018) *Scalable, transparent, and post-quantum secure computational integrity* was **IACR ePrint 2018/046** (drop `CRYPTO /`, as their CRYPTO paper was 2019).
   - `07-zero-knowledge-mpc-fhe/mpcAndFhe.tsx:403`: Split or distinguish **Komlo & Goldberg (SAC 2020)** from **RFC 9591 (Connolly, Komlo, Goldberg, Wood, 2024)**.

7. **Missing PhD-qual theoretical caveats (brief callouts/notes):**
   - Note **strong unforgeability (sEUF-CMA)** requirement on the MAC in Bellare–Namprempre's generic EtM $\implies$ IND-CCA2 theorem (`hashesMacsAndAead.tsx:820`).
   - Add a brief prerequisite bridge for **bilinear pairings** (e.g., BLS12-381 / BN254) before KZG uses $e(G_1, G_2)$ in Ch 7, and explicitly contrast **Random Oracle Model (ROM / QROM)** idealization against standard-model proofs.

---

### P2 Polish
1. `03-public-key-dh-elliptic-curves/rsaAndDiffieHellman.tsx:388, 611`: Change `17 squarings` to `16 squarings + 1 multiplication` for $e = 65537 = 2^{16}+1$ (matching line 315).
2. `02-hashes-macs-aead-kdfs/hashesMacsAndAead.tsx:414`: Clarify that identical-prefix MD5 collisions take seconds, whereas Flame (2012) used a chosen-prefix MD5 collision ($\approx 2^{50}$ work).
3. `06-post-quantum-cryptography/labs/PqcHandshakeBudgetLab.tsx:60, 63`: Align `sigLabel` (`64 B pk` vs `65 B` uncompressed SEC1 P-256 public key in `sigPubKeyBytes`).
4. `03-public-key-dh-elliptic-curves/modernCurvesAndX25519.tsx:40`: Declare `fe z2_inv;` in the `X25519_LADDER_C` snippet so the C code compiles conceptually without an undeclared variable.

---

## Persona 2 — Principal Security Architect (Consumer)

# Persona 2 Audit — Cryptography (`Principal Security Architect`)

**Grade: `B+`**

**Verdict:** The `Cryptography` track (`01-*` through `08-*`) has an impressive curriculum arc and strong systems-security intuition—especially in AEAD nonce-reuse cryptanalysis, Curve25519 constant-time ladders, TLS 1.3 / Noise / Double Ratchet, and microarchitectural side channels (`dudect`, `ctgrind`, KyberSlash). However, **Chapters 6 and 7 break cold readability** under a dense barrage of unexplained acronyms (`NTT`, `FO`, `KZG`, `FRI`, `QAP`, `IPA`, `AIR`, `CKKS`, `BFV`, `TFHE`, `RLWE`) and **false cross-chapter prerequisites** (most critically, Chapter 7 relies on elliptic-curve bilinear pairings claimed from Chapter 3, which Chapter 3 never teaches). Chapter 1 also leaks elliptic-curve `ECDLP` math two chapters early, Chapter 8 never expands `DEK`/`KEK`, and a draft note escaped into a Chapter 1 slide.

---

## Top Strengths
1. **Failure-Driven Four-Altitude Progression:** Nearly every section opens with a concrete failure mode (Two-Time Pad, `H(K || M)` length extension, AES-GCM nonce reuse, Bleichenbacher/Bellcore, DigiNotar, 0-RTT replay, Frozen Heart, compiler DSE/branch folding) before formalizing the fix.
2. **High-Leverage Visual Primitives & Bespoke Labs:** Custom inline SVGs (`SpongeVsMerkleDamgardSvg`, `AeadCompositionSvg`, `EccChordTangentSvg`, `MontgomeryLadderSvg`, `Tls13KeyScheduleSvg`, `DoubleRatchetChainsSvg`, `PqcWireBudgetSvg`, `CacheTimingFlushReloadSvg`) and real-math interactive labs (`NonceReuseAndAeadLab`, `EccKeyExchangeLab`, `DoubleRatchetKeyLab`, `PqcHandshakeBudgetLab`) build durable Staff+ intuition without hand-waving.
3. **Production & CLI Grounding:** Explicit bridges to OpenSSL 3.x, `step`, `age`, `testssl.sh`, Linux `getrandom(2)` ChaCha20 DRNG, `subtle::Choice`, `explicit_bzero`/`ZeroizeOnDrop`, and TCP `MSS` / `IW10` PQC wire budgets make the material immediately actionable for architecture reviews.

---

## P0 Must-Fix Clarity Gaps (Jargon Leaks, Broken Prerequisites & Draft Bugs)

1. **False Prerequisites & Missing Bilinear Pairing Bridge (`07-zero-knowledge-mpc-fhe/index.ts`, `zkpProofSystems.tsx` · `pcs-kzg-vs-fri-landscape`)**
   - `07-zero-knowledge-mpc-fhe/index.ts` (L12) declares prerequisites `Chapter 2 (crypto-02-hashes-macs-aead-kdfs: hashes, Merkle trees)` (wrong module ID; should be `crypto-02-hashes-aead`, and Merkle inclusion trees are actually taught in **Ch 4** `pkiAndCertificateTransparency.tsx`, not Ch 2) and `3 (crypto-03-public-key-ecc: ECC, pairings)`.
   - **Ch 3 never mentions bilinear pairings anywhere.** Yet Ch 7 (`pcs-kzg-vs-fri-landscape`) opens straight into `"R1CS + QAP + Pairings"`, `"Verify: 3 pairings (constant)"`, and $e(C_P - [v]G_1, G_2) \stackrel{?}{=} e(C_Q, [\tau - \zeta]G_2)$ with zero explanation of what a bilinear map $e: \mathbb{G}_1 \times \mathbb{G}_2 \to \mathbb{G}_T$ is or why it lets a verifier multiply encrypted exponents once.

2. **Acronym Avalanche Without First-Principles Framing (`07-zero-knowledge-mpc-fhe/zkpProofSystems.tsx` · `arithmetization-r1cs-plonkish`, `pcs-kzg-vs-fri-landscape`)**
   - **`pcs-kzg-vs-fri-landscape`:** Never expands `KZG` (Kate–Zaverucha–Goldberg) in slide text, `SNARK`, `STARK`, `QAP` (Quadratic Arithmetic Program), `IPA` (Inner Product Argument), `MSM` (Multi-Scalar Multiplication), `AIR` (Algebraic Intermediate Representation), or `IOP` (Interactive Oracle Proof). Worse, `FRI` (*Fast Reed–Solomon IOP of Proximity*) is **buried only in `notes`** while the slide canvas says `"AIR + Hash-Based FRI"` and `"Reed–Solomon proximity testing"` without first explaining the core Polynomial Commitment Scheme (`PCS`) contract (commit to a degree-$d$ polynomial in $O(1)$ bytes, prove $P(\zeta) = v$ without sending all coefficients). Note also `PCS` collides with Ch 5's `Post-Compromise Security`.
   - **`arithmetization-r1cs-plonkish`:** Jumps straight into `(a_i · z)(b_i · z) = (c_i · z)` and `q_L a_i + q_R b_i + q_O c_i + q_M a_i b_i + q_C = 0` without first motivating *why* programs must compile to finite-field polynomial constraints (to check $N$ execution steps in $O(1)/\text{polylog}(N)$ via Schwartz–Zippel) and without naming `q_L, q_R, q_O, q_M, q_C` (Left, Right, Output, Multiplication, Constant selectors).

3. **Unexplained FHE Scheme Acronyms & RLWE (`07-zero-knowledge-mpc-fhe/mpcAndFhe.tsx` · `gentry-bootstrapping-schemes`, `fhe-overhead-reality-check`)**
   - `BFV`, `BGV`, `CKKS`, `TFHE`, and `CGGI` are never expanded anywhere on the slide or notes; `RLWE` (Ring-LWE) is used in two slides without ever being defined in Ch 6 or Ch 7 slide canvases; `LUT` and `CMUX` (in `notes`) are unexpanded.

4. **Premature `NTT` & `FO` Leaks Before Intuition (`06-post-quantum-cryptography/quantumThreatAndMlKem.tsx` · `lwe-and-module-lwe`, `ntt-and-ml-kem-fo`)**
   - **`lwe-and-module-lwe`:** `LweNoiseLatticeSvg` and the text leak `"7-layer NTT"` and `"FO check rejects any tampered c' != c"` *before* the next slide introduces either concept.
   - **`ntt-and-ml-kem-fo`:** **`NTT` (Number Theoretic Transform) is never expanded in any slide text** (only in `section.terms` metadata) and jumps straight into `"Incomplete 7-Layer NTT in Z_3329[X]/(X^256+1)"` and `"primitive 256th roots of unity"` without the 2-sentence first-principles intuition (*NTT is FFT over $\mathbb{Z}_q$ instead of $\mathbb{C}$, turning $O(n^2)$ polynomial multiplication into $O(n \log n)$ pointwise products*). Similarly, `K-PKE` is unexpanded and the intuition for *why* Fujisaki–Okamoto (`FO`) deterministic re-encryption stops chosen-ciphertext reaction attacks is compressed into `Derivation` step notes.

5. **Forward ECC / ECDLP Prerequisite Leak in Chapter 1 (`01-foundations-security-definitions/entropyAndRandomness.tsx` · `dual-ec-drbg-kleptography`)**
   - Slide 2 of Section 1.3 relies on elliptic-curve scalar point multiplication $s_{i+1} = x(s_i \cdot P)$, $P = e \cdot Q$, Weierstrass equation $y^2 = x^3 - 3x + b$, `NIST P-256`, and `"Forward ECDLP hard"`—**two chapters before Ch 3 defines modular groups, Diffie–Hellman, Elliptic Curves, or ECDLP**.

6. **Unedited Draft Note in Slide UI (`01-foundations-security-definitions/secrecyAndSecurityGames.tsx` · `two-time-pad-crib-dragging`)**
   - `StateTrace` step 4 (L494–495) is labeled `'Drag "the " @ offset 4'` but its `summary` literally contains author scratch text: `'Offset 4 -> "the " ^ (1d 15 04 0c) = 69 7d 61 2c... Wait: check offset 4 on "user=ali": P1[4..7]=" the" (" " at 4, "the" at 5..7)!'` (and then the state row switches to `'the' @ offset 5`).

7. **Unexpanded `DEK` / `KEK` in Chapter 8 (`08-implementation-side-channels-kms/keyManagementAndCryptoAgility.tsx` · `envelope-encryption-kms`)**
   - Both `EnvelopeEncryptionKmsSvg` and the slide prose/callout/CheckQuestion use `DEK` and `KEK` heavily without ever expanding **Data Encryption Key** or **Key Encryption Key** anywhere in the chapter.

---

## P1 High-Impact Improvements

1. **Fix `X3DH` Reveal Ordering & "Triple vs. 4-DH" Confusion (`05-protocols-tls-noise-messaging/asyncE2eeAndMls.tsx` · `x3dh-asynchronous-prekey-bundle`)**
   - `X3DH` appears in the title, `takeaway`, and top cards before `<Fragment index={1}>` expands *Extended Triple Diffie–Hellman*, and never explains why a protocol named "Triple" computes **4** DH outputs ($\text{DH}_1..\text{DH}_4$: 3DH when One-Time PreKeys are exhausted, extended with $\text{DH}_4$ when `OPK_B` is present).
   - Also expand **`HPKE`** (*Hybrid Public Key Encryption*, RFC 9180) in `mls-treekem-group-scaling`, as it is used 5 times without definition.

2. **Expand PQC Signature & PKI Acronyms on Slide Canvases (`06-*/pqcSignaturesAndHybridRollout.tsx`, `04-*/pkiAndCertificateTransparency.tsx`)**
   - `ml-dsa-vs-slh-dsa`: Expand `ML-DSA`, `SLH-DSA`, `Module-SIS` (Short Integer Solution—and give 1-line intuition alongside LWE), `WOTS+`, `FORS`, `XMSS/LMS`, and add a 1-sentence intuition for *Fiat–Shamir with Aborts* before the $\ell_\infty$ norm formula.
   - `x509-trust-chains-caa-acme` & `revocation-failures-diginotar` & `certificate-transparency-merkle-scts`: Expand `CN` (Common Name), `EKU` (Extended Key Usage), `AIA` (Authority Information Access), `CAA` (Certification Authority Authorization), `ACME`, `OCSP`, `SNI`, and briefly explain what a CT **precertificate poison extension** does (prevents TLS clients from accepting a precertificate as a final cert).

3. **De-Crowding Dense Slides (`03-*/rsaAndDiffieHellman.tsx`, `07-*/zkpProofSystems.tsx`)**
   - `textbook-rsa-bleichenbacher-oaep` packs 4 Textbook RSA attacks + 4-line OAEP Feistel equations + a 17-line `CodeWalkthrough` into one frame; split the CLI `CodeWalkthrough` or move MGF1/OAEP expansion (`Optimal Asymmetric Encryption Padding`, `Mask Generation Function 1`) onto a dedicated mechanism/internals beat.
   - Split `arithmetization-r1cs-plonkish` (separate first-principles R1CS/Plonkish intuition from the Python R1CS walkthrough) and `pcs-kzg-vs-fri-landscape` (dedicate a clean conceptual slide to *Polynomial Commitments: KZG vs. FRI* before the 4-column `ZkpTaxonomySvg` + `MetricChart` comparison).

4. **Close Remaining Chapter 2–5 Terminology & Prerequisite Minor Leaks**
   - **Ch 2 (`hashesMacsAndAead.tsx`):** Briefly gloss `CBC` (Cipher Block Chaining) before `aead-composition-and-padding-oracle` and expand `INT-CTXT` (*Integrity of Ciphertext*) and `XOF` (*Extendable-Output Function*). In `kdfsAndPasswordHashing.tsx` (`hkdf-extract-and-expand`), soften the forward reference `"An X25519 or finite-field Diffie–Hellman shared secret"` to `"key-exchange shared secrets (Ch 3)"`.
   - **Ch 3 (`rsaAndDiffieHellman.tsx`):** Expand `CRT` (*Chinese Remainder Theorem*) on `rsa-crt-and-bellcore-fault` (currently only expanded 4 slides later on `small-subgroup-and-rfc7919`), and expand `GNFS` (*General Number Field Sieve*) & `FFDHE` on `dh-cdh-ddh-and-index-calculus` (currently only expanded in the `CheckQuestion` explanation).
   - **Ch 4 (`signaturesSchnorrEcdsa.tsx`):** Briefly define *sigma ($\Sigma$) protocol* (3-move Commit → Challenge → Response) on `schnorr-sigma-to-fiat-shamir`, expand `ZIP-215` in slide text on `ed25519-rfc8032-zip215`, and gloss `LLL/BKZ` as lattice basis reduction on `ecdsa-anatomy-derivation`.
   - **Ch 5 (`tlsAndNoiseProtocols.tsx`):** Expand `PSK` (*Pre-Shared Key*) on `tls13-three-stage-hkdf-schedule` and `STEK` (*Session Ticket Encryption Key*) on `tls13-downgrade-0rtt-cli` (instead of only in the `CheckQuestion`).
   - **Ch 8 (`index.ts`):** Add `crypto-02-hashes-aead` and `crypto-03-public-key-ecc` to `cryptoModule08SideChannelsKms.prerequisites` to match Section 8.2's explicit dependencies.

---

## P2 Polish

1. **Resolve FHE Overhead Number Mismatch (`07-*/mpcAndFhe.tsx`):** `MetricChart` on `fhe-overhead-reality-check` displays `~10 ms (10⁷×)` while the slide `takeaway` and `CheckQuestion` state `10⁴×–10⁶×`; align the baseline unit (e.g., 1 ns ALU vs. 1 µs–10 ms FHE gate) so the orders of magnitude match.
2. **Minor Unexpanded Terms in Otherwise Strong Slides:**
   - Ch 1: `DRBG` (Deterministic Random Bit Generator) and `LCG` on `hardware-entropy-and-getrandom`; unary `1^λ` notation gloss on `ppt-adversary-negligible`; `GF(2^8)` / `MDS` in `AesRoundSvg`.
   - Ch 2: `SIV` (Synthetic IV) on `aes-gcm-forbidden-attack-derivation`; `PHC` (Password Hashing Competition) in `CLI_INSPECT_CODE`.
   - Ch 5: `TAI64N` on `wireguard-noise-ikpsk2`.
   - Ch 6: `BLS` on `shor-vs-grover-asymmetry` (never covered in Ch 4); `CVP` (*Closest Vector Problem*) on `harvest-now-decrypt-later`; `KAT` in `notes`.
   - Ch 7: `SPDZ` pronunciation/origin and `GG20`/`CGGMP` gloss on `spdz-and-threshold-signing`; `RNS` in `notes`.
   - Ch 8: `SMT` (Simultaneous Multithreading) and `PHI` folding gloss on `ct-masks-and-compiler-traps`; `TRR` on `fault-injection-rowhammer-crt`; `mTLS`/`SPIRE` on `memory-zeroization-and-crypto-agility`.
3. **Deduplicate Bellcore CRT-RSA Walkthrough (`03-*/rsaAndDiffieHellman.tsx` vs `08-*/sideChannelsAndConstantTime.tsx`):** Ch 8's `fault-injection-rowhammer-crt` repeats Ch 3's 4-step `Derivation` almost verbatim; condensing the Ch 3 recap to 1 box and devoting the Ch 8 `Derivation` to **Rowhammer bit-flips breaking deterministic EdDSA/RFC 6979 signatures** would sharpen Ch 8's unique systems value.

---

## Persona 3 — University Professor & Instructional / Slide Designer

# Persona 3 Audit — Cryptography (`src/content/crypto/01-*` through `08-*`)

**Grade: `A-`**

The Cryptography curriculum is pedagogically strong: all 8 bespoke interactive labs enforce strict **Step-0 Predict–Observe–Explain (POE)** workflows powered by real cryptographic math (`GF(2¹²⁸)`, `secp256k1`, SHA-256, `F₁₀₉₃` Montgomery ladders, X25519 + HMAC-SHA256 ratchets, `F₉₇` R1CS, `F₂₅₇` Shamir, and Welch *t*-tests) and honor `useSlidePlayback().reducedMotion`. All 25 `<CheckQuestion>` diagnostics avoid length-giveaway bias (`0.97–1.09` option-length ratio). However, one chapter reverses the `Interactive Lab -> CheckQuestion` flow, three custom SVGs overflow their container rects, and several `250–327`-word text-card slides/streaks exceed comfortable `1440×900` cognitive load.

---

## Top Strengths

1. **Best-in-Class Step-0 POE Interactive Labs (8/8):** Every `labs/*.tsx` initializes `step = 0`, locks a hypothesis prompt before Steps 1–3 reveal mechanics, and guards GSAP transitions with `useSlidePlayback().reducedMotion`:
   - `OtpAndIndCpaLab.tsx`, `NonceReuseAndAeadLab.tsx`, `EccKeyExchangeLab.tsx`, `EcdsaNonceAndPkiLab.tsx`, `DoubleRatchetKeyLab.tsx`, `PqcHandshakeBudgetLab.tsx`, `ZkProofAndMpcLab.tsx`, `ConstantTimeLeakLab.tsx`.
2. **Exceptional `<CheckQuestion>` Calibration (25/25):** Every single `<CheckQuestion>` across all 8 chapters maintains near-identical option character lengths (`ratio = 0.97–1.09`) and tests misconception transfer strictly from prior slides rather than trivial recall.
3. **High Visual Primitive Diversity:** Strong rotation across `Derivation` (16 proofs), `CodeWalkthrough`, `SequenceDiagram`, `StateTrace`, `BitField`, `MetricChart`, and 17 standardized `viewBox="0 0 840 <H>"` theme-aware SVGs (`role="img"` + `aria-label`).
4. **Spiral `Concept → Mechanism → Internals → Lab → Check` Ordering (7 of 8 Chapters):** Chapters 1–5, 7, and 8 cleanly build prerequisites before opening each interactive lab and conclude sections with `<CheckQuestion>`.

---

## P0 — Design / SVG / Lab Order Issues (Must Fix)

1. **Reversed Lab & Check Order (+ `SOTA` Before `Mechanism`) in Ch 6 §6.3:**
   - `src/content/crypto/06-post-quantum-cryptography/pqcSignaturesAndHybridRollout.tsx:362–439` — `check-pqc-signatures-hybrid` (`<CheckQuestion>`, line 369) appears **before** `pqc-handshake-budget-lab` (`<PqcHandshakeBudgetLab />`, line 411). Move `pqc-handshake-budget-lab` immediately after `hybrid-tls-mtu-iw10` (line 360) so learners run Step-0 POE exploration *before* the retrieval check.
   - Same file, lines 136–285: `ml-dsa-vs-slh-dsa` (`tag: 'SOTA · Post-Quantum Signatures'`) precedes `pqc-footprint-metric-chart` (`tag: 'Mechanism · Footprint Scaling'`). Reorder or align tags so `Mechanism` precedes `SOTA`.
2. **SVG Text Overflow in `Tls13KeyScheduleSvg` (Ch 5 §5.1):**
   - `src/content/crypto/05-protocols-tls-noise-messaging/tlsAndNoiseProtocols.tsx:86–89` and `117–120` — Both `Derive-Secret(..., "derived", "")` labels (35 monospace chars at `fontSize="9.2"`, ~193 px wide) visibly overflow both sides of their `width="172"` `<rect x="268" ...>` containers. Widen those pills to `width="216"` (`x="246"`) or shorten the label.
3. **SVG Text Overflow in `MontgomeryLadderSvg` (Ch 3 §3.2):**
   - `src/content/crypto/03-public-key-dh-elliptic-curves/modernCurvesAndX25519.tsx:166–172` — The 103-character subtitle `Full ~125.5-bit security against Pollard rho (order ℓ ≈ 2²⁵² + 27742317777372353535851937790883648493)` (~474 px at `fontSize="9.3"`) overflows its `width="424"` `<rect x="240" y="264">`. Abbreviate to `order ℓ ≈ 2²⁵² + 2.77×10³⁷` inside the SVG and keep the exact prime in `notes`.
4. **SVG Text Overflow in `FheNoiseTrajectorySvg` (Ch 7 §7.3):**
   - `src/content/crypto/07-zero-knowledge-mpc-fhe/mpcAndFhe.tsx:76–80` — `4. Mul #2 (near limit)` (22 monospace chars at `fontSize="10.2"`, ~134 px wide) overflows its `width="126"` `<rect x="490" y="92">`. Widen the box to `width="144"` (shifting `Branch A` slightly right) or shorten to `4. Mul #2 (limit)`.

---

## P1 — Slide Pacing, Cognitive Load & Pedagogy Improvements

1. **Overcrowded `250–327`-Word Text-Card Slides & Consecutive Card-Grid Streaks:**
   - **Ch 5 §5.1 (`tlsAndNoiseProtocols.tsx:191`, `ake-goals-and-tls12-demise`):** ~327 canvas words across a `lab-grid-3` + `lab-grid-2` + `Callout` (`fragments: 2`). Split "AKE Goals (FS vs. PCS)" from "Why TLS 1.2 RSA/CBC Died" or replace the two bulleted `lab-grid-2` cards with a crisp comparison matrix / timeline visual.
   - **Ch 3 §3.3 (`modernCurvesAndX25519.tsx:367`, `invalid-curve-and-twist-attacks`, ~315 words; and `:524`, `shor-quantum-horizon`, ~294 words):** Both are dense `lab-grid-2` text-only slides (`fragments: 1`). Add a small geometric SVG contrasting Weierstrass invalid curves $b' \neq b$ vs. Curve25519 twist $E^t$ on `invalid-curve-and-twist-attacks`, and tighten prose on `shor-quantum-horizon`.
   - **Ch 4 §4.3 (`pkiAndCertificateTransparency.tsx:205–372`):** Consecutive text-only streak of `x509-trust-chains-caa-acme` (`lab-grid-3` + `lab-grid-2` + `Callout`, ~251 words) immediately followed by `revocation-failures-diginotar` (`lab-grid-3` + `panel-box` + `Callout`, ~288 words) before any diagram appears. Convert `x509-trust-chains-caa-acme` into an SVG trust-chain/CAA/ACME flow diagram.
   - **Ch 6 §6.1 (`quantumThreatAndMlKem.tsx:202–377`):** Consecutive text-only `lab-grid-2` streak (`shor-vs-grover-asymmetry` ~270 words → `harvest-now-decrypt-later` ~267 words), plus `ml-dsa-vs-slh-dsa` (`pqcSignaturesAndHybridRollout.tsx:136`, ~262 words). Add a timeline visual for HNDL exposure windows in §6.1.
   - **Ch 8 §8.2 (`sideChannelsAndConstantTime.tsx:638–790`):** Consecutive text-only `lab-grid-2` streak (`lucky13-and-padding-oracles` ~242 words → `heartbleed-cve-2014-0160` ~260 words). Replace Heartbleed's prose box with a `<BitField>` or SVG showing the 3-byte payload vs. `payload_length = 65535` heap over-read, and add a 64-byte SHA-256 block-boundary graphic to Lucky 13.
2. **Missing Explicit `revealAllByDefault={false}` on Two `Derivation` Instances:**
   - `src/content/crypto/08-implementation-side-channels-kms/sideChannelsAndConstantTime.tsx:815` (`Bellcore Fault Attack on CRT-RSA`) and `:931` (`dudect Statistical Constant-Time Test`) omit `revealAllByDefault={false}` (the other 14 `Derivation` usages in Ch 1–7 specify it explicitly; `src/primitives/Derivation.tsx:14` defaults to `false`, so runtime behavior is intact, but explicitness should match the rest of the deck).
3. **Unfragmented Multi-Card Slides (`fragments: 0`):**
   - `src/content/crypto/02-hashes-macs-aead-kdfs/hashesMacsAndAead.tsx:677` (`hmac-and-poly1305`, ~216 words across two dense formula-heavy cards) displays both HMAC and Poly1305 simultaneously with `fragments: 0`. Wrap the Poly1305 panel in `<Fragment index={1}>`.

---

## P2 — Polish

1. **Tight Horizontal Padding in Two Additional SVGs:**
   - `src/content/crypto/02-hashes-macs-aead-kdfs/hashesMacsAndAead.tsx:157–164` (`KeccakSpongeSvg`): `rate r (1088b) → squeeze` and `capacity c (512b) HIDDEN` (24 monospace chars, ~144 px) sit flush against the `width="144"` `<rect x="388">`. Widen to `width="164"` (shifting the final digest box slightly right) for breathing room.
   - `src/content/crypto/04-signatures-pki-transparency/signaturesSchnorrEcdsa.tsx:87`: `Check R'.x ≡ r (mod n); signature (r, n − s) is also valid (malleable!)` (73 chars) is very tight inside `width="360"` (`fontSize="9.6"`). Trim to `Check R'.x ≡ r (mod n); note (r, n − s) is also valid!`.
2. **`useGSAP` `reducedMotion` Dependency Consistency in 4 Labs:**
   - `EccKeyExchangeLab.tsx:314`, `PqcHandshakeBudgetLab.tsx:190`, `ZkProofAndMpcLab.tsx:206`, and `ConstantTimeLeakLab.tsx:199` check `if (reducedMotion)` inside `useGSAP` but omit `reducedMotion` from the `dependencies` array (unlike `OtpAndIndCpaLab`, `NonceReuseAndAeadLab`, `EcdsaNonceAndPkiLab`, and `DoubleRatchetKeyLab`). Add `reducedMotion` to `dependencies`.
3. **Step-0 Label Consistency in `NonceReuseAndAeadLab`:**
   - `src/content/crypto/02-hashes-macs-aead-kdfs/labs/NonceReuseAndAeadLab.tsx:201–206` labels `step = 0..3` as `'1. Inspect & Predict' .. '4. Forge & Verify'`, whereas the other 7 labs label Step 0 explicitly (`'0. Predict'` / `'Step 0 · Predict'`). Align to `0-based` Step-0 labeling.
4. **Slightly Balance `<CheckQuestion>` `correctId` Distribution:**
   - Current distribution across 25 checks: `a: 4`, `b: 7`, `c: 6`, `d: 8`. Shifting 1–2 `d` answers to `a` (e.g., `6/7/6/6`) yields a near-uniform distribution.

---

## Persona 4 — Production Crypto Systems Practitioner

# Persona 4 Audit — Cryptography (Production Cryptography & Cloud KMS Systems Engineer)

**Grade:** **A-**

The Cryptography track bridges formal security definitions (`IND-CPA`, `IND-CCA2`, `EUF-CMA`, `INT-CTXT`, Simulation/Extraction) into production crypto engineering unusually well—pairing exact byte layouts, authentic CLI commands (`openssl 3.x`, `step`, `age`, `testssl.sh`), real hardware instructions (`aesenc`, `pclmulqdq`), and deep postmortems of canonical failures (`Dual_EC_DRBG`, `CVE-2008-0166`, Vaudenay/POODLE, Bellcore RSA-CRT, Sony PS3/Android `SecureRandom`, DigiNotar, TLS 1.3 0-RTT replay, `KyberSlash`, Frozen Heart, Lucky 13, and Heartbleed `CVE-2014-0160`).

It misses an **A / A+** due to a subtle **constant-time C barrier-placement bug and `CRYPTO_memcmp` return-polarity inversion** in Ch 8, an inaccurate `<strings.h>` header for `explicit_bzero`, and a handful of Cloud KMS / FIPS 140-3 operational gaps.

---

## Top Strengths

1. **Incident & CVE Postmortem Rigor (Ch 1–8):** Every flagship cryptographic collapse is traced to its exact root mechanism rather than namedropped:
   - `Dual_EC_DRBG` trapdoor `P = eQ` and 240-bit truncation leaving `2^16` recovery (`01-foundations-security-definitions/entropyAndRandomness.tsx#dual-ec-drbg-kleptography`).
   - Debian `CVE-2008-0166` deleted `MD_Update(&m, buf, j)` in `ssleay_rand_add()` collapsing keys to 15-bit `PID_MAX_LIMIT` (`entropyAndRandomness.tsx#debian-openssl-and-cli`).
   - Vaudenay/POODLE (`CVE-2014-3566`) and Joux's `GF(2^128)` Forbidden Attack with live Frobenius `Y^(2^127)` root recovery (`02-hashes-macs-aead-kdfs/hashesMacsAndAead.tsx`, `NonceReuseAndAeadLab.tsx`).
   - Bellcore CRT-RSA `gcd((s')^e - m mod N, N)` (`03-.../rsaAndDiffieHellman.tsx` & `08-.../sideChannelsAndConstantTime.tsx`).
   - Sony PS3 ECDSA / Android `SecureRandom` / Minerva + RFC 6979 & hedged signing (`04-.../signaturesSchnorrEcdsa.tsx`).
   - DigiNotar (2011) + OCSP soft-fail + RFC 9162 CT `0x00`/`0x01` Merkle proofs (`04-.../pkiAndCertificateTransparency.tsx`).
   - TLS 1.3 0-RTT anycast replay race & RFC 8470 `425 Too Early` (`05-.../tlsAndNoiseProtocols.tsx`).
   - `KyberSlash` (`/ 3329` hardware `DIV` leak -> Barrett `* 80635 >> 28`, matching FIPS 203 `Compress_1`), Frozen Heart weak Fiat–Shamir, Lucky 13 (13 B header + 64 B SHA block cliff), and Heartbleed `CVE-2014-0160` (`06`, `07`, `08`).
2. **Verified Modern CLI & Tooling Coverage:** Verified against OpenSSL 3.6.2: `openssl rand`, `openssl dgst -mac HMAC -macopt hexkey:...`, `openssl kdf ... HKDF`, `openssl pkeyutl -pkeyopt rsa_padding_mode:oaep`, `openssl genpkey -algorithm X25519`, `openssl s_client -tls1_3 -early_data`, `openssl s_client -groups X25519MLKEM768`, `age -p -o`, `step certificate inspect --bundle`, and `testssl.sh --protocols --pfs --server-defaults` are all authentic.
3. **Post-Quantum Transport & Lattice Realism (Ch 6):** Quantitative wire budgets for `ML-KEM-768` (`1,184 B` pk / `1,088 B` ct), `ML-DSA-65` (`1,952 B` pk / `3,309 B` sig), `SLH-DSA-128s`, and `X25519MLKEM768` (`1,524 B` `ClientHello` crossing `1,460 B` TCP MSS while server flight stays well inside `14,600 B` TCP IW10, contrasting `+1 RTT` stalls under full `ML-DSA-65` chains).

---

## P0 Practitioner / CLI / Code Errors

### 1. Compiler Barrier Placed *After* Arithmetic Masking + `CRYPTO_memcmp` Return Polarity Trap
- **File:** `src/content/crypto/08-implementation-side-channels-kms/sideChannelsAndConstantTime.tsx` (`ct-masks-and-compiler-traps`, lines `20–35` and `486–498`)
- **Defect A (Barrier Placement):**
  ```c
  uint32_t is_zero = ct_barrier_u32((uint32_t)((int32_t)(diff - 1) >> 31));
  ```
  `ct_barrier_u32(...)` wraps the **output** after `(int32_t)(diff - 1) >> 31` has already been evaluated. Because LLVM knows `diff` is `0..255`, it can fold `(diff - 1) >> 31` into a `cmp`/`cmov`/branch *before* hitting the `__asm__ volatile` barrier. Production implementations (OpenSSL `value_barrier`, BoringSSL `constant_time_is_zero_w`) pass `diff` through the barrier **before** subtraction/shifting (and again if needed).
- **Defect B (Polarity vs `CRYPTO_memcmp`):** Line `20` labels `ct_mac_eq` as `OpenSSL CRYPTO_memcmp-style`, yet line `34` returns `1` on equality and `0` on inequality—the **exact opposite** of `CRYPTO_memcmp()` / `memcmp()`, which return `0` on match and non-zero on mismatch. An engineer porting `if (ct_mac_eq(...) == 0)` invertedly accepts forged MACs.

### 2. Inverted Bit-Twiddling Polarity & Wrong Line Reference in Constant-Time Notes
- **File:** `src/content/crypto/08-implementation-side-channels-kms/sideChannelsAndConstantTime.tsx` (lines `534–538`)
- **Defect:**
  - Notes cite `"line 21"` for `(int32_t)(diff - 1) >> 31`, which is actually a comment; the statement is on **line 22** of `CT_COMPARISON_CODE`.
  - Notes claim `uint32_t eq = ((diff - 1U) >> 31) & 1U; ... or folded via (diff | -diff) >> 31 using unsigned negation 0U - diff`. In C, `(diff | (0U - diff)) >> 31` evaluates to **`0` when `diff == 0` and `1` when `diff != 0`** (`is_nonzero`), the opposite of `eq` (`1` when `diff == 0`). Canonical unsigned `is_zero` is `((~diff & (diff - 1U)) >> 31) & 1U` (or `1U ^ ((diff | (0U - diff)) >> 31)`).

### 3. Wrong Header (`<strings.h>`) for `explicit_bzero` on Linux/glibc
- **File:** `src/content/crypto/08-implementation-side-channels-kms/keyManagementAndCryptoAgility.tsx` (`ZEROIZE_CODE`, line `14`)
- **Defect:** `#include <strings.h>` is shown for `explicit_bzero(secret_key, sizeof(secret_key))`. On Linux glibc (`>= 2.25`) and OpenBSD/FreeBSD, `explicit_bzero` is declared in **`<string.h>`** (under `_DEFAULT_SOURCE` on glibc), whereas `<strings.h>` declares legacy `bzero`. Compiling with `-Wall -Werror` on Linux fails or emits implicit-declaration warnings.

---

## P1 Improvements (High-Value Production Bridges)

1. **Cloud KMS Envelope Encryption Gaps (`08-.../keyManagementAndCryptoAgility.tsx#envelope-encryption-kms`, lines `271–309`):**
   - **KMS `EncryptionContext` / Wrap AAD:** Notes mention AAD on the *local* `AES-256-GCM` payload (`tenant_id || object_path`), but omit binding `EncryptionContext` (AWS KMS) / `additionalAuthenticatedData` (GCP KMS) on the **`GenerateDataKey` / `Decrypt` KEK unwrap RPC itself**—which enforces IAM-level confused-deputy protection inside KMS even before the host sees a plaintext DEK.
   - **Distributed Nonce Uniqueness Under DEK Caching + Key Commitment:** Line `291` recommends KMS Data Key Caching (`< 2^32` random nonces), but does not explain how stateless multi-pod fleets avoid `96-bit` AES-GCM nonce collisions across pods sharing a cached DEK (e.g., AWS Encryption SDK v2 deriving a per-message subkey via `HKDF(DEK, rand_256_salt)` with **key commitment** to defeat invisible-salamander multi-key decryptions, or using `XChaCha20-Poly1305` / `AES-GCM-SIV`).
   - **KMS Control-Plane Rate Limits & Latency Cliffs:** Add concrete numbers (~5–15 ms RPC latency, AWS KMS 5,500–50,000 RPS per-account/region burst limits) explaining *why* per-row `kms:Decrypt` melts down under traffic spikes.
2. **PKCS#11 Call Sequence & FIPS 140-3 Algorithm Boundaries (`08-.../keyManagementAndCryptoAgility.tsx#hsm-fips-140-3-pkcs11`, lines `354–390`):**
   - Line `365` writes `C_Sign(session, key_handle, digest)` (a 3-arg pseudocode call). In real PKCS#11, `C_SignInit(session, &mech, key_handle)` must precede 5-arg `C_Sign(session, in, inLen, sig, &sigLen)`. Mark as pseudocode or show `C_SignInit` + `C_Sign`.
   - Add an explicit **FIPS 140-3 Boundary Warning**: `ChaCha20-Poly1305`, `BLAKE2s`/`BLAKE3`, and `Argon2id` are **not FIPS-approved** algorithms (forcing AES-GCM, SHA-2/SHA-3, PBKDF2, and FIPS 186-5 Ed25519/ECDSA in FedRAMP/FIPS-enforced HSMs and OS crypto policies).
3. **Register/Spill Residue & Core-Dump Protection in Zeroization (`08-.../keyManagementAndCryptoAgility.tsx#memory-zeroization-and-crypto-agility`, lines `403–450`):**
   - Note explicitly that `explicit_bzero` / `ZeroizeOnDrop` only wipes the addressed memory buffer—not **CPU register copies, compiler stack spills, or swap/core dumps** (requiring `mlock()` + `MADV_DONTDUMP` / `prctl(PR_SET_DUMPABLE, 0)` in high-assurance daemons).
4. **OpenSSH Hybrid PQC KEX Omission (`06-.../pqcSignaturesAndHybridRollout.tsx`):**
   - `curriculum/cryptography.md` (line `84`) lists `hybrid X25519MLKEM768 in TLS 1.3 & SSH`, yet Ch 6 only covers TLS 1.3. Add a brief production callout/CLI snippet for OpenSSH hybrid PQ KEX (`sntrup761x25519-sha512` / `mlkem768x25519-sha256` and `ssh -Q kex` / `KexAlgorithms`).

---

## P2 Polish

1. **`2^28 / 3329` Arithmetic Typo (`06-.../quantumThreatAndMlKem.tsx`, line `674`):** Reads `2^{28} / 3329 ≈ 80635.148`; exact value is **`80635.463`**. Also worth noting in `KYBERSLASH_CODE` (lines `19, 31–35`) why `80635` matches FIPS 203 `Compress_1` (`round(2t/3329)`) at `t = 832` (`0`), whereas integer `((t << 1) + 1665) / 3329` gave `1` at `t = 832`.
2. **`X25519MLKEM768` Combiner Secret Order (`06-.../pqcSignaturesAndHybridRollout.tsx`, line `317`):** `draft-ietf-tls-ecdhe-mlkem` concatenates `K_{ML-KEM} || K_{X25519}` (ML-KEM first, matching wire share order), rather than `K_{X25519} || K_{ML-KEM}`.
3. **Redundant `openssl x509 -text ... -ext` Output (`04-.../pkiAndCertificateTransparency.tsx`, lines `16–17`):** Passing both `-text` and `-ext` prints the filtered X.509 extensions twice; `-noout -ext ...` alone is cleaner when only inspecting specific extensions.
4. **Minor Code-Snippet Completeness & Naming Polish:**
   - `03-.../modernCurvesAndX25519.tsx` (`X25519_LADDER_C`, lines `14, 40`): `z2_inv` is used without declaration (`fe z2_inv;`), and `i < 4` (4×64-bit limbs) differs from slide prose mentioning 5×51-bit limbs (line `239`).
   - `04-.../signaturesSchnorrEcdsa.tsx` (`ED25519_CODE`, lines `24–26`): `pk_pt` is referenced without `pk_pt = decode_pt(pk)`.
   - `02-.../hashesMacsAndAead.tsx` (line `696`): clarify `B = 64 B (for SHA-256; 128 B for SHA-512)`.
   - `01-.../secrecyAndSecurityGames.tsx` (line `495`): remove conversational draft phrasing (`"Wait: check offset 4 on 'user=ali':..."`) in the `StateTrace` step summary.
   - `curriculum/cryptography.md` (line `49`): promises `+ openssl CLI comparison` in `NonceReuseAndAeadLab`, whereas `NonceReuseAndAeadLab.tsx` has no OpenSSL CLI panel (covered instead in Ch 2.3 `cli-inspection-openssl-age`). Either add a compact CLI comparison note to the lab or align the curriculum line.

