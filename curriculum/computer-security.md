# Curriculum: Computer Security

> **Area:** 08 · Security and Privacy · **Track:** Foundations through Identity, Capabilities/Zanzibar, Formal Models & MAC/IFC, Memory Exploitation, Web/API Security, Cloud/K8s, Enterprise Kerberos/Vault/Vuln Mgmt, Supply Chain, Detection & IR, and AI/Agentic Security  
> **Audience:** Graduate students & Staff/Principal Engineers  
> **Format:** 12 Chapters · 12 Bespoke Interactive Labs · Slide Mode (progressive reveal) & Reference Mode

---

## Pedagogical Arc & Prerequisite DAG

Each chapter advances cleanly across the 6-Stage Full-Spectrum Mandate (Basics & First-Principles Intuition → Foundations & Formal Theory → Core Mechanisms & Internals → Advanced Trade-Offs → 2024–2026 SOTA → Staff/Principal Production Applications):
1. **Concept** — Threat model, trust boundary, and failure intuition (always defining acronyms on first canvas appearance).
2. **Mechanism** — Concrete protocol flows, capability/policy/taint/lattice graphs, and exploit/mitigation mechanics.
3. **Internals** — Production standards (RFC 7636 PKCE, OAuth 2.1, WebAuthn/FIDO2, Zanzibar ReBAC, Bell–LaPadula/Biba/Clark–Wilson/Non-Interference, SELinux TE+MCS/AppArmor/BPF LSM/Landlock, Intel CET/ARM PAC+MTE, OWASP API/HTTP/2/Semgrep & CodeQL, Linux `seccomp-bpf`, Kerberos 5 RFC 4120/AD CS/Vault/EPSS+KEV/BloodHound, SLSA/Sigstore, eBPF Falco/Sigma, `safetensors`/`CaMeL`) and verified CLI tooling (`openssl`, `ausearch`, `ls -Z`, `cosign`, `kubectl`, `falco`, `semgrep`, `garak`, `curl`, `checksec`).
4. **SOTA & Failures** — High-impact historical & modern incidents: Hardy Confused Deputy (1988), HRU Undecidability (1976), Dirty Pipe (`CVE-2022-0847`), Capital One IMDSv1 SSRF (2019), Log4Shell (`CVE-2021-44228`), Zip Slip (2018), HTTP/2 Single-Packet TOCTOU (2023), AD CS `ESC1`/`ESC8` (2021), Ken Thompson *Trusting Trust* (1984), SolarWinds SUNBURST (2020), XZ Utils (`CVE-2024-3094`), `torch.load` `pickle` RCE vs. `safetensors`, and indirect prompt injection / **CaMeL Dual-LLM** capability quarantine + Constitutional Classifiers.

```
Ch 1 Threat Modeling & Security Principles
  ├──► Ch 2 Identity, Authentication & WebAuthn / Passkeys
  │      └──► Ch 3 Access Control, Capabilities & Google Zanzibar
  │             ├──► Ch 4 Formal Security Models, MAC & Information Flow Control (IFC)
  │             │      ├──► Ch 7 API Security, Deserialization, Races & Static Taint Auditing
  │             │      │      └──► Ch 8 Cloud IAM, Containers & Kubernetes Security
  │             │      │             └──► Ch 9 Enterprise Identity, Kerberos, Secrets & Vuln Mgmt
  │             │      └──► Ch 12 AI, LLM & Agentic Security
  │             └──► Ch 7 API Security, Deserialization, Races & Static Taint Auditing
  ├──► Ch 5 Memory Corruption & OS Exploitation Mitigations
  ├──► Ch 6 Web & Application Security (Origins, Injection, SSRF, Smuggling)
  │      └──► Ch 7 API Security, Deserialization, Races & Static Taint Auditing
  ├──► Ch 10 Software Supply Chain Security & Provenance (SLSA, Sigstore, XZ)
  ├──► Ch 11 Detection Engineering, Threat Hunting, Forensics & Incident Response
  └──► Ch 12 AI, LLM & Agentic Security (Adversarial ML, Supply Chain & CaMeL)
```

---

## Chapter Breakdown & Interactive Labs

### Ch 1 · Threat Modeling & Security Principles (`01-threat-modeling-security-principles`)
- **Module ID:** `sec-01-threat-modeling`
- **Prerequisites:** Operating Systems (processes, privilege rings) & Cryptography foundations
- **Topics & Depth:**
  - Confidentiality, Integrity, Availability (**CIA**), Authentication, Authorization, Auditing (**AAA**), and non-repudiation.
  - Saltzer & Schroeder (1975) design principles (Economy of Mechanism, Fail-Safe Defaults, Complete Mediation, Least Privilege, Least Common Mechanism, Psychological Acceptability).
  - Trusted Computing Base (**TCB**), attack surface vs. blast radius, **STRIDE** (Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, Elevation of Privilege), and quantitative **Attack Trees**.
  - **Confused Deputy Problem** (Norm Hardy, 1988 Fortran compiler billing bug) & why ambient authority breaks compositional trust boundaries; **Zero Trust** architecture (Google BeyondCorp) replacing perimeter trust with per-request identity + device posture + short-lived mutual TLS.
- **Lab:** `ThreatModelBlastRadiusLab` — Interactive trust-boundary, Confused Deputy privilege-escalation, and blast-radius mitigation simulator (Step-0 POE, honoring `reducedMotion`).

### Ch 2 · Identity, Authentication, OAuth 2.1 & WebAuthn / Passkeys (`02-identity-authentication-webauthn`)
- **Module ID:** `sec-02-identity-authentication`
- **Prerequisites:** Ch 1 (`sec-01-threat-modeling`) & Cryptography Ch 2/4 (hashes, HMAC, Ed25519/ECDSA)
- **Topics & Depth:**
  - Password entropy, credential stuffing, MFA taxonomy (SMS SIM-swap, TOTP phishing, push bombing).
  - Phishing-resistant **FIDO2 / WebAuthn / Passkeys**: Relying Party ID (`rpId`) origin binding inside hardware clientDataJSON + authenticator signature (`Ed25519`/`P-256`), why Evilginx reverse-proxy AiTM phishing fails against WebAuthn.
  - **OAuth 2.1 + PKCE (RFC 7636)** `code_verifier`/`code_challenge`, state/nonce CSRF defense, vs. OpenID Connect (**OIDC**) `id_token` authentication vs. authorization.
  - **JSON Web Token (JWT)** pitfalls (`alg: none`, `RS256`→`HS256` key-confusion, `kid` path traversal/SQLi, `jku` SSRF) and **SPIFFE / SPIRE** cryptographic workload identity (`SVID`) replacing static secrets.
- **Lab:** `OAuthPkceAndWebAuthnLab` — Interactive Step-0 POE OAuth 2.0 auth-code interception vs. PKCE defense & Evilginx AiTM phishing vs. WebAuthn `rpId` origin check simulator.

### Ch 3 · Access Control, Capabilities & Google Zanzibar (`03-access-control-capabilities-zanzibar`)
- **Module ID:** `sec-03-access-control`
- **Prerequisites:** Ch 1–2 (`sec-01-threat-modeling`, `sec-02-identity-authentication`)
- **Topics & Depth:**
  - Lampson Access Control Matrix (`subjects × objects → rights`), Access Control Lists (**ACLs**) vs. **Object Capabilities** (`O-caps`, FreeBSD Capsicum, WebAssembly System Interface `WASI` preopened file descriptors) structurally eliminating Confused Deputy bugs.
  - **RBAC** (Role-Based), **ABAC** (Attribute-Based), and **ReBAC** (Relationship-Based) access control; policy-as-code engines (**OPA / Rego** Datalog vs. **AWS Cedar** SMT-verified authorization).
  - **Google Zanzibar (USENIX ATC 2019):** Relation Tuples (`object#relation@user`), Userset Rewrite algebra (`union`/`intersection`/`exclusion`), **Leopard** transitive group indexing, and **Zookies** (consistency tokens tied to TrueTime/Spanner snapshots) defeating the **New Enemy** stale-ACL race!
- **Lab:** `ZanzibarAuthzGraphLab` — Interactive Step-0 POE Zanzibar tuple graph traversal, Leopard index resolution, and New Enemy stale-cache race vs. Zookie fence trace.

### Ch 4 · Formal Security Models, Mandatory Access Control (MAC) & Information Flow Control (IFC) (`11-formal-security-models-mac-ifc`)
- **Module ID:** `sec-11-formal-models-mac-ifc`
- **Prerequisites:** Ch 1–3 (`sec-01-threat-modeling`, `sec-02-identity-authentication`, `sec-03-access-control`)
- **Topics & Depth:**
  - Why **DAC/RBAC** cannot stop confused-deputy exfiltration; **Harrison–Ruzzo–Ullman (`HRU`)** Access Matrix safety undecidability theorem and decidable restrictions.
  - **Bell–LaPadula (`BLP`)** confidentiality lattice (*no read up, no write down*), **Biba** dual integrity lattice (*no read down, no write up*), and **Clark–Wilson** commercial integrity (`CDI`/`UDI`/`TP`/`IVP` + Separation of Duty).
  - **Goguen–Meseguer Non-Interference** (`TINI` vs. `TSNI`), **Information Flow Control (`IFC`)**, dynamic taint tracking vs. **implicit control-flow leaks** (`pc` label elevation), controlled `declassify()`, and Shannon **Timing/Covert Channel** capacity bounds.
  - **`SELinux` Type Enforcement (`TE`) + `MLS`/`MCS`** inode labels vs. **`AppArmor`** path confinement (and aliasing traps), over-permissive `unconfined_t`/`audit2allow` footguns, 2024–2026 **`BPF LSM`**, **Rust `Landlock` LSM**, and **Wasm/WASI/RLBox** capability sandboxes, plus `ausearch -m avc` triage & **Security Architecture Review** boundary design.
- **Lab:** `MacIfcPolicyLab` — Interactive Step-0 POE evaluator for BLP `*-Property` vs. DAC, static `pc`-tracked IFC on implicit flows, `SELinux` TE + MCS container isolation, and `AppArmor` path aliasing.

### Ch 5 · Memory Corruption, Exploitation & Silicon Mitigations (`04-memory-corruption-os-exploitation`)
- **Module ID:** `sec-04-memory-corruption`
- **Prerequisites:** Ch 1 (`sec-01-threat-modeling`), Operating Systems (virtual memory, stack frames) & Computer Architecture (pipelining, caches)
- **Topics & Depth:**
  - C/C++ undefined behavior primitives: stack & heap buffer overflows, Use-After-Free (**UAF**), double-free, integer wraparound (`malloc(n * sz)`), format-string arbitrary write (`%n`).
  - Control-flow hijacking: Return-Oriented Programming (**ROP** gadgets + stack pivot) and Jump-Oriented Programming (**JOP**).
  - Layered OS & Hardware Defenses: **NX / W^X**, Stack Canaries (`__stack_chk_fail`), **ASLR / KASLR** (and info-leak bypasses), Control-Flow Integrity (**CFI**), **Intel CET** (Hardware Shadow Stack + IBT), **ARM PAC** (Pointer Authentication Codes) & **ARM MTE** (Memory Tagging Extension), **CHERI** fat capability pointers, Rust borrow checker, and Linux **Dirty Pipe (`CVE-2022-0847`)** page-cache overwrite forensic walkthrough.
- **Lab:** `MemoryMitigationBypassLab` — Interactive Step-0 POE stack/heap corruption trace toggling NX, Stack Canary, ASLR, and Intel CET Shadow Stack (`checksec` inspector).

### Ch 6 · Web & Application Security (`05-web-application-security`)
- **Module ID:** `sec-05-web-app-sec`
- **Prerequisites:** Ch 1–3 (`sec-01-threat-modeling`..`sec-03-access-control`) & Computer Networks (HTTP/1.1, HTTP/2, TLS)
- **Topics & Depth:**
  - Browser isolation model: Same-Origin Policy (**SOP** — scheme, host, port), **CORS** preflight & wildcard-with-credentials pitfalls, Cookies (`HttpOnly`, `Secure`, `SameSite=Lax/Strict`).
  - **XSS** (Reflected, Stored, DOM-based) defeated via context-aware encoding, **Trusted Types**, and strict **nonce/hash CSP** (Content Security Policy); **CSRF** via Synchronizer Token + `SameSite` + `Sec-Fetch-Site`.
  - Injection & Parser Desync: Parameterized **SQLi** AST separation, **Log4Shell (`CVE-2021-44228`)** `${jndi:ldap://...}` template evaluation inside logging data, **HTTP Request Smuggling (`CL.TE` / `TE.CL` / H2.1 downgrades)** across frontend proxies and backend origin pools.
  - **SSRF** (Server-Side Request Forgery) & **Capital One (2019)** AWS Instance Metadata Service **IMDSv1 → IMDSv2** session-token defense.
- **Lab:** `WebOriginAndInjectionLab` — Interactive Step-0 POE HTTP `CL.TE` request smuggling, CORS misconfiguration, and Capital One IMDSv1 vs. IMDSv2 SSRF simulator.

### Ch 7 · API Security, Deserialization, Races & Static Taint Auditing (`09-api-security-deserialization-races`)
- **Module ID:** `sec-09-api-deser-races`
- **Prerequisites:** Ch 1–6 (`sec-01-threat-modeling`, `sec-02-identity-authentication`, `sec-03-access-control`, `sec-11-formal-models-mac-ifc`, `sec-05-web-app-sec`)
- **Topics & Depth:**
  - Parser & state-machine trust boundaries beyond browser SOP; Denning's formal source-to-sink **taint-flow lattice** $(L, \sqsubseteq)$ and typed AST/DTO schemas vs. dynamic type instantiation.
  - **OWASP API Security flaws:** **BOLA / IDOR** (API1), **BFLA** (API5), **Mass Assignment** (API3), and **GraphQL query-depth / alias batching amplification** (API4) vs. Persisted Queries + complexity caps.
  - **Insecure Deserialization & Prototype Pollution:** Java `ObjectInputStream` / Commons-Collections gadgets (and JEP 415 `ObjectInputFilter`), Python `pickle` `__reduce__` VM opcodes, unsafe YAML tags, JS **`__proto__` / `constructor.prototype` pollution** gadgets (`Silent Spring`), **Server-Side Template Injection (`SSTI`)**, and **`Zip Slip`** canonical `realpath` confinement.
  - **Polyglot Parser Differentials** (JSON duplicate keys, URL authority confusion) & WAF signature bypasses vs. structural allowlists; **HTTP/2 Single-Packet `TOCTOU` Race Conditions** (Kettle 2023) defeating per-pod mutexes vs. atomic conditional SQL `UPDATE` / `SERIALIZABLE` / `UNIQUE` idempotency keys.
  - 2024–2026 SOTA & Production: Interprocedural **`Semgrep` / `CodeQL`** CI taint gates, OpenAPI 3.1 strict gateways, `safetensors`, webhook HMAC timestamp + constant-time + idempotency postmortem, and 5-point Staff API audit checklist.
- **Lab:** `ApiDeserAndRaceLab` — Interactive Step-0 POE simulator comparing `pickle`/`__proto__` gadgets, JSON duplicate-key WAF bypasses, BOLA + Mass Assignment, HTTP/2 single-packet coupon races, and hardened schema + atomic DB defenses.

### Ch 8 · Cloud IAM, Containers & Kubernetes Security (`06-cloud-iam-containers-kubernetes`)
- **Module ID:** `sec-06-cloud-k8s-sec`
- **Prerequisites:** Ch 2–7 (`sec-02-identity-authentication`, `sec-03-access-control`, `sec-11-formal-models-mac-ifc`, `sec-04-memory-corruption`, `sec-05-web-app-sec`, `sec-09-api-deser-races`)
- **Topics & Depth:**
  - Cloud IAM evaluation order (**Explicit Deny > Service Control Policy (SCP) > Permissions Boundary > Session Policy > Identity/Resource Policy**), IAM privilege escalation paths (`iam:PassRole` + compute launch), STS short-lived assumption, and cross-account Confused Deputy defense via **`sts:ExternalId`**.
  - Linux container building blocks: **Namespaces** (`pid`, `net`, `mnt`, `user`), **cgroups v2**, **Linux Capabilities** (`CAP_SYS_ADMIN` ≈ root), **`seccomp-bpf`** syscall filtering, and Linux Security Modules (**AppArmor / SELinux / BPF LSM**).
  - Container breakout mechanics (`privileged: true`, `hostPID`, `hostPath: /var/run/docker.sock`) & Kubernetes **RBAC**, ServiceAccount projected tokens (`BoundServiceAccountToken`), NetworkPolicies, and Pod Security Standards (**Restricted** profile).
  - MicroVM & user-space kernel isolation: **Firecracker** KVM microVMs, **gVisor** Sentry syscall interception, Kata Containers, and **AWS Nitro Enclaves** cryptographic attestation.
- **Lab:** `CloudIamAndPodEscapeLab` — Interactive Step-0 POE AWS IAM policy evaluator & Kubernetes Pod breakout (`hostPath` / `CAP_SYS_ADMIN` vs. Restricted + Firecracker) trace.

### Ch 9 · Enterprise Identity, Kerberos, Lateral Movement, Secrets Lifecycle & Vulnerability Management (`12-enterprise-identity-kerberos-vuln-mgmt`)
- **Module ID:** `sec-12-enterprise-identity-vuln-mgmt`
- **Prerequisites:** Ch 2, 3 & 8 (`sec-02-identity-authentication`, `sec-03-access-control`, `sec-06-cloud-k8s-sec`)
- **Topics & Depth:**
  - Fleet host/human identity vs. static secrets; **Kerberos 5 (RFC 4120)** ticket cryptography (`AS`/`TGS`/`AP` trust boundaries, `K_krbtgt` vs. `K_svc` vs. `PAC`), and **Active Directory 3-Tier** isolation graphs.
  - Ticket & PKI exploitation: **`Pass-the-Ticket` (`PtT`)**, **`Kerberoasting`** (`RC4` SPN cracking vs. `gMSA` + `AES-256`), **`Golden/Silver Tickets`** (double `KRBTGT` rotation), Delegation traps (Unconstrained vs. Constrained vs. `RBCD`), and **AD CS `ESC1`/`ESC8`** (`ENROLLEE_SUPPLIES_SUBJECT` SAN forgery & HTTP NTLM relay).
  - **Secrets Lifecycle & Federation:** Secrets sprawl in Git/CI, **`Vault`/KMS dynamic short-lived leases & auto-rotation**, envelope encryption (`KEK`/`DEK`), and 2024–2026 **Passkeys (`FIDO2`)** + **`SPIFFE`/OIDC Workload Identity Federation**.
  - **Vulnerability Management at Scale (`EPSS` v3 + `CISA KEV` + reachability vs. raw `CVSS` noise)**, `BloodHound` Cypher attack-path chokepoint audits, patching SLO matrices, and **Security Architecture Review (`SAR`)** governance cadence.
- **Lab:** `KerberosVulnTriageLab` — Interactive Step-0 POE simulator tracing Kerberoasting + Unconstrained Delegation, hardened AD CS `ESC1`/`ESC8`, OIDC + Vault dynamic DB leases, and `KEV` + `EPSS` + Reachability CVE triage.

### Ch 10 · Software Supply Chain Security & Provenance (`07-supply-chain-security-provenance`)
- **Module ID:** `sec-07-supply-chain`
- **Prerequisites:** Ch 1, 2 & 5 (`sec-01-threat-modeling`, `sec-02-identity-authentication`, `sec-04-memory-corruption`)
- **Topics & Depth:**
  - Ken Thompson's *"Reflections on Trusting Trust"* (1984 Turing Award compiler backdoor) & David A. Wheeler's **Diverse Double-Compiling (DDC)** defense.
  - Package ecosystems: **Dependency Confusion** (Alex Birsan 2021 public-over-private precedence), typosquatting, lockfile pinning + SRI hashes, and ephemeral **CI/CD OIDC** provenance vs. long-lived `NPM_TOKEN` / deploy keys.
  - **SLSA** (Supply-chain Levels for Software Artifacts v1.0 Levels 1–3), **Sigstore** keyless ephemeral certificates (**Fulcio** OIDC binding + **Rekor** append-only transparency log + `cosign`), **SBOMs** (**SPDX** & **CycloneDX**), and bit-for-bit **Reproducible Builds** (`SOURCE_DATE_EPOCH`).
  - Deep Forensics: **SolarWinds SUNBURST (2020)** ephemeral build-pipeline DLL injection inside authentically signed updates, and **XZ Utils (`CVE-2024-3094`, 2024)** social engineering + malicious test-fixture M4 script + glibc `IFUNC` SSH `RSA_public_decrypt` hook!
- **Lab:** `SupplyChainProvenanceLab` — Interactive Step-0 POE SLSA provenance + Sigstore Rekor attestation verifier catching dependency confusion, tampered binary hashes, and XZ `IFUNC` hooks.

### Ch 11 · Detection Engineering, Threat Hunting, Forensics & Incident Response (`08-detection-incident-response-ai-security`)
- **Module ID:** `sec-08-ir-and-ai-sec`
- **Prerequisites:** Ch 1–10 (`sec-01-threat-modeling`..`sec-07-supply-chain`)
- **Topics & Depth:**
  - Threat Detection & Telemetry: **MITRE ATT&CK** kill chains, Linux `auditd` vs. kernel **eBPF** sensors (**Falco** / **Cilium Tetragon**), portable **Sigma** behavioral rules, Signal-to-Noise hygiene, and `/proc/<pid>/exe` fileless `memfd_create` triage.
  - **Incident Response (PICERL)** & **RFC 3227 Order of Volatility**: network isolation before termination, volatile RAM (`AVML`/`LiME`) capture, tagged forensic EBS snapshots, and AWS IAM STS session revocation ordering.
  - **Detection-as-Code (DaC)** CI replay testing, hypothesis-driven **Threat Hunting** across eBPF/CloudTrail/K8s/DNS telemetry, **Ransomware** lateral containment + `KRBTGT` double-rotation + **S3 Object Lock WORM** clean-room recovery, and the architectural bridge to AI & Agentic Security (Ch 12).
- **Lab:** `IrDetectionAndForensicsLab` — Interactive Step-0 POE simulator covering Falco eBPF + PICERL volatility preservation, Sigma Detection-as-Code CI replay, and ransomware clean-room recovery.

### Ch 12 · AI, LLM & Agentic Security: Adversarial ML, Supply Chain & Capability Quarantine (`10-ai-llm-agentic-security`)
- **Module ID:** `sec-10-ai-agentic-sec`
- **Prerequisites:** Ch 1, 3, 4, 7, 10 & 11 (`sec-01-threat-modeling`, `sec-03-access-control`, `sec-11-formal-models-mac-ifc`, `sec-09-api-deser-races`, `sec-07-supply-chain`, `sec-08-ir-and-ai-sec`)
- **Topics & Depth:**
  - ML & Agent trust boundaries: why untrusted pixels, RAG documents, and MCP tool outputs collide with privileged weights and system prompts on a shared numeric/attention plane.
  - Formal Adversarial ML threat models (**FGSM / PGD** evasion, **Model Extraction**, **Membership Inference** + Differential Privacy, **Data/Weight Poisoning**) and **Information-Flow Non-Interference** for agents.
  - Model supply-chain RCE (**`torch.load` / `pickle` `__reduce__`** vs. **`safetensors`** JSON-header zero-copy layout), **RAG corpus & cross-session memory poisoning** (`PoisonedRAG`), **`MCP` tool-calling Confused Deputy** chains (`GitHub`/`Slack` repo poisoning → secret exfiltration / markdown-image channels), and **GCG adaptive suffixes / Crescendo multi-turn jailbreaks** vs. utility/latency cliffs.
  - 2024–2026 SOTA & Production: **`CaMeL` (Dual-LLM Privileged Planner + Quarantined Reader + Provenance Capability Enforcer)**, **Instruction Hierarchy** (OpenAI 2024), **Constitutional Classifiers** (Anthropic 2025), ephemeral **`Firecracker`/`gVisor`** microVM tool sandboxes, **MCP least-privilege gateways** (OPA + HITL), prompt-taint OpenTelemetry spans, and automated red-teaming (**`Garak`**).
- **Lab:** `AgenticCamelSecurityLab` — Interactive Step-0 POE simulator tracing `torch.load` pickle RCE, RAG/memory poisoning → MCP exfiltration, CaMeL Dual-LLM capability quarantine, and data-dependent HITL sink gating.
