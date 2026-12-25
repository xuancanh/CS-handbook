# Curriculum: Computer Security

> **Area:** 08 · Security and Privacy · **Track:** Foundations through Identity, Capabilities/Zanzibar, Memory Exploitation, Web/Cloud/K8s, Supply Chain, and Incident Response & AI/Agentic Security  
> **Audience:** Graduate students & Staff/Principal Engineers  
> **Format:** 8 Chapters · 8 Bespoke Interactive Labs · Slide Mode (progressive 4-altitude reveal) & Reference Mode

---

## Pedagogical Arc & Prerequisite DAG

Each chapter advances cleanly through four altitudes:
1. **Concept** — Threat model, trust boundary, and failure intuition (always defining acronyms on first canvas appearance).
2. **Mechanism** — Concrete protocol flows, capability/policy graphs, and exploit/mitigation mechanics.
3. **Internals** — Production standards (RFC 7636 PKCE, OAuth 2.1, WebAuthn/FIDO2, Zanzibar ReBAC, Intel CET / ARM PAC+MTE, Linux LSM/`seccomp-bpf`, SLSA/Sigstore, eBPF Falco/Sigma) and verified CLI tooling (`openssl`, `cosign`, `kubectl`, `falco`, `curl`, `checksec`).
4. **SOTA & Failures** — High-impact historical & modern incidents: Hardy Confused Deputy (1988), Dirty Pipe (`CVE-2022-0847`), Capital One IMDSv1 SSRF (2019), Log4Shell (`CVE-2021-44228`), Ken Thompson *Trusting Trust* (1984), SolarWinds SUNBURST (2020), XZ Utils (`CVE-2024-3094`), and indirect prompt injection / **CaMeL Dual-LLM** capability defense.

```
Ch 1 Threat Modeling & Security Principles
  ├──► Ch 2 Identity, Authentication & WebAuthn / Passkeys
  │      └──► Ch 3 Access Control, Capabilities & Google Zanzibar
  │             └──► Ch 6 Cloud IAM, Containers & Kubernetes Security
  ├──► Ch 4 Memory Corruption & OS Exploitation Mitigations
  ├──► Ch 5 Web & Application Security (Origins, Injection, SSRF, Smuggling)
  │      └──► Ch 6 Cloud IAM, Containers & Kubernetes Security
  ├──► Ch 7 Software Supply Chain Security & Provenance (SLSA, Sigstore, XZ)
  └──► Ch 8 Detection, Incident Response & AI / Agentic Security
```

---

## Chapter Breakdown & Interactive Labs

### Ch 1 · Threat Modeling & Security Principles (`01-threat-modeling-security-principles`)
- **Prerequisites:** Operating Systems (processes, privilege rings) & Cryptography foundations
- **Topics & Depth:**
  - Confidentiality, Integrity, Availability (**CIA**), Authentication, Authorization, Auditing (**AAA**), and non-repudiation.
  - Saltzer & Schroeder (1975) design principles (Economy of Mechanism, Fail-Safe Defaults, Complete Mediation, Least Privilege, Least Common Mechanism, Psychological Acceptability).
  - Trusted Computing Base (**TCB**), attack surface vs. blast radius, **STRIDE** (Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, Elevation of Privilege), and quantitative **Attack Trees**.
  - **Confused Deputy Problem** (Norm Hardy, 1988 Fortran compiler billing bug) & why ambient authority breaks compositional trust boundaries; **Zero Trust** architecture (Google BeyondCorp) replacing perimeter trust with per-request identity + device posture + short-lived mutual TLS.
- **Lab:** `ThreatModelBlastRadiusLab` — Interactive trust-boundary, Confused Deputy privilege-escalation, and blast-radius mitigation simulator (Step-0 POE, honoring `reducedMotion`).

### Ch 2 · Identity, Authentication, OAuth 2.1 & WebAuthn / Passkeys (`02-identity-authentication-webauthn`)
- **Prerequisites:** Ch 1 (`sec-01-threat-modeling`) & Cryptography Ch 2/4 (hashes, HMAC, Ed25519/ECDSA)
- **Topics & Depth:**
  - Password entropy, credential stuffing, MFA taxonomy (SMS SIM-swap, TOTP phishing, push bombing).
  - Phishing-resistant **FIDO2 / WebAuthn / Passkeys**: Relying Party ID (`rpId`) origin binding inside hardware clientDataJSON + authenticator signature (`Ed25519`/`P-256`), why Evilginx reverse-proxy AiTM phishing fails against WebAuthn.
  - **OAuth 2.1 + PKCE (RFC 7636)** `code_verifier`/`code_challenge`, state/nonce CSRF defense, vs. OpenID Connect (**OIDC**) `id_token` authentication vs. authorization.
  - **JSON Web Token (JWT)** pitfalls (`alg: none`, `RS256`→`HS256` key-confusion, `kid` path traversal/SQLi, `jku` SSRF) and **SPIFFE / SPIRE** cryptographic workload identity (`SVID`) replacing static secrets.
- **Lab:** `OAuthPkceAndWebAuthnLab` — Interactive Step-0 POE OAuth 2.0 auth-code interception vs. PKCE defense & Evilginx AiTM phishing vs. WebAuthn `rpId` origin check simulator.

### Ch 3 · Access Control, Capabilities & Google Zanzibar (`03-access-control-capabilities-zanzibar`)
- **Prerequisites:** Ch 1–2 (`sec-01-threat-modeling`, `sec-02-identity-authentication`)
- **Topics & Depth:**
  - Lampson Access Control Matrix (`subjects × objects → rights`), Access Control Lists (**ACLs**) vs. **Object Capabilities** (`O-caps`, FreeBSD Capsicum, WebAssembly System Interface `WASI` preopened file descriptors) structurally eliminating Confused Deputy bugs.
  - **RBAC** (Role-Based), **ABAC** (Attribute-Based), and **ReBAC** (Relationship-Based) access control; policy-as-code engines (**OPA / Rego** Datalog vs. **AWS Cedar** SMT-verified authorization).
  - **Google Zanzibar (USENIX ATC 2019):** Relation Tuples (`object#relation@user`), Userset Rewrite algebra (`union`/`intersection`/`exclusion`), **Leopard** transitive group indexing, and **Zookies** (consistency tokens tied to TrueTime/Spanner snapshots) defeating the **New Enemy** stale-ACL race!
- **Lab:** `ZanzibarAuthzGraphLab` — Interactive Step-0 POE Zanzibar tuple graph traversal, Leopard index resolution, and New Enemy stale-cache race vs. Zookie fence trace.

### Ch 4 · Memory Corruption, Exploitation & Silicon Mitigations (`04-memory-corruption-os-exploitation`)
- **Prerequisites:** Operating Systems (virtual memory, stack frames) & Computer Architecture (pipelining, caches)
- **Topics & Depth:**
  - C/C++ undefined behavior primitives: stack & heap buffer overflows, Use-After-Free (**UAF**), double-free, integer wraparound (`malloc(n * sz)`), format-string arbitrary write (`%n`).
  - Control-flow hijacking: Return-Oriented Programming (**ROP** gadgets + stack pivot) and Jump-Oriented Programming (**JOP**).
  - Layered OS & Hardware Defenses: **NX / W^X**, Stack Canaries (`__stack_chk_fail`), **ASLR / KASLR** (and info-leak bypasses), Control-Flow Integrity (**CFI**), **Intel CET** (Hardware Shadow Stack + IBT), **ARM PAC** (Pointer Authentication Codes) & **ARM MTE** (Memory Tagging Extension), **CHERI** fat capability pointers, Rust borrow checker, and Linux **Dirty Pipe (`CVE-2022-0847`)** page-cache overwrite forensic walkthrough.
- **Lab:** `MemoryMitigationBypassLab` — Interactive Step-0 POE stack/heap corruption trace toggling NX, Stack Canary, ASLR, and Intel CET Shadow Stack (`checksec` inspector).

### Ch 5 · Web & Application Security (`05-web-application-security`)
- **Prerequisites:** Ch 1–3 (`sec-01-threat-modeling`..`sec-03-access-control`) & Computer Networks (HTTP/1.1, HTTP/2, TLS)
- **Topics & Depth:**
  - Browser isolation model: Same-Origin Policy (**SOP** — scheme, host, port), **CORS** preflight & wildcard-with-credentials pitfalls, Cookies (`HttpOnly`, `Secure`, `SameSite=Lax/Strict`).
  - **XSS** (Reflected, Stored, DOM-based) defeated via context-aware encoding, **Trusted Types**, and strict **nonce/hash CSP** (Content Security Policy); **CSRF** via Synchronizer Token + `SameSite` + `Sec-Fetch-Site`.
  - Injection & Parser Desync: Parameterized **SQLi** AST separation, **Log4Shell (`CVE-2021-44228`)** `${jndi:ldap://...}` template evaluation inside logging data, **HTTP Request Smuggling (`CL.TE` / `TE.CL` / H2.1 downgrades)** across frontend proxies and backend origin pools.
  - **SSRF** (Server-Side Request Forgery) & **Capital One (2019)** AWS Instance Metadata Service **IMDSv1 → IMDSv2** session-token defense.
- **Lab:** `WebOriginAndInjectionLab` — Interactive Step-0 POE HTTP `CL.TE` request smuggling, CORS misconfiguration, and Capital One IMDSv1 vs. IMDSv2 SSRF simulator.

### Ch 6 · Cloud IAM, Containers & Kubernetes Security (`06-cloud-iam-containers-kubernetes`)
- **Prerequisites:** Ch 3 (`sec-03-access-control`), Ch 4 (`sec-04-memory-corruption`), Ch 5 (`sec-05-web-app-sec`)
- **Topics & Depth:**
  - Cloud IAM evaluation order (**Explicit Deny > Service Control Policy (SCP) > Permissions Boundary > Session Policy > Identity/Resource Policy**), IAM privilege escalation paths (`iam:PassRole` + compute launch), STS short-lived assumption, and cross-account Confused Deputy defense via **`sts:ExternalId`**.
  - Linux container building blocks: **Namespaces** (`pid`, `net`, `mnt`, `user`), **cgroups v2**, **Linux Capabilities** (`CAP_SYS_ADMIN` ≈ root), **`seccomp-bpf`** syscall filtering, and Linux Security Modules (**AppArmor / SELinux / BPF LSM**).
  - Container breakout mechanics (`privileged: true`, `hostPID`, `hostPath: /var/run/docker.sock`) & Kubernetes **RBAC**, ServiceAccount projected tokens (`BoundServiceAccountToken`), NetworkPolicies, and Pod Security Standards (**Restricted** profile).
  - MicroVM & user-space kernel isolation: **Firecracker** KVM microVMs, **gVisor** Sentry syscall interception, Kata Containers, and **AWS Nitro Enclaves** cryptographic attestation.
- **Lab:** `CloudIamAndPodEscapeLab` — Interactive Step-0 POE AWS IAM policy evaluator & Kubernetes Pod breakout (`hostPath` / `CAP_SYS_ADMIN` vs. Restricted + Firecracker) trace.

### Ch 7 · Software Supply Chain Security & Provenance (`07-supply-chain-security-provenance`)
- **Prerequisites:** Ch 1 (`sec-01-threat-modeling`), Ch 4 (`sec-04-memory-corruption`), Cryptography Ch 4 (signatures, transparency logs)
- **Topics & Depth:**
  - Ken Thompson's *"Reflections on Trusting Trust"* (1984 Turing Award compiler backdoor) & David A. Wheeler's **Diverse Double-Compiling (DDC)** defense.
  - Package ecosystems: **Dependency Confusion** (Alex Birsan 2021 public-over-private precedence), typosquatting, lockfile pinning + SRI hashes, and ephemeral **CI/CD OIDC** provenance vs. long-lived `NPM_TOKEN` / deploy keys.
  - **SLSA** (Supply-chain Levels for Software Artifacts v1.0 Levels 1–3), **Sigstore** keyless ephemeral certificates (**Fulcio** OIDC binding + **Rekor** append-only transparency log + `cosign`), **SBOMs** (**SPDX** & **CycloneDX**), and bit-for-bit **Reproducible Builds** (`SOURCE_DATE_EPOCH`).
  - Deep Forensics: **SolarWinds SUNBURST (2020)** ephemeral build-pipeline DLL injection inside authentically signed updates, and **XZ Utils (`CVE-2024-3094`, 2024)** social engineering + malicious test-fixture M4 script + glibc `IFUNC` SSH `RSA_public_decrypt` hook!
- **Lab:** `SupplyChainProvenanceLab` — Interactive Step-0 POE SLSA provenance + Sigstore Rekor attestation verifier catching dependency confusion, tampered binary hashes, and XZ `IFUNC` hooks.

### Ch 8 · Detection, Incident Response & AI / Agentic Security (`08-detection-incident-response-ai-security`)
- **Prerequisites:** All prior chapters (Ch 1–7)
- **Topics & Depth:**
  - Threat Detection & Telemetry: **MITRE ATT&CK** tactics (`Initial Access → Execution → Persistence → Credential Access → Lateral Movement → Exfiltration`), Linux **auditd** vs. kernel **eBPF** security monitors (**Falco** / Tetragon / Tracee), and portable **Sigma** detection rules avoiding noisy alert fatigue.
  - **Incident Response (PICERL):** Preparation, Identification, Containment (host isolation vs. preserving volatile RAM / `/proc` evidence), Eradication, Recovery, and Blameless Postmortems.
  - **2025–2026 AI & Agentic Security:** ML threat taxonomy (Adversarial Evasion, Model Extraction, Membership Inference, Data Poisoning), **Direct & Indirect Prompt Injection** (control-plane instructions vs. untrusted RAG/web data-plane inputs), Confused-Deputy agentic tool exfiltration (email/repo/MCP tools), and **Capability-Based Agent Defenses** (**CaMeL / Dual-LLM** privileged planner vs. quarantined reader, strict provenance taint tracking, and human-in-the-loop capability gates).
- **Lab:** `IrKillChainAndPromptSecLab` — Multi-mode Step-0 POE Falco/eBPF syscall kill-chain detector + Indirect Prompt Injection RAG-to-MCP exfiltration trace & CaMeL capability quarantine toggle.
