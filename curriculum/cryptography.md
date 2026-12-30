# Curriculum: Cryptography

> **Area:** 08 · Security and Privacy · **Track:** Foundations through Block Modes/XTS/MRAE, Hashes/AEAD/KDFs, ECC/PKI, TLS/Noise/Signal, OPAQUE/HPKE/OHTTP/Formal Verification, Post-Quantum, Zero-Knowledge Proofs, MPC/Threshold/PIR/ORAM, Fully Homomorphic Encryption, and Side-Channel Engineering  
> **Audience:** Graduate students & Staff/Principal Engineers  
> **Format:** 12 Chapters · 12 Bespoke Interactive Labs · Slide Mode (progressive 4-altitude reveal) & Reference Mode

---

## Pedagogical Arc & Prerequisite DAG

Each chapter advances cleanly through four altitudes:
1. **Concept** — Mental model, security game, and what breaks when assumptions fail.
2. **Mechanism** — Exact algebraic/bitwise constructions, reductions, and byte layouts.
3. **Internals** — Production standards (NIST FIPS / IETF RFCs), constant-time C/Rust/x86-64/AES-NI/SHA-NI execution, and CLI inspection (`openssl`, `cryptsetup`, `step`, `age`, `proverif`, `tamarin-prover`).
4. **SOTA & Failures** — Misuse-resistant AEAD & wide-block storage (`HCTR2`, `Ascon`, `AEGIS`), `OPAQUE`/`HPKE`/`OHTTP`/formal protocol proofs, post-quantum migration & `MLS` PQ-`HPKE`, `zk-SNARKs`/`STARKs`/`zkVMs`, `MPC`/`FROST`/`PIR`/`ORAM`, `RLWE`/`TFHE` accelerators, hardware root-of-trust, and real catastrophic incidents (Sony PS3 ECDSA, DigiNotar, Dual_EC_DRBG, BEAST, Sweet32, Heartbleed/Padding Oracle, Lucky 13, KyberSlash, Frozen Heart, Under-constrained circuits).

```
Ch 1 Foundations, Security Definitions & Entropy
  └──► Ch 2 Block Cipher Modes, Stream Ciphers, Storage (XTS) & Misuse-Resistant AEAD
         └──► Ch 3 Cryptographic Hashes, MACs, AEAD & KDFs
                ├──► Ch 6 Protocols (TLS 1.3, Noise, Signal Double Ratchet, MLS)
                └──► Ch 4 Public-Key Crypto, DH & Elliptic Curves
                       ├──► Ch 5 Signatures, PKI & Certificate Transparency
                       │      └──► Ch 6 Protocols (TLS 1.3, Noise, Signal Double Ratchet, MLS)
                       │             └──► Ch 7 PAKE (OPAQUE), HPKE, Metadata-Hiding & Formal Verification
                       └──► Ch 8 Post-Quantum Cryptography (FIPS 203 / 204 / 205)
                              ├──► Ch 9 Zero-Knowledge Proofs, Pairings, SNARKs/STARKs & zkVMs
                              ├──► Ch 10 MPC, Threshold Crypto (FROST/CGGMP21), PSI, PIR & Path ORAM
                              └──► Ch 11 Fully Homomorphic Encryption (RLWE, TFHE PBS & Accelerators)
All Chapters (Ch 1–11) ──► Ch 12 Implementation Security, Side Channels & KMS/HSM
```

---

## Chapter Breakdown & Interactive Labs

### Ch 1 · Foundations, Entropy & Security Definitions (`01-foundations-security-definitions`)
- **Prerequisites:** Modular arithmetic, probability distributions, bitwise XOR
- **Topics & Depth:**
  - Kerckhoffs's principle, Shannon perfect secrecy (`|K| >= |M|`) and the One-Time Pad (OTP); why two-time pad XOR reuse leaks plaintext (`C1 ^ C2 = P1 ^ P2`).
  - Computational security: negligible functions, PPT adversaries, semantic security vs **IND-CPA** and **IND-CCA2** security games.
  - Pseudorandom Generators (**PRGs**), Pseudorandom Functions (**PRFs**), and Pseudorandom Permutations (**PRPs**); AES-128/256 as a keyed PRP, SubBytes S-box, ShiftRows, MixColumns, AddRoundKey (NIST FIPS 197), and AES-NI (`aesenc`/`aesenclast`).
  - Entropy sources (`getrandom(2)`, RDSEED/RDRAND, Linux jitter/ChaCha20 DRNG), **Dual_EC_DRBG** backdoor (`P = eQ`), and Debian OpenSSL PRNG entropy collapse (CVE-2008-0166).
- **Lab:** `OtpAndIndCpaLab` — Interactive two-time pad XOR crib-dragging & IND-CPA distinguisher oracle lab.

### Ch 2 · Block Cipher Modes, Stream Ciphers, Storage Encryption (XTS) & Misuse-Resistant AEAD (`11-block-modes-stream-xts-misuse-aead`)
- **Prerequisites:** Ch 1 (PRGs, PRFs, PRPs, AES FIPS 197, OTP two-time pad, IND-CPA/IND-CCA2)
- **Topics & Depth:**
  - Single-block PRP vs. multi-block encryption; `IND-CPA` mode bounds, PRP/PRF Switching Lemma & birthday bound ($2^{n/2}$ on 64-bit **Sweet32** at 32 GiB vs. 128-bit AES at 256 EiB), **Feistel / Luby–Rackoff** 3-round CPA / 4-round CCA SPRP theorems, and nonce-misuse (`DAE`/`MRAE`) adversary models.
  - `ECB` deterministic leakage, `CBC` PKCS#7 padding & Vaudenay padding oracle traps, `CTR` parallel keystream & reuse collapse, and **`ChaCha20`** pure ARX quarter-rounds (RFC 8439) vs. `AES` SPN.
  - **`AES-XTS`** (IEEE 1619 / NIST SP 800-38E) tweakable disk encryption $(K_1, K_2)$, $\text{GF}(2^{128})$ $\alpha^j$ tweaks, ciphertext stealing, and 16-byte block / snapshot-splice malleability.
  - Misuse-resistant & lightweight AEAD: **`AES-GCM-SIV`** (`RFC 8452` 2-pass `POLYVAL`), **`AEGIS-128L`**, **`Ascon`** (`NIST SP 800-232` 2025), wide-block **`HCTR2`** (Linux 6.0+ `fscrypt`), 96-bit random nonce $2^{32}$ rotation sizing, and `cryptsetup`/`openssl` diagnostics.
- **Lab:** `CipherModesMisuseLab` — Step-0 POE lab for ECB repetition & CBC bit-flipping, 64-bit vs. 128-bit Sweet32 birthday collisions, AES-XTS snapshot splicing, and AES-GCM vs. AES-GCM-SIV nonce-misuse containment.

### Ch 3 · Cryptographic Hashes, MACs, AEAD & KDFs (`02-hashes-macs-aead-kdfs`)
- **Prerequisites:** Ch 1–2 (PRFs, PRPs, IND-CPA/IND-CCA, block modes & nonce-misuse models)
- **Topics & Depth:**
  - Collision resistance, second-preimage, and preimage resistance; Birthday bound (`2^(n/2)`), Merkle–Damgård length-extension attacks (SHA-256, NIST FIPS 180-4) vs **SHA-3 / Keccak sponge** capacity `c` (NIST FIPS 202), and BLAKE3 SIMD Merkle trees.
  - MACs (HMAC nested construction RFC 2104, Poly1305 one-time Carter–Wegman evaluation), why **Encrypt-then-MAC** dominates MAC-then-Encrypt (Vaudenay CBC padding oracle & POODLE) and Encrypt-and-MAC.
  - Modern **AEAD**: **AES-GCM** (`GHASH` in `GF(2^128)`, NIST SP 800-38D), forbidden 96-bit nonce reuse leaking the `H` authentication subkey ("Forbidden Attack"), and **ChaCha20-Poly1305** / XChaCha20-Poly1305 (RFC 8439).
  - Key derivation: **HKDF** Extract-and-Expand (RFC 5869) vs password KDFs **Argon2id** (RFC 9106 memory-hard TMTO defense) and scrypt.
- **Lab:** `NonceReuseAndAeadLab` — Step-0 AES-GCM 96-bit nonce reuse `GHASH` key `H` recovery & tag forgery simulator (vs. fresh-nonce GCM and Encrypt-then-MAC HMAC; OpenSSL/`age` CLI inspection is in Section 3.3).

### Ch 4 · Public-Key Cryptography, Diffie–Hellman & Elliptic Curves (`03-public-key-dh-elliptic-curves`)
- **Prerequisites:** Ch 1–3 (computational security, block modes, HKDF)
- **Topics & Depth:**
  - Trapdoor one-way functions: RSA modulus `N = pq`, Euler totient `phi(N)`, CRT-RSA speedup and **Bellcore fault attack** (`gcd`), PKCS#1 v1.5 Bleichenbacher padding oracle vs **RSA-OAEP** (RFC 8017).
  - Diffie–Hellman (`CDH` vs `DDH`), finite-field subgroups, small-subgroup confinement, and RFC 7919 safe primes.
  - Elliptic Curves over `F_p`: Weierstrass chord-and-tangent addition, projective/Jacobian coordinates avoiding field inversions, **Montgomery curves (Curve25519 / X25519, RFC 7748)** and the Montgomery ladder, **Twist curves**, invalid-curve attacks, and cofactor clearing (`[8]P`).
  - Shor's quantum period-finding preview motivating Ch 8.
- **Lab:** `EccKeyExchangeLab` — X25519 Montgomery ladder & invalid-curve / small-subgroup trap interactive trace.

### Ch 5 · Digital Signatures, PKI & Certificate Transparency (`04-signatures-pki-transparency`)
- **Prerequisites:** Ch 3 (hashes), Ch 4 (modular arithmetic & ECC)
- **Topics & Depth:**
  - **EUF-CMA** (Existential Unforgeability under Chosen-Message Attack); Schnorr identification & Fiat–Shamir heuristic; **Ed25519** (RFC 8032 deterministic nonce derivation, Twisted Edwards `ax^2 + y^2 = 1 + dx^2y^2`, cofactor subtlety & ZIP-215 validation).
  - ECDSA nonce sensitivity: how nonce bias or reuse (`k1 = k2`) linearly reveals private key `d` — **Sony PS3 ECDSA collapse (2010)** & Bitcoin Android `SecureRandom` theft; **RFC 6979** deterministic HMAC-DRBG nonces.
  - X.509 certificate chains, trust anchors, CRLs vs OCSP vs OCSP Stapling, CAA DNS records, ACME automation, and **DigiNotar (2011)** Rogue CA breach.
  - **Certificate Transparency (RFC 6962 / RFC 9162):** append-only Merkle trees, Signed Certificate Timestamps (SCTs), gossip/monitoring, and `step` / `openssl` chain inspection.
- **Lab:** `EcdsaNonceAndPkiLab` — ECDSA `k`-reuse key recovery solver + X.509/CT Merkle inclusion & SCT verification trace.

### Ch 6 · Cryptographic Protocols: TLS 1.3, Noise & Signal Double Ratchet (`05-protocols-tls-noise-messaging`)
- **Prerequisites:** Ch 3 (AEAD, HKDF), Ch 4 (X25519), Ch 5 (Ed25519, PKI)
- **Topics & Depth:**
  - Authenticated Key Exchange (AKE): forward secrecy (FS), post-compromise security (PCS), downgrade resistance, and key confirmation.
  - **TLS 1.3 (RFC 8446):** 1-RTT handshake, removal of RSA key transport & CBC/RC4, 3-stage HKDF key schedule (`early`, `handshake`, `application` traffic secrets), `Transcript-Hash`, downgrade sentinel in `ServerHello.random`, and **0-RTT anti-replay hazards**.
  - **Noise Protocol Framework:** static/ephemeral handshake patterns (`Noise_IK`, `Noise_XX` in WireGuard), cookie DoS mitigation, and 512-byte fixed state clarity.
  - **Signal Double Ratchet & X3DH:** symmetric KDF chain + Diffie–Hellman ratchet ping-pong giving both FS and PCS; multi-party group scaling via **MLS TreeKEM (RFC 9420)**.
- **Lab:** `DoubleRatchetKeyLab` — Signal Double Ratchet DH + symmetric chain step simulator showing forward secrecy & post-compromise healing after state leak.

### Ch 7 · PAKE (OPAQUE), HPKE, Metadata-Hiding Protocols & Formal Verification (`12-pake-hpke-metadata-formal-protocols`)
- **Prerequisites:** Ch 3–6 (HKDF, Argon2id, AEAD, Curve25519, Ed25519, TLS 1.3, MLS TreeKEM)
- **Topics & Depth:**
  - Password auth & metadata leakage beyond TLS transport confidentiality; balanced PAKE vs. **Augmented PAKE (`aPAKE`)** & **`OPRF` (`2HashDH`)**; **Dolev–Yao** symbolic vs. **Bellare–Rogaway / Universal Composability (`UC`)** computational models.
  - **`OPAQUE` (`RFC 9807`)** registration & 3-message AKE (`OPRF + Argon2id + Credential Envelope + 3DH`), **`HPKE` (`RFC 9180`)** `DHKEM + HKDF + AEAD` (`Base`, `PSK`, `Auth`, `AuthPSK`), and deterministic `nonce = base_nonce ^ seq`.
  - Metadata hiding: **Oblivious HTTP (`OHTTP` `RFC 9458`)** Relay–Gateway trust split over `BHTTP`, low-latency **Tor Onion Routing** vs. high-latency **Sphinx Mixnets** against Global Passive Adversaries (`GPA`).
  - Automated symbolic provers (**`ProVerif`** Horn clauses vs. **`Tamarin`** multiset rewriting); **reflection**, **Unknown Key-Share (`UKS`)**, downgrade, and `OPRF` state-leak audits; 2024–2026 **`MLS` (`RFC 9420`) TreeKEM + PQ `HPKE`** (`X-Wing` / `ML-KEM`) compositions.
- **Lab:** `PakeHpkeVerifyLab` — Step-0 POE lab for exact $\mathbb{Z}_{47}^*$ OPRF blinding & unblinding, RFC 9180 HPKE mode/context binding, OHTTP vs. Tor vs. Mixnet metadata matrix, and Dolev–Yao reflection/UKS trace audits.

### Ch 8 · Post-Quantum Cryptography (PQC) & Hybrid Migration (`06-post-quantum-cryptography`)
- **Prerequisites:** Ch 4 (KEMs/Signatures), Ch 6 (TLS 1.3 key schedule), Ch 7 (PQ-HPKE & MLS)
- **Topics & Depth:**
  - Threat model: Shor's algorithm (polynomial break of RSA/DH/ECDH/ECDSA), Grover's algorithm (quadratic `O(2^(n/2))` search -> AES-256 & SHA-256/SHA-384 safety), and **Harvest Now, Decrypt Later (HNDL)**.
  - Lattice hard problems: Shortest Vector Problem (SVP), **Learning With Errors (LWE)** and Module-LWE (`As + e mod q`); Fujisaki–Okamoto (FO) transform turning CPA PKE into IND-CCA2 KEM.
  - **NIST FIPS 203 (ML-KEM / Kyber):** NTT polynomial multiplication in `Z_3329[X]/(X^256+1)`, ciphertext sizes (1,088 B at ML-KEM-768), and **KyberSlash** timing leak in division/decoding.
  - **NIST FIPS 204 (ML-DSA / Dilithium)** Fiat–Shamir with Aborts vs **NIST FIPS 205 (SLH-DSA / SPHINCS+)** stateless hash-based signatures; hybrid **X25519MLKEM768** in TLS 1.3 & SSH and certificate/MTU inflation budgets.
- **Lab:** `PqcHandshakeBudgetLab` — Interactive TLS 1.3 hybrid `X25519MLKEM768` + `ML-DSA-65` wire-size, TCP IW10 fragmentation, and lattice error budget explorer.

### Ch 9 · Zero-Knowledge Proofs: Pairings, Arithmetization, SNARKs, STARKs & zkVMs (`09-zero-knowledge-proofs-snarks-zkvms`)
- **Prerequisites:** Ch 3 (hashes, ROM), Ch 4 (modular arithmetic & ECC), Ch 5 (Schnorr & Merkle trees), Ch 8 (NTT intuition)
- **Topics & Depth:**
  - Interactive proofs (`IP`) & Schnorr sigma protocols; Completeness, Soundness, **Knowledge Soundness (Extractor)** & **Zero-Knowledge (Simulator)**; Fiat–Shamir heuristic.
  - **Bilinear Pairings** ($e: \mathbb{G}_1 \times \mathbb{G}_2 \to \mathbb{G}_T$, bilinearity, non-degeneracy, `BLS12-381`, `BN254`, closing the Ch 4 prerequisite gap).
  - **Arithmetization** (`R1CS` + `QAP`, **`Plonkish`** custom gates & **Lookups `Plookup`/`LogUp`/`Lasso`**, **`AIR`** execution traces) + **Polynomial Commitment Schemes** (`KZG` constant-size pairings vs. `IPA`/`Bulletproofs` vs. `FRI` Reed–Solomon proximity, plus **Sumcheck & `GKR`**).
  - **`Nova`/`HyperNova` folding/IVC** vs. monolithic proving RAM cliffs, Fiat–Shamir **Frozen Heart** missing-transcript soundness bugs, and **under-constrained circuit bugs** (`<--` vs. `<==`, missing `x * (x - 1) === 0`, `Picus`/`Ecne` formal checks).
  - 2024–2026 SOTA: **RISC-V `zkVMs` (`SP1`, `RISC Zero`, `Jolt`)** with offline memory checking & precompiles, `zkTLS` (`DECO`/`TLSNotary`), `zkEmail`, GPU/RAM vs. Ethereum L1 verifier gas sizing, and KZG Powers-of-Tau ceremonies (`1-of-N`).
- **Lab:** `ZkpArithmetizationAndPcsLab` — Step-0 POE lab for R1CS gates, under-constrained Boolean exploits (`b*(b-1)=0`), Frozen Heart transcript forgery, and `KZG`/`IPA`/`FRI` scaling.

### Ch 10 · Multi-Party Computation, Threshold Cryptography, PSI & Private Retrieval (`10-mpc-threshold-psi-pir-oram`)
- **Prerequisites:** Ch 1–5 (IND-CPA/UC intuition, OTs/PRFs, ECC & Schnorr/ECDSA), Ch 7 (OPRF & UC formal models), Ch 8 (RLWE for PIR), Ch 9 (ZKP range proofs & Pedersen commitments)
- **Topics & Depth:**
  - Secret sharing & two-party privacy intuition without a trusted dealer; **Shamir `(t, n)`** Lagrange interpolation, **Feldman & Pedersen `VSS`**, Distributed Key Generation (`DKG`), and **Semi-Honest vs. Malicious (`UC`) Security** (Cleve's impossibility).
  - Boolean/Arithmetic MPC engines: `1-out-of-2` Oblivious Transfer (`OT` + `IKNP`/`Silent OT` extension), **Yao Garbled Circuits (`Point-and-Permute`, `Free-XOR`, `Half-Gates`)**, `GMW`/`BGW` & **Beaver Triples**, and **`SPDZ`** information-theoretic $\alpha$-MACs against active cheaters.
  - **Private Set Intersection (`PSI` / `OPRF`-PSI)** + Cuckoo hashing, **Private Information Retrieval (`PIR` — `SimplePIR`/`FrodoPIR` & `Spiral` RLWE single-server)**, and **`Path ORAM`** ($O(\log N)$ oblivious tree & stash eviction hiding access patterns).
  - 2024–2026 SOTA: **`FROST` (`RFC 9591`)** 2-round Schnorr threshold signatures (preventing Drijvers $k$-sum attacks), **`CGGMP21`** threshold ECDSA (Paillier MtA + range proofs) & proactive share refresh, institutional MPC custody quorums, Apple/Google breach-password `PSI`, and WAN RTT vs. bandwidth bottlenecks.
- **Lab:** `MpcGarbledAndThresholdLab` — Step-0 POE lab for Shamir `(3, 5)` Lagrange recovery, Yao Point-and-Permute + Free-XOR garbled gates, SPDZ $\alpha$-MAC tamper detection, and Path ORAM leaf remapping.

### Ch 11 · Fully Homomorphic Encryption (`FHE`): RLWE, Programmable Bootstrapping & Accelerators (`07-zero-knowledge-mpc-fhe`)
- **Prerequisites:** Ch 8 (LWE, Module-LWE & NTT), Ch 9 (ZKP for Verifiable FHE), Ch 10 (MPC for Threshold FHE)
- **Topics & Depth:**
  - ZKP vs. MPC vs. FHE architectural synthesis; toy noisy integer FHE intuition, LWE/`RLWE` noise budgets ($q/2t$ ceiling, BFV MSB vs. BGV LSB), circular security ($\text{Enc}_{pk}(sk)$), and **`IND-CPA^D`** (`Li–Micciancio 2021` CKKS approximate-decryption leak & noise flooding).
  - **`RNS` polynomial CRT arithmetic** (50–60 bit prime limbs + parallel NTTs) & SIMD slot packing, tensor multiplication, **relinearization / gadget key-switching**, **modulus switching (`BGV`/`BFV`)**, and fixed-point rescaling (`CKKS`).
  - Gentry bootstrapping vs. **`TFHE` `CMUX` Blind Rotation & Programmable Bootstrapping (`PBS`)** (evaluating ReLU/sign/comparisons in ~10 ms while resetting noise).
  - `OpenFHE` & Zama `Concrete` / `TFHE-rs` FHE compilers, Verifiable/Threshold FHE, 2024–2026 GPU (`Phantom`/`OpenFHE-GPU`) & ASIC FHE accelerators (`F1`, `CraterLake`, `BTS`, `ARK` solving the HBM bandwidth wall), and evaluation-key RAM/network sizing.
- **Lab:** `FheNoiseAndBootstrappingLab` — Step-0 POE lab for BFV multiplicative noise overflow, RNS modulus switching chains, CKKS `IND-CPA^D` noise flooding, and TFHE `CMUX` Blind Rotation + `PBS` LUT evaluation.

### Ch 12 · Implementation Security, Side Channels & Production KMS/HSM (`08-implementation-side-channels-kms`)
- **Prerequisites:** All prior chapters (Ch 1–11)
- **Topics & Depth:**
  - **Constant-time programming:** why branches (`if secret`), secret-indexed table lookups (AES T-tables / cache-timing Flush+Reload), and variable-latency instructions (`div`, some multipliers) leak secrets; constant-time masks (`ct_select`, `CRYPTO_memcmp`, subtle crate) and compiler optimization traps (LLVM turning bitwise ops back into branches).
  - **Timing & microarchitectural attacks:** **Lucky 13** TLS CBC-HMAC timing leak, **Heartbleed (CVE-2014-0160)** TLS heartbeat bounds bug leaking long-term keys from heap, RSA blinding, and Spectre/CacheBleed countermeasures; **dudect** Welch `t`-test leakage verification & `ctgrind`.
  - **Physical & fault attacks:** DPA power traces, Rowhammer bit-flips breaking signatures, fault-injection double-verify countermeasures.
  - **Key Management & Root of Trust:** HSM PKCS#11 boundaries, AWS KMS / GCP KMS **envelope encryption** (DEK + KEK rotation), Shamir quorum ceremony, secret zeroization (`explicit_bzero` / `zeroize`), and crypto agility.
- **Lab:** `ConstantTimeLeakLab` — Secret-dependent branch/cache timing trace & Welch `t`-test (`dudect`) leakage detector simulator + constant-time bitmask repair.
