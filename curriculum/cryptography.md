# Curriculum: Cryptography

> **Area:** 08 · Security and Privacy · **Track:** Foundations through Post-Quantum, Zero-Knowledge Proofs, MPC/FHE, and Side-Channel Engineering  
> **Audience:** Graduate students & Staff/Principal Engineers  
> **Format:** 8 Chapters · 8 Bespoke Interactive Labs · Slide Mode (progressive 4-altitude reveal) & Reference Mode

---

## Pedagogical Arc & Prerequisite DAG

Each chapter advances cleanly through four altitudes:
1. **Concept** — Mental model, security game, and what breaks when assumptions fail.
2. **Mechanism** — Exact algebraic/bitwise constructions, reductions, and byte layouts.
3. **Internals** — Production standards (NIST FIPS / IETF RFCs), constant-time C/Rust/x86-64/AES-NI/SHA-NI execution, and CLI inspection (`openssl`, `step`, `age`, `testssl.sh`).
4. **SOTA & Failures** — Post-quantum migration, zk-SNARKs/STARKs, MPC/FHE, hardware root-of-trust, and real catastrophic incidents (Sony PS3 ECDSA, DigiNotar, Dual_EC_DRBG, BEAST, Heartbleed/Padding Oracle, Lucky 13, KyberSlash).

```
Ch 1 Foundations & Security Definitions
  ├──► Ch 2 Symmetric Hashes, MACs, AEAD & KDFs
  │      └──► Ch 5 Protocols (TLS 1.3, Noise, Signal Double Ratchet)
  └──► Ch 3 Public-Key Crypto, DH & Elliptic Curves
         ├──► Ch 4 Signatures, PKI & Certificate Transparency
         │      └──► Ch 5 Protocols (TLS 1.3, Noise, Signal Double Ratchet)
         ├──► Ch 6 Post-Quantum Cryptography (FIPS 203 / 204 / 205)
         └──► Ch 7 Zero-Knowledge Proofs, MPC & FHE
All Chapters ──► Ch 8 Implementation Security, Side Channels & KMS/HSM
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

### Ch 2 · Cryptographic Hashes, MACs, AEAD & KDFs (`02-hashes-macs-aead-kdfs`)
- **Prerequisites:** Ch 1 (PRFs, PRPs, IND-CPA/IND-CCA)
- **Topics & Depth:**
  - Collision resistance, second-preimage, and preimage resistance; Birthday bound (`2^(n/2)`), Merkle–Damgård length-extension attacks (SHA-256, NIST FIPS 180-4) vs **SHA-3 / Keccak sponge** capacity `c` (NIST FIPS 202), and BLAKE3 SIMD Merkle trees.
  - MACs (HMAC nested construction RFC 2104, Poly1305 one-time Carter–Wegman evaluation), why **Encrypt-then-MAC** dominates MAC-then-Encrypt (Vaudenay CBC padding oracle & POODLE) and Encrypt-and-MAC.
  - Modern **AEAD**: **AES-GCM** (`GHASH` in `GF(2^128)`, NIST SP 800-38D), forbidden 96-bit nonce reuse leaking the `H` authentication subkey ("Forbidden Attack"), and **ChaCha20-Poly1305** / XChaCha20-Poly1305 (RFC 8439).
  - Key derivation: **HKDF** Extract-and-Expand (RFC 5869) vs password KDFs **Argon2id** (RFC 9106 memory-hard TMTO defense) and scrypt.
- **Lab:** `NonceReuseAndAeadLab` — Step-0 AES-GCM 96-bit nonce reuse `GHASH` key `H` recovery & tag forgery simulator (vs. fresh-nonce GCM and Encrypt-then-MAC HMAC; OpenSSL/`age` CLI inspection is in Section 2.3).

### Ch 3 · Public-Key Cryptography, Diffie–Hellman & Elliptic Curves (`03-public-key-dh-elliptic-curves`)
- **Prerequisites:** Ch 1–2 (computational security, HKDF)
- **Topics & Depth:**
  - Trapdoor one-way functions: RSA modulus `N = pq`, Euler totient `phi(N)`, CRT-RSA speedup and **Bellcore fault attack** (`gcd`), PKCS#1 v1.5 Bleichenbacher padding oracle vs **RSA-OAEP** (RFC 8017).
  - Diffie–Hellman (`CDH` vs `DDH`), finite-field subgroups, small-subgroup confinement, and RFC 7919 safe primes.
  - Elliptic Curves over `F_p`: Weierstrass chord-and-tangent addition, projective/Jacobian coordinates avoiding field inversions, **Montgomery curves (Curve25519 / X25519, RFC 7748)** and the Montgomery ladder, **Twist curves**, invalid-curve attacks, and cofactor clearing (`[8]P`).
  - Shor's quantum period-finding preview motivating Ch 6.
- **Lab:** `EccKeyExchangeLab` — X25519 Montgomery ladder & invalid-curve / small-subgroup trap interactive trace.

### Ch 4 · Digital Signatures, PKI & Certificate Transparency (`04-signatures-pki-transparency`)
- **Prerequisites:** Ch 2 (hashes), Ch 3 (modular arithmetic & ECC)
- **Topics & Depth:**
  - **EUF-CMA** (Existential Unforgeability under Chosen-Message Attack); Schnorr identification & Fiat–Shamir heuristic; **Ed25519** (RFC 8032 deterministic nonce derivation, Twisted Edwards `ax^2 + y^2 = 1 + dx^2y^2`, cofactor subtlety & ZIP-215 validation).
  - ECDSA nonce sensitivity: how nonce bias or reuse (`k1 = k2`) linearly reveals private key `d` — **Sony PS3 ECDSA collapse (2010)** & Bitcoin Android `SecureRandom` theft; **RFC 6979** deterministic HMAC-DRBG nonces.
  - X.509 certificate chains, trust anchors, CRLs vs OCSP vs OCSP Stapling, CAA DNS records, ACME automation, and **DigiNotar (2011)** Rogue CA breach.
  - **Certificate Transparency (RFC 6962 / RFC 9162):** append-only Merkle trees, Signed Certificate Timestamps (SCTs), gossip/monitoring, and `step` / `openssl` chain inspection.
- **Lab:** `EcdsaNonceAndPkiLab` — ECDSA `k`-reuse key recovery solver + X.509/CT Merkle inclusion & SCT verification trace.

### Ch 5 · Cryptographic Protocols: TLS 1.3, Noise & Signal Double Ratchet (`05-protocols-tls-noise-messaging`)
- **Prerequisites:** Ch 2 (AEAD, HKDF), Ch 3 (X25519), Ch 4 (Ed25519, PKI)
- **Topics & Depth:**
  - Authenticated Key Exchange (AKE): forward secrecy (FS), post-compromise security (PCS), downgrade resistance, and key confirmation.
  - **TLS 1.3 (RFC 8446):** 1-RTT handshake, removal of RSA key transport & CBC/RC4, 3-stage HKDF key schedule (`early`, `handshake`, `application` traffic secrets), `Transcript-Hash`, downgrade sentinel in `ServerHello.random`, and **0-RTT anti-replay hazards**.
  - **Noise Protocol Framework:** static/ephemeral handshake patterns (`Noise_IK`, `Noise_XX` in WireGuard), cookie DoS mitigation, and 512-byte fixed state clarity.
  - **Signal Double Ratchet & X3DH:** symmetric KDF chain + Diffie–Hellman ratchet ping-pong giving both FS and PCS; multi-party group scaling via **MLS TreeKEM (RFC 9420)**.
- **Lab:** `DoubleRatchetKeyLab` — Signal Double Ratchet DH + symmetric chain step simulator showing forward secrecy & post-compromise healing after state leak.

### Ch 6 · Post-Quantum Cryptography (PQC) & Hybrid Migration (`06-post-quantum-cryptography`)
- **Prerequisites:** Ch 3 (KEMs/Signatures), Ch 5 (TLS 1.3 key schedule)
- **Topics & Depth:**
  - Threat model: Shor's algorithm (polynomial break of RSA/DH/ECDH/ECDSA), Grover's algorithm (quadratic `O(2^(n/2))` search -> AES-256 & SHA-256/SHA-384 safety), and **Harvest Now, Decrypt Later (HNDL)**.
  - Lattice hard problems: Shortest Vector Problem (SVP), **Learning With Errors (LWE)** and Module-LWE (`As + e mod q`); Fujisaki–Okamoto (FO) transform turning CPA PKE into IND-CCA2 KEM.
  - **NIST FIPS 203 (ML-KEM / Kyber):** NTT polynomial multiplication in `Z_3329[X]/(X^256+1)`, ciphertext sizes (1,088 B at ML-KEM-768), and **KyberSlash** timing leak in division/decoding.
  - **NIST FIPS 204 (ML-DSA / Dilithium)** Fiat–Shamir with Aborts vs **NIST FIPS 205 (SLH-DSA / SPHINCS+)** stateless hash-based signatures; hybrid **X25519MLKEM768** in TLS 1.3 & SSH and certificate/MTU inflation budgets.
- **Lab:** `PqcHandshakeBudgetLab` — Interactive TLS 1.3 hybrid `X25519MLKEM768` + `ML-DSA-65` wire-size, TCP IW10 fragmentation, and lattice error budget explorer.

### Ch 7 · Zero-Knowledge Proofs, MPC & Fully Homomorphic Encryption (`07-zero-knowledge-mpc-fhe`)
- **Prerequisites:** Ch 2 (hashes, Merkle trees), Ch 3 (ECC pairings/groups), Ch 6 (LWE)
- **Topics & Depth:**
  - Zero-knowledge properties: Completeness, Soundness (knowledge soundness / extractor), Zero-Knowledge (simulator). Interactive Schnorr sigma protocol -> non-interactive via **Fiat–Shamir** and the Frozen Heart weak-Fiat-Shamir bug (omitting public inputs from transcript).
  - Arithmetic circuits & **R1CS / Plonkish arithmetization** (`q(x)` gate constraints), polynomial commitment schemes (**KZG** trusted-setup pairings vs **FRI** hash-only STARKs), **Groth16 vs PLONK vs STARKs** proof sizes, prover time, and verifier time.
  - **Multi-Party Computation (MPC):** Shamir secret sharing (`t`-of-`n`), Yao's Garbled Circuits & Oblivious Transfer, BGW/SPDZ malicious security, threshold ECDSA/EdDSA signing (`t`-of-`n` wallets without single-point private key).
  - **Fully Homomorphic Encryption (FHE):** CKKS/BFV/TFHE LWE noise growth (`e`), bootstrapping to reset noise ceiling, and performance gap vs plaintext compute.
- **Lab:** `ZkProofAndMpcLab` — R1CS witness-to-constraint satisfaction checker + Shamir `(t, n)` polynomial secret reconstruction & additive-noise FHE budget lab.

### Ch 8 · Implementation Security, Side Channels & Production KMS/HSM (`08-implementation-side-channels-kms`)
- **Prerequisites:** All prior chapters (Ch 1–7)
- **Topics & Depth:**
  - **Constant-time programming:** why branches (`if secret`), secret-indexed table lookups (AES T-tables / cache-timing Flush+Reload), and variable-latency instructions (`div`, some multipliers) leak secrets; constant-time masks (`ct_select`, `CRYPTO_memcmp`, subtle crate) and compiler optimization traps (LLVM turning bitwise ops back into branches).
  - **Timing & microarchitectural attacks:** **Lucky 13** TLS CBC-HMAC timing leak, **Heartbleed (CVE-2014-0160)** TLS heartbeat bounds bug leaking long-term keys from heap, RSA blinding, and Spectre/CacheBleed countermeasures; **dudect** Welch `t`-test leakage verification.
  - **Physical & fault attacks:** DPA power traces, Rowhammer bit-flips breaking signatures, fault-injection double-verify countermeasures.
  - **Key Management & Root of Trust:** HSM PKCS#11 boundaries, AWS KMS / GCP KMS **envelope encryption** (DEK + KEK rotation), Shamir quorum ceremony, secret zeroization (`explicit_bzero` / `zeroize`), and crypto agility.
- **Lab:** `ConstantTimeLeakLab` — Secret-dependent branch/cache timing trace & Welch `t`-test (`dudect`) leakage detector simulator + constant-time bitmask repair.
