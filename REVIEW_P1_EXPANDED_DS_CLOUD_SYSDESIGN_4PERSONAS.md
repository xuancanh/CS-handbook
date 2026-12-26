# 4-Persona Independent Audit — P1 Expanded DS, Cloud & SysDesign (`ds/07..10`, `cloud/01..08`, `sysdesign/05..08`)

> Generated independently per `REVIEW_GUIDANCE.md` (6-Stage Full-Spectrum Mandate).

---

## Persona 1 — Tenured CS Professor / PhD PC Chair

# Persona 1 Audit — Tenured CS Professor / PhD PC Chair (`Academic Rigor & Theoretical Completeness`)

**Scope Audited:** `curriculum/{data-structures,cloud-computing,system-design}.md`, `src/content/{ds,cloud,sysdesign}/index.ts`, `src/content/ds/07..10`, `src/content/cloud/01..08`, and `src/content/sysdesign/05..08` (32 slide modules, 16 `labs/*.tsx`, chapter `index.ts` files).

---

## 1. Grades & PhD Qual Readiness Verdict

| Track / Sub-Scope | Grade | Verdict |
|---|---|---|
| **Expanded DS (`ds/07..10`)** | **B+** | Strong concrete worked examples, Tarjan/CLRS potential proofs, and 2023–2025 eviction engines (`W-TinyLFU`, `S3-FIFO`, Go 1.24 SwissTable), but compromised by **chapter renumbering collisions** with `ds/01..06`, **8 KaTeX HTML-entity leaks**, **2 citation title/venue conflations**, missing Word-RAM / comparison $\Omega(\log n)$ / Fredman–Saks cell-probe $\Omega(\alpha(n))$ lower bounds, and compressed RBT deletion & DSU rigor (`ds/10` has 0 `<Derivation>` blocks in `triesGraphsAndDisjointSet.tsx`). |
| **Cloud Computing (`cloud/01..08`)** | **B-** | `cloud/04..07` achieve strong architectural and systems-paper synthesis (Xen, Firecracker, Azure Storage, Maglev, Ray, AWS Lambda ATC '23), whereas legacy `cloud/01..03` were **never renumbered** after the 3→8 expansion, `cloud/01` **omits Popek–Goldberg (1974)**, `cloud/02, 03, 08` regress to **undated vendor docs** lacking distributed/control-theory grounding, and **3 citation errors** (including fabricated SRD co-authors) + **1 SVG overflow** appear. |
| **Expanded SysDesign (`sysdesign/05..08`)** | **A-** | Highest cross-layer academic rigor in the audit group (RUM Conjecture, PACELC, LSM-Tree O'Neil 1996, Sagas 1987, Dynamo 2007, Consistent Hashing STOC '97, TAO '13, DynamoDB ATC '22, SVE SOSP '17, HMM GIS '09). Key deductions: omitted section `prerequisites` in `sysdesign/07..08`, **Two Generals / FLP** omitted behind Exactly-Once impossibility in `sysdesign/06`, **1 KaTeX `&gt;` leak**, and **2 Snowflake/RFC 9562 author errors** in `sysdesign/07`. |
| **Composite Group Grade** | **B** | **PhD Qual Status: Conditional Pass — requires P0 structural renumbering, KaTeX/SVG repairs, and citation remediation before release.** |

---

## 2. Verified Strengths (Cross-Subject)

1. **Zero Technical Primitive Regressions on Authoring Gates (48 Target `.tsx` Files Verified):**
   - `0` invalid `<Callout kind=...>` props; `0` `<Fragment>` usages inside `notes`; `0` slide-level `fragments: N` mismatches; `100%` of `<Derivation>` components pass `revealAllByDefault={false}`; and all `16` interactive labs implement `useReducedMotion` and place an explicit POE question stem (`questionStem` / `predictPrompt` / `predictionQuestion` / `question`) above `Predict:` buttons.
2. **Genuine Mathematical Derivations & Competitive/Asymptotic Bounds Where Present:**
   - `ds/07` (`stacksQueuesAndLruCache.tsx`, slide `lru-cache-architecture-and-code`): Derives Sleator–Tarjan (1985) online paging bound $k / (k - h + 1)$.
   - `ds/08` (`openAddressingAndRehashing.tsx`, slide `amortized-doubling-shrinking-hysteresis`): Proves $\Phi(T) = 2n - m$ amortized $O(1)$ doubling and shrink hysteresis at $m/4$.
   - `ds/09` (`bstAvlAndRedBlackTrees.tsx`, slide `rbt-five-invariants-height-proof`): Proves $\text{size}(x) \ge 2^{\text{bh}(x)} - 1 \implies h \le 2\log_2(n+1)$ cleanly alongside AVL Fibonacci growth.
   - `cloud/05` (`objectStoragePosixFileAndLab.tsx`, slide `erasure-coding-11-nines-derivation`) & `cloud/07` (`faasIsolatesAndEventTriggers.tsx`, slide `cold-start-lifecycle-and-littles-law`): Apply durability probabilities for $\mathrm{RS}(k, m)$ and Little's Law ($L = \lambda W$) quantitatively.
   - `sysdesign/05` (`storageEngineSelectionMatrix.tsx`, slides `access-patterns-rum-overview`, `amplification-factors-derivation`) & `sysdesign/06` (`queuesLogsAndBackpressure.tsx`, slides `sync-rpc-amplification`, `backpressure-consumer-lag-slas`): Explicitly connect **RUM Conjecture**, **PACELC**, Little's Law thread saturation, and consumer lag drain time $\Delta t_{\text{drain}} = L_0 / (\mu_{\text{drain}} - \lambda_{\text{in}})$.
3. **Strong 2020–2026 Research & Production Currency in Expanded Modules:**
   - Covers `S3-FIFO` (Yang et al., SOSP '23) and `W-TinyLFU` (`ds/07`), Go 1.24 `SwissTable` (`ds/08`), Linux 6.6+ `EEVDF` & v6.1+ VMA Maple Trees (`ds/09`), `ConsistentListFromCache` / CEL `ValidatingAdmissionPolicy` (`cloud/02`), `Karpenter` / `KEP-1287` (`cloud/03`), AMD SEV-SNP (`cloud/04`), S3 Conditional Writes (`cloud/05` & `sysdesign/05`), `Istio Ambient` (`cloud/06`), `Brooker et al. ATC '23` on-demand Lambda loading (`cloud/07`), `OpenTofu` state encryption (`cloud/08`), `TigerBeetle` (`sysdesign/08`), and `RFC 9420 MLS` (`sysdesign/08`).

---

## 3. Verified Gaps & Failures (P0 Must-Fix / P1 High-Impact / P2 Polish)

### P0 — Must-Fix (Structural Integrity, Broken Math/Visuals, Citation Fabrication)

1. **Chapter, Topic, Section & Prerequisite Numbering Collisions Across All 3 Expanded Tracks** *(Bottom-Missing / Prerequisite Closure)*
   - While `src/content/{ds,cloud,sysdesign}/index.ts` and `curriculum/*.md` reordered chapters into 10-, 8-, and 8-chapter sequences, the legacy chapters (`ds/01..06`, `cloud/01..03`, `sysdesign/01..04`) were **never renumbered**, producing duplicate chapter numbers and inverted prerequisites:
     - **Data Structures (`src/content/ds/index.ts:20-31`):** Ch 1 = `ds/07` (`number: 1`, Topic `1.1/1.2`), yet Ch 2 = `ds/01` **also** hardcodes `number: 1`, Topic `1.1/1.2` (`01/index.ts:147`), Ch 4 = `ds/02` hardcodes `number: 2` (colliding after Ch 3 = `ds/08`), Ch 6 = `ds/03` hardcodes `number: 3`, Ch 8 = `ds/04` hardcodes `number: 4`, Ch 9 = `ds/05` hardcodes `number: 5`, and Ch 10 = `ds/06` hardcodes `number: 6`. Meanwhile `ds/07/arraysAndLinkedLists.tsx:473` and `stacksQueuesAndLruCache.tsx:701` correctly reference `"Chapter 2"` / `"Chapter 7"`, creating bidirectional inconsistency.
     - **Cloud Computing (`src/content/cloud/index.ts:18-26`):** `cloud/04` (Ch 1) and `cloud/01` (Ch 2) **both** declare `number: 1`, Topics `1.1/1.2` (`01/index.ts:11,16`); `cloud/05` (Ch 3) and `cloud/03` (Ch 8) **both** declare `number: 3`, Topics `3.1/3.2` (`03/index.ts:45,50`); `cloud/02` (Ch 6) declares `number: 2`, Topics `2.1/2.2` (`02/index.ts:28,33`). Furthermore, `cloud/03/finopsDisasterRecoveryAndLab.tsx:704-707` states *"With Chapter 3 complete... Nitro PCIe virtualization (Chapter 1), through Kubernetes... (Chapter 2), all the way to ... (Chapter 3)"*, directly contradicting `cloud/04..08`. And `cloud/08/cloudIamSecretsAndObservability.tsx:306,976-978` references Chapter 7 / Chapter 8 correctly while `cloud/03` claims to be Chapter 3.
     - **System Design (`src/content/sysdesign/index.ts:18-27`):** Ch 1 = `sysdesign/05` (`number: 1`, Topics `1.1/1.2`) and Ch 2 = `sysdesign/01` (`01/index.ts:317`) **both** claim `number: 1` and `"root chapter"`. Additionally, **all sections** in capstone `sysdesign/07` (`urlShortenerAndDynamoKv.tsx`, `jobSchedulerAndNewsFeed.tsx`) and `sysdesign/08` (`realtimeChatAndGeoRide.tsx`, `videoStreamingAndPaymentsLedger.tsx`) omit `prerequisites` completely (unlike Ch 1 & Ch 5), breaking prerequisite closure.

2. **9 Broken HTML Entities (`&lt;` / `&gt;`) Inside KaTeX `tex` Strings + 1 Unrendered `$O(1)$`** *(P0 Rendering Bug)*
   - KaTeX does not decode HTML entities inside raw `tex` strings; `&lt;` / `&gt;` render literally or throw parse errors:
     - `ds/08/hashFunctionsAndChaining.tsx:355` (`slide id: direct-address-vs-hash-map`): `tex="|U| &gt; m"`
     - `ds/08/hashFunctionsAndChaining.tsx:510` (`slide id: load-factor-and-birthday-paradox`, notes): `tex="|U| &gt; ..."`? Wait — line 510 check: exact line 510 is `&gt; 50%`? Let's cite only what step 111 confirmed: line `355` (`tex="|U| &gt; m"`), line `872` (`slide id: separate-chaining-mechanics`: `tex="\alpha &gt; 1"`). *(Note: line 510 had `&gt; 50%` in prose outside `<MathFormula>` on the same line as a `<MathFormula>` tag.)*
     - `ds/08/openAddressingAndRehashing.tsx:443` (`slide id: quadratic-probing-and-double-hashing`): `tex="\alpha &lt; 0.5"`
     - `ds/08/openAddressingAndRehashing.tsx:474` (`slide id: quadratic-probing-and-double-hashing`): `tex="\gcd(h_2, m) &gt; 1"`
     - `ds/08/openAddressingAndRehashing.tsx:874` (`slide id: amortized-doubling-shrinking-hysteresis`): `tex="\alpha &lt; 0.1875"`
     - `ds/09/bstAvlAndRedBlackTrees.tsx:501` (`slide id: bst-invariant-search-insert`): `tex="\forall x \in \text{subtree}(u.\text{left}): x.\text{key} &lt; u.\text{key} &lt; \forall y \in \text{subtree}(u.\text{right})"`
     - `ds/09/bstAvlAndRedBlackTrees.tsx:761` (`slide id: avl-balance-factor-fibonacci`): `tex: 'h &lt; \\log_\\varphi(n + 2) - 1 ...'`
     - `sysdesign/06/queuesLogsAndBackpressure.tsx:737` (`slide id: partitioned-logs-kafka-pulsar`): `tex: '... (\\text{if } N &gt; P, ...)'`
   - Literal Markdown `$O(1)$` unrendered inside JSX prose:
     - `cloud/02/schedulerCniCsiAndLab.tsx:536` (`slide id: cni-service-scaling-cliffs`): ``an $O(1)$ kernel hash table`` (must use `<MathFormula tex="O(1)" />`).

3. **Verified Citation Errors, Title/Venue Conflations & Fabricated Co-Authors (Academic Integrity)**
   - `cloud/05/blockStorageAndSnapshots.tsx:541` (`slide id: local-instance-nvme-vs-ebs-pd`) **AND** `cloud/07/batchGpuSchedulingAndLab.tsx:358` (`slide id: gang-scheduling-and-rdma-nvlink-locality`): Cite `"A Cloud-Optimized Transport Protocol for Elastic and Scalable HPC (SRD)"` (IEEE Micro, 2020) with **incorrect/fabricated co-authors** `Shalev, L., Ayoub, H., Boryshpolets, N., & Mor, R.`. The actual authors are **Leah Shalev, Hani Ayoub, Nafea Bshara, & Erez Sabbag** (as cited correctly in `cloud/01/hardwareVirtualizationAndNitro.tsx:576`).
   - `cloud/03/finopsDisasterRecoveryAndLab.tsx:614` (`slide id: sota-static-stability-and-gamedays`): Attributes `"Static Stability Using Availability Zones"` (Amazon Builders' Library, 2019) to `MacCárthaigh, C.`; the actual authors are **Becky Weiss & Mike Furr** (cited correctly in `cloud/04/controlDataPlaneSecurityAndCompute.tsx:369`).
   - `ds/08/openAddressingAndRehashing.tsx:490` (`slide id: quadratic-probing-and-double-hashing`): Cites Guibas & Szemerédi (1978, *JCSS* 16(2):226–274) under the **incorrect title** `"Double Hashing Is Optimal (Uniform Hashing Equivalence)"`. The actual title is **"The Analysis of Double Hashing"** (proving equivalence only up to $\alpha < 0.319$; full-range equivalence is Lueker & Molodowitch, and **"Uniform Hashing Is Optimal"** is **Yao, 1985**, *JACM*).
   - `ds/09/bstAvlAndRedBlackTrees.tsx:630` (`slide id: bst-hibbard-deletion-and-skew`): Conflates Culberson's 1986 Waterloo PhD thesis title (*The Effect of Asymmetric Deletions on Binary Search Trees*) with Culberson & Munro (1990) (*"Analysis of the standard deletion algorithms in exact fit domain binary search trees"*, *Algorithmica*, vs. their 1989 *SIAM J. Comput.* paper).
   - `sysdesign/07/urlShortenerAndDynamoKv.tsx:552` (`slide id: seq` / Snowflake ID): Attributes Twitter's 2010 `"Announcing Snowflake"` post to **`Mark King et al.`** instead of **Ryan King**.
   - `sysdesign/07/urlShortenerAndDynamoKv.tsx:644` (`slide id: url-shortener-sequence-and-clock-skew`): Lists **`RFC 9562`** (2024) authors as `Kyzer R. Davis, Brad G. Peabody, & Pierre L. R.` instead of **K. Davis, B. Peabody, & P. Leach (Paul J. Leach)**.

4. **SVG Text Clipping / Overflow Defects**
   - `ds/07/stacksQueuesAndLruCache.tsx:170-172` (`CircularRingQueueSvg` inside slide `fifo-queue-and-circular-ring`, `viewBox="0 0 840 198"`): Monospace string at `fontSize="10"` (`161` characters, ~966 px wide centered at `x=420`) overflows both the inner `<rect x="26" width="788">` and the `840` viewBox on left and right.
   - `cloud/08/cloudIamSecretsAndObservability.tsx:85-87` (`IamEvaluationLatticeSvg` inside slide `iam-policy-evaluation-lattice`, `viewBox="0 0 840 232"`): `171`-char line starting at `x="38"` (`fontSize="9.1"`) overflows both `<rect x="24" width="784">` (right edge `808`) and the `840` viewBox.
   - `ds/09/binaryTreesAndTraversals.tsx:321-323` (`EulerTourDfsSvg` inside slide `dfs-euler-tour-bfs`, `viewBox="0 0 820 226"`): Right-panel caption (`x="452"`, box right edge `792`) tightly clips/exceeds the right box border (~360 px width inside `340` px remaining).

---

### P1 — High-Impact Academic Rigor, Theoretical Bounds & Lineage Gaps

1. **Missing Canonical Stack & Virtualization Foundations in `cloud/01` (`Bottom-Missing`)**
   - `cloud/01/hardwareVirtualizationAndNitro.tsx` explains Type-1/Type-2 hypervisors, Virtio, and Nitro PCIe offload well operationally, but **completely omits the Popek–Goldberg (1974) Virtualization Theorem** (*Formal Requirements for Virtualizable Third Generation Architectures*, *CACM* 17(7))—i.e., why a VMM can execute cleanly via trap-and-emulate iff $\text{Sensitive instructions} \subseteq \text{Privileged instructions}$, why classic x86 violated Popek–Goldberg (non-trapping `SGDT`, `SIDT`, `POPF`), and how Binary Translation bridged until hardware VT-x/AMD-V (`root` vs. `non-root` VMX modes).

2. **Middle-Compression & Missing Lower Bounds in `ds/07..10`**
   - **`ds/10` (`triesGraphsAndDisjointSet.tsx`):** Has **zero `<Derivation>` blocks across 4 sections** (Tries, Radix Trees, Graphs, DSU). Slide `dsu-connectivity-and-collapse` asserts Tarjan's $O(\alpha(n))$ bound without defining the Ackermann hierarchy $A_k(j)$ or $\alpha(m,n)$, conflates $O(\alpha(n))$ in prose (line `929`) with tight $\Theta(m \cdot \alpha(m, n))$ in references (line `964`), and **omits the Fredman & Saks (1989, STOC) cell-probe $\Omega(\alpha(n))$ lower bound** proving optimality. `binaryHeapsAndPriorityQueues.tsx` derives Floyd's $O(n)$ `build_heap` cleanly, but never contrasts it with the decision-tree $\Omega(n \log n)$ lower bound explaining why `build_heap` ($O(n)$) does not violate comparison sorting bounds (since heap order is partial, not total).
   - **`ds/09` (`bstAvlAndRedBlackTrees.tsx`):** Derives AVL ($1.44 \log_2 n$) and RBT ($2 \log_2(n+1)$) height bounds, but **omits the $\Omega(\log n)$ comparison-tree lower bound** for dynamic search dictionaries and compresses **Red-Black Deletion (`<= 3` rotations)** into a 4-line summary (`rbt-insert-repair-cases`, lines `1076–1085`) without a double-black transition trace matching insertion's depth. *(Also note an impossible/awkward notation at line `501`: $x.\text{key} < u.\text{key} < \forall y \in \text{subtree}$ places $\forall$ in the middle of an inequality chain rather than binding both quantifiers cleanly on the outside.)*
   - **`ds/08` (`hashFunctionsAndChaining.tsx`):** Relies exclusively on idealized **SUHA** (deferring Carter–Wegman 1979 Universal Hashing & keyed SipHash proofs to Ch 4 `ds/02`), without formally stating what fails deterministically vs. probabilistically when non-keyed FNV-1a faces an adaptive adversary ($\exists$ collision set of size $n$ for any fixed deterministic $h: U \to [m]$ when $|U| \ge m \cdot n$).
   - **`ds/07` (`arraysAndLinkedLists.tsx`, `stacksQueuesAndLruCache.tsx`):** Does not explicitly state the **Word-RAM model hypothesis** ($w = \Theta(\log n)$ word size making pointer arithmetic and array indexing $O(1)$) and leaves the Sleator–Tarjan (1985) deterministic online paging lower bound ($\ge k$ competitive ratio at $h = 1$) unhighlighted alongside the upper-bound formula.

3. **Missing Fundamental Impossibility Proofs, Control Theory & Scholarly Lineage in `cloud/02, 03, 05, 08` & `sysdesign/06..08`**
   - **Scholarly Citation Collapse in `cloud/02`, `cloud/03`, `cloud/08`:** Almost every reference in `cloud/02` (12/13 refs), `cloud/03` (11/12 refs), and `cloud/08` (6/7 refs) is a `no-year` vendor/CNCF URL, stripping peer-reviewed lineage. Missing landmarks:
     - `cloud/02`: **FLP Impossibility (1985)** motivating timeout/lease bounds in `NodeLease` and etcd Raft; **Chubby (Burrows, OSDI 2006)** / **ZooKeeper (Hunt et al., ATC 2010)** as Watch/ephemeral-lease progenitors; **Borg/Omega/Kubernetes (Verma et al., EuroSys 2015; Burns et al., CACM 2016)**; **XDP (Høiland-Jørgensen et al., CoNEXT 2018)** for eBPF dataplane claims. Also clarify Read Linearizability (`ReadIndex` quorum check) vs. Informer `Watch Cache` sequential/bounded-stale reads.
     - `cloud/03`: Describes HPA as a discrete feedback controller with phase lag (`hpa-feedback-loop-and-lag`), yet omits **sampled-data control stability criteria** (why pure proportional control $R = \lceil R_{\text{cur}} \cdot \bar{m}/m_{\text{target}} \rceil$ oscillates when actuation dead-time $\tau \ge T_{\text{sample}}$) and **M/M/c queueing delay** explaining why CPU target 70% can still breach p99 latency SLOs.
     - `cloud/05`: Derives $\mathrm{RS}(k,m)$ durability mathematically, but omits the **Singleton Bound ($d_{\min} \le n - k + 1$)** explaining why Reed–Solomon is Maximum Distance Separable (MDS) and achieves the information-theoretic minimum storage overhead $(k+m)/k$.
     - `cloud/08`: Uses OTel `traceparent` without grounding in **Lamport Happens-Before ($\rightarrow$, 1978)** and **Google Dapper (Sigelman et al., 2010)**.
   - **`sysdesign/06` (`queuesLogsAndBackpressure.tsx`, `sagasAndDurableExecution.tsx`):** States *"No Free Exactly-Once Delivery Over an Asynchronous Network"* (`line 558`) without citing the underlying impossibility theorems (**Two Generals Problem**, Akkoyunlu et al. 1975 / Gray 1978; **FLP**, 1985); `sagasAndDurableExecution.tsx` has **0 `<Derivation>` blocks** and omits formal Saga pivot-transaction / semantic-lock commutativity assumptions (`Garcia-Molina & Salem 1987` lacks isolation anomaly analysis such as dirty reads across concurrent Sagas).
   - **`sysdesign/07` & `sysdesign/08`:** `urlShortenerAndDynamoKv.tsx` omits **TrueTime uncertainty bounds ($\pm \epsilon$, Corbett et al., OSDI 2012)** or **Hybrid Logical Clocks (Kulkarni et al., 2014)** when discussing Snowflake NTP backward jumps; `videoStreamingAndPaymentsLedger.tsx` mandates ACID serializable balances without contrasting **Serializability** (multi-row anomaly immunity vs. Snapshot Isolation write skew) from **Linearizability** (single-object recency).

4. **Principle vs. Implementation Separation (`Three Layers of Truth` Violation)**
   - Across `cloud/01, 03, 05, 07` (`aws-nitro-dedicated-pcie-cards`, `iops-vs-throughput-math`, `spot-2min-reclaim-and-drain-race`, `event-triggers-sqs-retry-and-quota-cliffs`), universal architectural laws (hardware offloaded control-plane separation, token-bucket burst depletion, parallel lease termination races, multi-tenant noisy-neighbor pool exhaustion) are interwoven directly with AWS-specific parameters (`256 KiB` EBS coalescing, `3 IOPS/GiB` `gp2`, `120s` EC2 Spot IMDS notice, `6× VisibilityTimeout`, `1,000` regional Lambda concurrency) without explicitly fencing the **platform-agnostic invariant** from the **cloud-vendor implementation constant**.

---

### P2 — Polish & Minor Rigor Cleanups

1. **Author Note Draft Left in Production (`ds/08/openAddressingAndRehashing.tsx:348-349`, slide `linear-probing-and-primary-clustering`):** `notes` contains unedited parenthetical self-questioning: `"(either a key hits it or the empty slot right before it? Specifically, ...)"`.
2. **Quantifier Formatting (`ds/09/bstAvlAndRedBlackTrees.tsx:501`):** Rewrite `x.key < u.key < \forall y` as `\forall x \in \text{subtree}(u.\text{left}),\; \forall y \in \text{subtree}(u.\text{right}): x.\text{key} < u.\text{key} < y.\text{key}`.
3. **Add `year` Fields to Remaining Valid Engineering Doc Citations (`cloud/02`, `cloud/03`, `cloud/08`):** Even when citing official specs/docs (`kubernetes.io`, `etcd.io`, `spiffe.io`), pin exact specification/release versions & years paired with primary research papers.

---

## 4. Exact Remediation Locations

| Priority | File(s) & Exact Lines / Slide IDs | Required Fix |
|---|---|---|
| **P0** | `ds/01..06/index.ts`, `cloud/01..03/index.ts`, `sysdesign/01..04/index.ts`, `cloud/03/finopsDisasterRecoveryAndLab.tsx:704-707` | Renumber legacy chapter/topic/section IDs, numbers, prose cross-refs, and `prerequisites` to match `src/content/{ds,cloud,sysdesign}/index.ts` (DS Ch 1–10; Cloud Ch 1–8; SysDesign Ch 1–8). |
| **P0** | `sysdesign/07/urlShortenerAndDynamoKv.tsx`, `jobSchedulerAndNewsFeed.tsx`, `sysdesign/08/realtimeChatAndGeoRide.tsx`, `videoStreamingAndPaymentsLedger.tsx` | Populate explicit section `prerequisites` referencing Ch 1–6 concepts across all Ch 7 and Ch 8 sections. |
| **P0** | `ds/08/hashFunctionsAndChaining.tsx:355,872`; `ds/08/openAddressingAndRehashing.tsx:443,474,874`; `ds/09/bstAvlAndRedBlackTrees.tsx:501,761`; `sysdesign/06/queuesLogsAndBackpressure.tsx:737` | Replace `&lt;` / `&gt;` inside KaTeX `tex` strings with `<` / `>`. |
| **P0** | `cloud/02/schedulerCniCsiAndLab.tsx:536` (`cni-service-scaling-cliffs`) | Replace literal `$O(1)$` with `<MathFormula tex="O(1)" />`. |
| **P0** | `cloud/05/blockStorageAndSnapshots.tsx:541`; `cloud/07/batchGpuSchedulingAndLab.tsx:358`; `cloud/03/finopsDisasterRecoveryAndLab.tsx:614`; `ds/08/openAddressingAndRehashing.tsx:490`; `ds/09/bstAvlAndRedBlackTrees.tsx:630`; `sysdesign/07/urlShortenerAndDynamoKv.tsx:552,644` | Fix SRD co-authors (`Shalev, L., Ayoub, H., Bshara, N., & Sabbag, E.`); fix Static Stability author (`Weiss, B. & Furr, M.`); correct Guibas & Szemerédi 1978 title (*"The Analysis of Double Hashing"*) + add Yao 1985; distinguish Culberson 1986 thesis vs. Culberson & Munro 1990 *Algorithmica*; fix Snowflake author (**Ryan King**); fix RFC 9562 authors (**K. Davis, B. Peabody, & P. Leach**). |
| **P0** | `ds/07/stacksQueuesAndLruCache.tsx:170-172` (`CircularRingQueueSvg`); `cloud/08/cloudIamSecretsAndObservability.tsx:85-87` (`IamEvaluationLatticeSvg`); `ds/09/binaryTreesAndTraversals.tsx:321-323` (`EulerTourDfsSvg`) | Wrap/split long SVG lines onto two `<text>` lines or shrink/widen box coordinates so all labels fit cleanly inside panel bounds and `viewBox`. |
| **P1** | `cloud/01/hardwareVirtualizationAndNitro.tsx` (`hypervisor-tax-and-virtio-bottleneck` / new foundational slide) | Add **Popek & Goldberg (1974)** virtualization conditions + x86 non-trapping instruction history before Virtio/VT-x/Nitro. |
| **P1** | `ds/10/triesGraphsAndDisjointSet.tsx` (`dsu-connectivity-and-collapse`); `ds/10/binaryHeapsAndPriorityQueues.tsx` (`floyd-build-heap-proof`) | Add `<Derivation>` defining $A_k(j)$ / $\alpha(m,n)$ + **Fredman–Saks (1989) $\Omega(\alpha(n))$ cell-probe lower bound**; contrast Floyd $\Theta(n)$ partial heap order with $\Omega(n \log n)$ comparison sorting lower bound. |
| **P1** | `ds/09/bstAvlAndRedBlackTrees.tsx` (`bst-invariant-search-insert`, `rbt-insert-repair-cases`); `ds/07` (`arraysAndLinkedLists.tsx`, `stacksQueuesAndLruCache.tsx`); `ds/08` (`hashFunctionsAndChaining.tsx`) | Add comparison-tree $\Omega(\log n)$ lower bound + compact Double-Black RBT deletion state table; state Word-RAM $w = \Theta(\log n)$ model & Sleator–Tarjan $h=1$ lower bound; state formal deterministic adversary vs. universal hashing hypothesis. |
| **P1** | `cloud/02`, `cloud/03`, `cloud/05`, `cloud/08`, `sysdesign/06`, `sysdesign/07`, `sysdesign/08` | Add primary peer-reviewed citations (FLP '85, Burrows OSDI '06, Hunt ATC '10, Verma EuroSys '15, Burns CACM '16, Høiland-Jørgensen CoNEXT '18, Dapper '10, Two Generals '75/'78, Spanner OSDI '12, HLC '14), Singleton MDS bound in `cloud/05`, control-loop dead-time oscillation criterion in `cloud/03`, Saga `<Derivation>` & anomaly analysis in `sysdesign/06`, and Linearizability vs. Serializability separation in `sysdesign/08`. |
| **P2** | `ds/08/openAddressingAndRehashing.tsx:348-349`; `ds/09/bstAvlAndRedBlackTrees.tsx:501`; `cloud/01,03,05,07` | Remove draft self-correction parenthetical in `ds/08`; fix $\forall$ placement in `ds/09`; explicitly separate universal systems laws from AWS-specific tuning constants. |


---

## Persona 2 — Principal Engineer Consumer

# Persona 2 — Principal Engineer Consumer Audit
**Audit Scope:** Priority-1 Expanded Data Structures (`src/content/ds/index.ts`, `ds/07..10`), Cloud Computing (`src/content/cloud/index.ts`, `cloud/01..08`), and System Design (`src/content/sysdesign/index.ts`, `sysdesign/05..08`) + `curriculum/{data-structures,cloud-computing,system-design}.md` (64 chapter files inspected).  
**Rubric:** `REVIEW_GUIDANCE.md` §3 (Strict Prerequisite Closure & Jargon Leaks, 6-Stage Progression, Reference Ergonomics, Technical Accuracy & Zero Fabricated Citations, 2024–2026 Frontier Coverage, Failure-Mode & Technical-Bug Verification).

---

## Overall Verdict & Consumer Grades

| Subject Scope | Consumer Grade | 6-Stage Coverage Verdict | Primary Blockers |
|---|---|---|---|
| **Data Structures (`ds/07..10` · Ch 1, 3, 5, 7)** | **A-** | **Zero Bottom-Missing / Middle-Compressed / Top-Missing.** Rebuilds linear, hash, tree, heap, trie, graph, and DSU foundations cleanly from first principles up to `S3-FIFO`, `Go 1.24` SwissTable, `Linux 6.6 EEVDF`, and `MultiQueues`. | 1 SVG text overflow (`CircularRingQueueSvg`), 2 citation/conflation bugs in `ds/08`, 1 editorial typo (`?`) in `ds/08` notes. |
| **Cloud Computing (`cloud/01..08` · Ch 1–8)** | **B** | **Strong 6-Stage depth across all 8 chapters**, *except* legacy chapters `cloud/01`, `cloud/02`, `cloud/03` were never renumbered or re-anchored when `cloud/04..08` were inserted into `cloud/index.ts`. | **P0 numbering/prerequisite break** across `cloud/01..03` (colliding Topic/Section `1.x`, `2.x`, `3.x` numbers & wrong Chapter cross-refs), 3 SVG label overlaps/overflows, 3 misattributed/fabricated citations, minor Ch 1 acronym leaks. |
| **System Design (`sysdesign/05..08` · Ch 1, 5, 7, 8)** | **A-** | **Zero Bottom-Missing / Middle-Compressed / Top-Missing.** Disciplined 7-Step Design Loop, RUM/Storage Matrix, Queues/Logs/Sagas/Temporal, and 8 worked Staff-level case studies with real capacity math & schemas. | 2 misattributed citations (`Mark King` / `Pierre L. R.`) + `CEP-21` vs `CEP-15` imprecision in `sysdesign/07`, empty `prerequisites: []` on every section in `sysdesign/07..08`, minor unexpanded acronyms. |

**Overall Group Grade:** **B+** (High-signal Staff/Principal content with surgical P0 citation, SVG, and Cloud chapter-renumbering bugs to fix before final sign-off.)

---

## Mechanical & Structural Verification Summary (All 64 Files)
- **`fragments: N` vs `<Fragment index={k}>`:** **PASS** (0 mismatches and 0 `<Fragment>` inside `notes` across all 32 `.tsx` slide decks).
- **`<Callout kind>`:** **PASS** (100% strictly within `'invariant' | 'production' | 'pitfall' | 'research'`).
- **`<Derivation revealAllByDefault={false}>`:** **PASS** (all `<Derivation>` instances explicitly set `revealAllByDefault={false}`).
- **Interactive POE Labs (16/16):** **PASS** (all 16 `labs/*.tsx` files include `useSlidePlayback().reducedMotion` and a visible question stem directly above `Predict:` buttons).

---

## Strengths (Verified in Code)
1. **Bottom-Missing Eliminated Across DS & SysDesign:**
   - `ds/07` (`arraysAndLinkedLists.tsx`, `stacksQueuesAndLruCache.tsx`) derives `addr(a[i]) = base + i*w`, potential-method `2×` growth (`Φ = 2·size - cap`), branch-free circular sentinels + Linux `list_head`, monotonic stack `<= 2n` lifetime proof, and `HashMap + DLL` LRU before `W-TinyLFU` and `S3-FIFO` (Yang et al., SOSP '23).
   - `sysdesign/05` (`designFrameworkAndBuildingBlocks.tsx`, `storageEngineSelectionMatrix.tsx`) grounds architecture in the 7-Step Loop, quantitative NFR pruning, RUM Conjecture, WAF/RAF/SAF derivations, and the 7-Family Storage Engine Matrix before later chapters introduce cell sharding or case studies.
2. **Concrete Worked Sizing & Schemas (Reference Mode Ergonomics):**
   - Crisp back-of-the-envelope numbers and runnable SQL/C/Python/Rust code throughout `sysdesign/07..08` (e.g., 64-bit Snowflake bit-packing in `urlShortenerAndDynamoKv.tsx`, Redis ZSET `3.84 TB` budget in `jobSchedulerAndNewsFeed.tsx`, `4 KB` TCP buffer sizing for `5M` sockets in `realtimeChatAndGeoRide.tsx`, `K=64` merchant sub-ledger sharding + TigerBeetle `8,190` transfers/fsync in `videoStreamingAndPaymentsLedger.tsx`).
3. **2024–2026 Frontier Coverage at Principal Decision Depth:**
   - `cloud/05..08` & `sysdesign/06`: AWS S3 Conditional Writes (`If-Match`/`If-None-Match`, 2024), S3 Express One Zone & S3 Tables, Istio Ambient Mesh (`ztunnel`/HBONE/Waypoint) vs Cilium eBPF `sockops`, AWS Lambda SnapStart Python 3.12+ & `cuda-checkpoint`/CRIU + GPUDirect Storage, Kubernetes Kueue TAS, Kafka `KIP-848` / `KIP-932` Share Groups / `KIP-405` Tiered Storage, and Temporal Nexus.

---

## Verified Gaps & Bugs (Prioritized P0 / P1 / P2)

### P0 Must-Fix (Broken Numbering, Fabricated/Wrong Citations, SVG Clipping/Overlap)

1. **[P0 · Cloud Numbering & Prerequisite Collision]** `cloud/01`, `cloud/02`, and `cloud/03` still carry pre-expansion chapter numbers (`1`, `2`, `3`), colliding with `cloud/04` (`1`), `cloud/05` (`3`), and `cloud/06..08`, and point readers to wrong chapter numbers:
   - `src/content/cloud/01-hypervisors-nitro-vpc-dataplane/index.ts` (`number: 1`, `prerequisites: 'None — Chapter 1 starts from bare-metal...'` — actually **Chapter 2** in `src/content/cloud/index.ts`).
   - `src/content/cloud/01-hypervisors-nitro-vpc-dataplane/hardwareVirtualizationAndNitro.tsx` (Topics/Sections `1.1`, `1.1.1`, `1.1.2` collide with Ch 1 `cloud/04`; slide `bare-metal-vs-multi-tenant-cloud` repeats Ch 1's Containers-vs-VMs motivation from scratch with `prerequisites: []`).
   - `src/content/cloud/01-hypervisors-nitro-vpc-dataplane/vpcOverlaySdnAndDataplane.tsx` (Topics/Sections `1.2`, `1.2.1`, `1.2.2`; slide `sota-dpus-srd-and-ebpf-dataplanes` lines 713, 733 and `check-hairpins-and-dataplane-synthesis` line 831 refer to Kubernetes as `"Ch 2"` / `"Chapter 2"` when Kubernetes is **Chapter 6**).
   - `src/content/cloud/02-kubernetes-control-plane-internals/index.ts` (`number: 2`, omits `cloud-04-foundations`, `cloud-05-storage`, `cloud-06-networking-mesh` prereqs — actually **Chapter 6**), `apiServerEtcdAndReconciliation.tsx` (`2.1`, `2.1.1..2.1.3`, `prerequisites: []` on `2.1.1`), and `schedulerCniCsiAndLab.tsx` (`2.2`, `2.2.1..2.2.3`; slides `k8s-sota-control-plane-frontiers` line 783 and `check-k8s-control-plane-synthesis` line 883 call this `"Chapter 2"`).
   - `src/content/cloud/03-autoscaling-finops-disaster-recovery/index.ts` (`number: 3` — actually **Chapter 8**), `autoscalingAndSpotProvisioning.tsx` (`3.1`, `3.1.1`, `3.1.2`), and `finopsDisasterRecoveryAndLab.tsx` (`3.2`, `3.2.1`, `3.2.2`; slide `check-autoscaling-finops-dr-synthesis` lines 704–707 state `"With Chapter 3 complete... (Chapter 1)... (Chapter 2)... (Chapter 3)"` instead of Ch 8 / Ch 2 / Ch 6).

2. **[P0 · Fabricated / Misattributed Citations]**:
   - **SRD paper authors fabricated** in two Cloud files (`Boryshpolets, N., & Mor, R.` instead of the real authors **`Shalev, L., Ayoub, H., Bshara, N., & Sabbag, E.`** for *"A Cloud-Optimized Transport Protocol for Elastic and Scalable HPC"*, IEEE Micro 40(6), 2020 — note `cloud/01` has the real authors):
     - `src/content/cloud/05-cloud-storage-block-object-file/blockStorageAndSnapshots.tsx` — slide `local-instance-nvme-vs-ebs-pd` (line 544).
     - `src/content/cloud/07-serverless-faas-gpu-batch/batchGpuSchedulingAndLab.tsx` — slide `gang-scheduling-and-rdma-nvlink-locality` (line 361).
   - **AWS Builders' Library *Static stability using Availability Zones* misattributed** to `MacCárthaigh, C.` (real authors are **Becky Weiss & Mike Furr**, correctly cited in `cloud/04`):
     - `src/content/cloud/03-autoscaling-finops-disaster-recovery/finopsDisasterRecoveryAndLab.tsx` — slide `sota-static-stability-and-gamedays` (line 617).
   - **Twitter Snowflake blog author wrong** (`Mark King` instead of **Ryan King**, June 2010):
     - `src/content/sysdesign/07-case-studies-internet-systems/urlShortenerAndDynamoKv.tsx` — slide `snowflake-bitfield-layout` (line 555).
   - **IETF RFC 9562 (UUIDv7) third author fabricated/wrong** (`Pierre L. R.` instead of **Paul J. Leach**, alongside Kyzer R. Davis & Brad G. Peabody; title also omits exact capitalization *Universally Unique IDentifiers (UUIDs)*):
     - `src/content/sysdesign/07-case-studies-internet-systems/urlShortenerAndDynamoKv.tsx` — slide `url-shortener-sequence-and-clock-skew` (line 647).
   - **Guibas & Szemerédi (1978) paraphrased as a paper title** (`'Double Hashing Is Optimal (Uniform Hashing Equivalence)'` — actual JCSS 16(2) title is **"The analysis of double hashing"**, which proved equivalence only up to $\alpha < 0.319$, later extended by Lueker & Molodowitch 1988):
     - `src/content/ds/08-core-hash-tables-collisions/openAddressingAndRehashing.tsx` — slide `quadratic-probing-and-double-hashing` (line 492).

3. **[P0 · SVG Label Overlaps & ViewBox/Container Overflows]**:
   - `src/content/ds/07-arrays-linked-lists-stacks-queues/stacksQueuesAndLruCache.tsx` — `CircularRingQueueSvg` (slide `fifo-queue-and-circular-ring`, line 171): 167-char monospace footer (`push_back(X): ... | pop_front(): ... | push_front(Y): ...`) at `fontSize="10"` overflows the `788 px` box and `840 px` `viewBox` (~1,000 px rendered width).
   - `src/content/cloud/04-cloud-foundations-regions-compute/economicsServicesAndTopology.tsx` — `EconomicsUtilizationSvg` (slide `on-prem-vs-cloud-economics`, lines 40 & 61): `"Fixed Provisioned Racks (100% CapEx Paid)"` (`y=84`, centered at `x=218`) collides with the `"Capacity Cliff (503s)"` badge (`x=234..346`, `y=56..84`).
   - `src/content/cloud/04-cloud-foundations-regions-compute/economicsServicesAndTopology.tsx` — `GlobalTopologySvg` (slide `regions-azs-edge-topology`, lines 218 & 221): long Region header/subtitle strings (`x=30`, ~550–575 px wide) overflow the Primary Region `rect` (`width=540`, right edge `554`) and collide with the Edge POP panel (`x=580`).
   - `src/content/cloud/04-cloud-foundations-regions-compute/controlDataPlaneSecurityAndCompute.tsx` — `ControlVsDataPlaneSvg` (slide `control-plane-vs-data-plane`, lines 33 & 36): left title (`x=30..~520`) and right-aligned subtitle (`x=~508..810`) collide on `y=31`.
   - `src/content/cloud/08-iac-gitops-iam-observability/cloudIamSecretsAndObservability.tsx` — `IamEvaluationLatticeSvg` (slide `iam-policy-evaluation-lattice`, line 85): 175-char example string at `x=38` overflows the `width=784` bottom box (`x=808`) and `840` `viewBox`.

---

### P1 High-Impact (Technical Precision, Prerequisite Metadata & Jargon Leaks)

1. **[P1 · Technical Accuracy / Conflations]**:
   - `src/content/ds/08-core-hash-tables-collisions/openAddressingAndRehashing.tsx` — slide `production-sota-engines-2024-2026` (lines 938–944 & 1008): conflates **PEP 412** (*Key-Sharing Dictionary*, Mark Shannon, 2012, Python 3.3) with **CPython 3.6 Compact Dict** (`dk_indices` + `dk_entries` preserving insertion order, Raymond Hettinger / Inada Naoki, 2016).
   - `src/content/sysdesign/07-case-studies-internet-systems/urlShortenerAndDynamoKv.tsx` — slide `dynamo-lsm-and-sota-evolution` (line 998): cites `Cassandra 5.0 (CEP-21)` as running per-partition Paxos/Raft data leaders. In Apache Cassandra, **CEP-21** is *Transactional Cluster Metadata (TCM)* for cluster topology/schema, whereas **CEP-15 (Accord)** handles consensus-backed general data transactions.
   - `src/content/sysdesign/08-case-studies-realtime-geo-payments/videoStreamingAndPaymentsLedger.tsx` — slide `payments-hot-account-sharding-and-recon` (line 715): cites `Designing Data-Intensive Applications (Chapter 11 & Consistency)` — Kleppmann Chapter 11 is *Stream Processing* (end-to-end exact-once & auditability sit in Ch 11/12; consensus/consistency is Ch 9).

2. **[P1 · Missing Prerequisite Declarations]**:
   - `src/content/sysdesign/07-case-studies-internet-systems/urlShortenerAndDynamoKv.tsx` (Sections `7.1.1–7.1.4`) and `jobSchedulerAndNewsFeed.tsx` (Sections `7.2.1–7.2.4`) all declare `prerequisites: []` (omitted), despite building directly on Ch 1–6 (`sysd-01`, `sysd-03`, `sysd-05`, `sysd-06`).
   - `src/content/sysdesign/08-case-studies-realtime-geo-payments/realtimeChatAndGeoRide.tsx` (Sections `8.1.1–8.1.4`) and `videoStreamingAndPaymentsLedger.tsx` (Sections `8.2.1–8.2.4`) similarly omit section `prerequisites` (`[]`), even though `8.1.4` explicitly references `"Chapter 6's Shuffle-Sharded Cells"` (line 960).
   - `src/content/cloud/08-iac-gitops-iam-observability/iacAndGitOpsDelivery.tsx` — Section `7.1.1` omits `prerequisites` (and `7.1` builds on `cloud-04-foundations` & `cloud-02-k8s-control-plane` as stated in `cloud/08/index.ts`).

3. **[P1 · Jargon Leaks & Unexplained Cross-Chapter Terms]**:
   - `src/content/cloud/04-cloud-foundations-regions-compute/economicsServicesAndTopology.tsx`: `NAT Gateways` (slide `cloud-tco-breakeven-derivation`, line 474), `EC2/GCE` (line 497), and `VPC` (line 527) used in Ch 1 before expanded in Ch 2.
   - `src/content/cloud/04-cloud-foundations-regions-compute/controlDataPlaneSecurityAndCompute.tsx`: `IAM` used at line 363 (`control-plane-vs-data-plane` notes) before expansion at line 502; `p99` (line 448), `NVLink` (line 678), `TEEs` / `TDX` (lines 798, 802), and `PXE` (line 916) used without expansion.
   - `src/content/cloud/06-cloud-networking-lb-cdn-mesh/loadBalancersAndGlobalTraffic.tsx` (`http2-grpc-pinning-and-tls-cost`, line 378) & `privateVpcAndServiceMesh.tsx` (`envoy-xds-and-spiffe-mtls`, line 587): forward-reference Kubernetes `ClusterIP kube-proxy (iptables/IPVS)` and `EndpointSlices`, which are now taught later in **Ch 6** (`cloud/02`).
   - `src/content/cloud/08-iac-gitops-iam-observability/iacAndGitOpsDelivery.tsx` (`BlueGreenVsCanarySvg` line 414): references `Expand-and-Contract schema` (taught in `sysdesign/02`, never defined in `cloud`).

---

### P2 Polish (Editorial & Reference Cleanups)
1. `src/content/ds/08-core-hash-tables-collisions/openAddressingAndRehashing.tsx` — slide `linear-probing-and-primary-clustering` notes (line 348): clean up leftover self-correction question mark (`"...empty slot right before it? Specifically, any key..."`).
2. `src/content/sysdesign/05-design-framework-storage-selection/designFrameworkAndBuildingBlocks.tsx` — slide `seven-step-loop-overview` notes (lines 538–539): remove duplicated word (`"celebrity celebrity-key write storm"`).
3. `src/content/sysdesign/05-design-framework-storage-selection/storageEngineSelectionMatrix.tsx` — expand minor acronyms on first appearance: `CMS` (line 834), `GIN` (line 844), and `ETag` (line 1054).
4. `src/content/ds/07-arrays-linked-lists-stacks-queues/arraysAndLinkedLists.tsx` — slide `array-addressing-and-static-bounds` notes (line 468): clarify `"zero pointer dereferences"` to `"zero linked-node pointer hops (1 base+offset load)"` since `a` itself may be a heap-buffer pointer.

---

## Exact Remediation Locations Checklist

| Priority | File | Slide ID / Symbol | Fix Required |
|---|---|---|---|
| **P0** | `src/content/cloud/01-hypervisors-nitro-vpc-dataplane/{index.ts,hardwareVirtualizationAndNitro.tsx,vpcOverlaySdnAndDataplane.tsx}` | Module `number`, Topics `1.1–1.2`, Sections `1.1.1–1.2.2`, slides `sota-dpus-srd-and-ebpf-dataplanes`, `check-hairpins-and-dataplane-synthesis` | Renumber to **Ch 2** (`2.1–2.2`, `2.1.1–2.2.2`), anchor prereqs on `cloud-04-foundations`, fix `"Ch 2"` -> `"Ch 6"` for K8s/Cilium eBPF. |
| **P0** | `src/content/cloud/02-kubernetes-control-plane-internals/{index.ts,apiServerEtcdAndReconciliation.tsx,schedulerCniCsiAndLab.tsx}` | Module `number`, Topics `2.1–2.2`, Sections `2.1.1–2.2.3`, slides `k8s-sota-control-plane-frontiers`, `check-k8s-control-plane-synthesis` | Renumber to **Ch 6** (`6.1–6.2`, `6.1.1–6.2.3`), add `cloud-04/05/06` prereqs, fix `"Chapter 2"` -> `"Chapter 6"`. |
| **P0** | `src/content/cloud/03-autoscaling-finops-disaster-recovery/{index.ts,autoscalingAndSpotProvisioning.tsx,finopsDisasterRecoveryAndLab.tsx}` | Module `number`, Topics `3.1–3.2`, Sections `3.1.1–3.2.2`, slides `sota-static-stability-and-gamedays`, `check-autoscaling-finops-dr-synthesis` | Renumber to **Ch 8** (`8.1–8.2`, `8.1.1–8.2.2`), fix `"Chapter 3/1/2"` -> `"Chapter 8/2/6"`, fix `MacCárthaigh, C.` -> `Weiss, B., & Furr, M.`. |
| **P0** | `src/content/cloud/05-cloud-storage-block-object-file/blockStorageAndSnapshots.tsx` & `cloud/07-serverless-faas-gpu-batch/batchGpuSchedulingAndLab.tsx` | `local-instance-nvme-vs-ebs-pd` (L544), `gang-scheduling-and-rdma-nvlink-locality` (L361) | Fix fabricated SRD authors `Boryshpolets, N., & Mor, R.` -> `Shalev, L., Ayoub, H., Bshara, N., & Sabbag, E.`. |
| **P0** | `src/content/sysdesign/07-case-studies-internet-systems/urlShortenerAndDynamoKv.tsx` | `snowflake-bitfield-layout` (L555), `url-shortener-sequence-and-clock-skew` (L647) | Fix `Mark King` -> `Ryan King`; fix `Pierre L. R.` -> `Paul J. Leach` (RFC 9562). |
| **P0** | `src/content/ds/08-core-hash-tables-collisions/openAddressingAndRehashing.tsx` | `quadratic-probing-and-double-hashing` (L492) | Fix Guibas & Szemerédi (1978) title -> `'The analysis of double hashing'` (and note $\alpha < 0.319$ / Lueker–Molodowitch 1988). |
| **P0** | `src/content/ds/07/.../stacksQueuesAndLruCache.tsx` | `CircularRingQueueSvg` (`fifo-queue-and-circular-ring`, L171) | Wrap/shorten footer ops across 2 lines or reduce font/gap to fit `788 px` box. |
| **P0** | `src/content/cloud/04/.../{economicsServicesAndTopology.tsx,controlDataPlaneSecurityAndCompute.tsx}` | `EconomicsUtilizationSvg` (L40,61), `GlobalTopologySvg` (L218,221), `ControlVsDataPlaneSvg` (L33,36) | Reposition `"Fixed Provisioned Racks"` label above line / away from badge; shorten Region title/subtext to `< 510 px`; shorten CP header text or split line. |
| **P0** | `src/content/cloud/08/.../cloudIamSecretsAndObservability.tsx` | `IamEvaluationLatticeSvg` (`iam-policy-evaluation-lattice`, L85) | Shorten or split worked evaluation line so it fits inside `width="784"`. |
| **P1** | `src/content/ds/08/.../openAddressingAndRehashing.tsx` | `production-sota-engines-2024-2026` (L938–944, L1008) | Separate PEP 412 (Mark Shannon, 2012 Key-Sharing Dict) from CPython 3.6 Compact Dict (Hettinger / Inada, 2016). |
| **P1** | `src/content/sysdesign/07/.../urlShortenerAndDynamoKv.tsx` | `dynamo-lsm-and-sota-evolution` (L998) | Clarify Cassandra 5.0 `CEP-21` (TCM cluster metadata) vs `CEP-15` (Accord transactions). |
| **P1** | `src/content/sysdesign/08/.../videoStreamingAndPaymentsLedger.tsx` | `payments-hot-account-sharding-and-recon` (L715) | Update Kleppmann DDIA citation label from `Chapter 11 & Consistency` to `Chapters 9, 11 & 12`. |
| **P1** | `src/content/sysdesign/{07,08}` & `src/content/cloud/08/.../iacAndGitOpsDelivery.tsx` | Section `prerequisites` arrays | Populate section-level `prerequisites` (instead of `[]`) on Ch 7–8 Case Studies and `cloud/08` `7.1.1`. |
| **P1** | `src/content/cloud/{04,06,08}` | `cloud/04` (`on-prem`, `service-ownership`, `control-plane`, `compute-spectrum`), `cloud/06` (`http2-grpc`, `envoy-xds`), `cloud/08` (`BlueGreenVsCanarySvg`) | Expand `NAT`, `EC2/GCE`, `VPC`, `IAM` (before L502), `p99`, `NVLink`, `TEEs/TDX`, `PXE` on first use; soften Ch 6 K8s forward-refs in Ch 4; briefly gloss `Expand-and-Contract` in `cloud/08`. |
| **P2** | `ds/08/.../openAddressingAndRehashing.tsx`, `ds/07/.../arraysAndLinkedLists.tsx`, `sysdesign/05/.../*.tsx` | L348 notes, L468 notes, L538–539 notes, L834/844/1054 | Remove stray `?`, clarify `"zero linked-node pointer hops"`, delete duplicate `"celebrity"`, expand `CMS`/`GIN`/`ETag`. |


---

## Persona 3 — University Professor & Instructional / Course Designer

# Persona 3 Audit Report — University Professor & Instructional / Course Designer (`P1 Expanded DS, Cloud & SysDesign`)

**Audit Scope:** `curriculum/data-structures.md`, `curriculum/cloud-computing.md`, `curriculum/system-design.md`, `src/content/ds/index.ts`, `src/content/cloud/index.ts`, `src/content/sysdesign/index.ts`, and all target chapters: `src/content/ds/07..10`, `src/content/cloud/01..08`, and `src/content/sysdesign/05..08` (including all 16 bespoke interactive `labs/*.tsx`).

---

## 1. Overall Pedagogy Verdict & Grades

| Subject Scope | Pedagogy Grade | Failure Modes Check (Bottom / Middle / Top) | Headline Instructional Assessment |
|---|---:|---|---|
| **Data Structures (`ds/07..10`)** | **A-** | **None** (0 Bottom-Missing, 0 Middle-Compressed, 0 Top-Missing) | Strong spiral arc from contiguous RAM addressing & sentinels up to `S3-FIFO`, `std::unordered_map`, `rb_node`, and wait-free CAS DSU; minor SVG overflow, stacked-primitive density, and `CheckQuestion` length bias. |
| **Cloud Computing (`cloud/01..08`)** | **B+** | **None** (0 Bottom-Missing, 0 Middle-Compressed, 0 Top-Missing) | Complete 8-chapter ramp with crisp `cloud/04..08` additions, **but** blocked by a P0 chapter/topic numbering collision in legacy `cloud/01..03`, 6 SVG label overflows, and 25 missing `revealAllByDefault={false}` flags. |
| **System Design (`sysdesign/05..08`)** | **B+** | **None** (0 Bottom-Missing, 0 Middle-Compressed, 0 Top-Missing) | Excellent worked capacity math, SQL/CQL schemas, and 8 flagship blueprints, **but** `sysdesign/07..08` systematically place `<Callout>` boxes on the slide canvas (19 slides), omit `revealAllByDefault={false}` (26 primitives), and rely heavily on 1-beat Callout fragments. |
| **Combined P1 Panel Verdict** | **B+ (Strong Architecture, Fixable Craft Bugs)** | **All 3 Failure Modes Resolved** | **0** `<Fragment>` count mismatches, **0** `<Fragment>` tags inside `notes`, **0** invalid `<Callout kind>` values, **16/16** labs honor `useSlidePlayback().reducedMotion` with Step-0 POE stems above `Predict:` buttons, and **68/68** `<CheckQuestion>` answer indices are evenly balanced (`17/17/16/18`). |

---

## 2. Verified Pedagogical Strengths

1. **Unbroken Spiral Scaffolding & Worked Small-Number Walkthroughs:**
   - **`ds/07..10`:** Builds concrete small-state traces before formalism—e.g., `ds/07` (`arraysAndLinkedLists.tsx`) walks 6-element `memmove` shifts and dummy-sentinel pointer splices before Linux `list_head`; `ds/08` (`hashFunctionsAndChaining.tsx`) traces `m = 7, h(k) = k mod 7` on `[15, 22, 8, 19, 33, 5]` before probing curves; `ds/09` (`bstAvlAndRedBlackTrees.tsx`) pairs `BstInvariantPitfallSvg` (`5` in `10`'s right subtree) with a step-by-step `delete(20)` Hibbard trace; `ds/10` (`binaryHeapsAndPriorityQueues.tsx`) traces `push(2)` and `pop_min()` on `[3, 7, 5, 12, 9, 10, 8]` before Floyd's $O(n)$ proof.
   - **`cloud/04..08` & `sysdesign/05..08`:** `cloud/04` grounds static stability in exact $N/(N-1)$ arithmetic ($N=2$ vs. $N=3$ on $120$ nodes) and a live AZ-outage `StateTrace`; `cloud/08` uses a concrete 6-node Terraform DAG (`TerraformDagSvg`) and SCP intersection example; `sysdesign/05` opens Ch 1 with the 7-Step Staff loop before any distributed architecture; `sysdesign/07..08` pair back-of-the-envelope math (`100M/mo -> 40 W/s -> 40k peak RPS`, `50M DAU -> 50 GB socket RAM`) with concrete SQL/Cassandra schemas and failure traces.
2. **High Visual Primitive Diversity & Consistent `<Fragment>` Parity:**
   - Authors regularly combine custom inline SVGs, `<Derivation revealAllByDefault={false}>`, `<MetricChart>`, `<BitField>`, `<SequenceDiagram>`, `<StateTrace>`, and `<CodeWalkthrough>` instead of stacking monotonous text-card grids (0 slides trigger `>= 3` consecutive text-only `lab-grid-*` streaks).
   - **Zero** `fragments: N` vs. actual `<Fragment>` count mismatches and **zero** `<Fragment>` tags inside `notes` across all 16 chapters.
3. **Strong Step-0 POE Interactive Labs (`16/16` Compliant):**
   - All 16 `labs/*.tsx` files import `useSlidePlayback()` and guard GSAP animations via `reducedMotion`, and all 16 display an explicit prediction question stem (`questionStem`, `predictPrompt`, `preset.question`, or `preset.predictionQuestion`) directly above the `Predict:` buttons.
4. **Balanced `<CheckQuestion>` Answer Distribution & Conceptual Transfer:**
   - Across all **68** `<CheckQuestion>` slides, `correctId` distribution is near-perfect: **`a`: 17, `b`: 17, `c`: 16, `d`: 18** (`cloud`: 8/8/8/8; `ds`: 5/5/4/6; `sysdesign`: 4/4/4/4). Scenarios test real misconceptions (e.g., `put(existing_key)` LRU staleness, L4 HTTP/2 pinning under HPA scaling, Kleppmann fencing tokens under GC pauses, Glacier 40 KiB metadata amplification) using only concepts taught on prior slides.

---

## 3. Verified Gaps & Issues

### P0 — Must-Fix (Broken Navigation, Clipped Visuals, Pacing Bugs)

1. **Cloud Computing Chapter & Topic/Section Numbering Collision (`cloud/01`, `cloud/02`, `cloud/03`):**
   - `src/content/cloud/index.ts` reordered Cloud into 8 chapters (`04`→Ch 1, `01`→Ch 2, `05`→Ch 3, `06`→Ch 4, `07`→Ch 5, `02`→Ch 6, `08`→Ch 7, `03`→Ch 8), but legacy chapters `01`, `02`, `03` still hardcode their pre-expansion numbers and stale prerequisites:
     - `src/content/cloud/01-hypervisors-nitro-vpc-dataplane/index.ts:7,11-12` (`number: 1`, `prerequisites: 'None — Chapter 1 starts from bare-metal...'`), `hardwareVirtualizationAndNitro.tsx:230,238,483` (`1.1`, `1.1.1`, `1.1.2`), `vpcOverlaySdnAndDataplane.tsx:216,224,554` (`1.2`, `1.2.1`, `1.2.2`) — **collides with Ch 1 (`cloud/04`)**.
     - `src/content/cloud/02-kubernetes-control-plane-internals/index.ts:7,11-12` (`number: 2`, omits `cloud-04-foundations`, `cloud-05-storage`, `cloud-06-networking-mesh`), `apiServerEtcdAndReconciliation.tsx:281,289,509,782` (`2.1`..`2.1.3`), `schedulerCniCsiAndLab.tsx:253,261,394,721` (`2.2`..`2.2.3`) — **displays `2.x` in Ch 6**.
     - `src/content/cloud/03-autoscaling-finops-disaster-recovery/index.ts:7,11-12` (`number: 3`, omits Ch 1/3/4/5/7 prereqs), `autoscalingAndSpotProvisioning.tsx:211,219,528` (`3.1`, `3.1.1`, `3.1.2`), `finopsDisasterRecoveryAndLab.tsx:193,201,470` (`3.2`, `3.2.1`, `3.2.2`) — **collides with Ch 3 (`cloud/05`)**.

2. **Verified SVG Text Overflow / Box & ViewBox Clipping (8 Locations):**
   - `src/content/ds/07-arrays-linked-lists-stacks-queues/stacksQueuesAndLruCache.tsx:170` (`RingBufferDequeSvg`, slide `fifo-queue-and-circular-ring`): 168-char monospace line (`~1,008 px` wide) centered at `x="420"` overflows both borders of the `788 px` box (`x=26..814`) and `840 px` `viewBox`.
   - `src/content/ds/09-binary-trees-bst-avl-redblack/binaryTreesAndTraversals.tsx:116` (`RootedTreeDepthHeightSvg`, slide `rooted-binary-tree-anatomy`): `67`-char monospace line (`~370 px`) overflows `346 px` inner rect (`x=446..792`) and touches `820 px` border.
   - `src/content/ds/09-binary-trees-bst-avl-redblack/binaryTreesAndTraversals.tsx:321` (`EulerTourDfsSvg`, slide `dfs-pre-in-post-order`): `76`-char line (`~375 px`) overflows `352 px` inner rect (`x=440..792`) past `820 px` `viewBox`.
   - `src/content/cloud/02-kubernetes-control-plane-internals/apiServerEtcdAndReconciliation.tsx:242` (slide `etcd-raft-mvcc-and-bbolt`): `79`-char subtitle at `x="466"` extends to `~869 px`, exceeding `450..826` rect and `840 px` `viewBox`.
   - `src/content/cloud/04-cloud-foundations-regions-compute/economicsServicesAndTopology.tsx:218,221` (`GlobalTopologySvg`, slide `regions-azs-edge-topology`): Region title & AZ subtitle inside `540 px` left rect (`x=14..554`) extend to `~588–595 px`, crossing into the right-hand `Edge POP` column (`x=580`).
   - `src/content/cloud/05-cloud-storage-block-object-file/blockStorageAndSnapshots.tsx:252,255` (`EbsNitroReplicationSvg`, slide `local-instance-nvme-vs-ebs-pd`): `95`-char line centered at `x="583"` (`~513 px` wide) spills outside the `466 px` box (`x=350..816`) and `840 px` `viewBox`.
   - `src/content/cloud/08-iac-gitops-iam-observability/cloudIamSecretsAndObservability.tsx:85` (slide `iam-policy-evaluation-and-federation`): `167`-char string at `x="38"` reaches `~843 px`, overflowing the `784 px` box (`x=24..808`) and `840 px` `viewBox`.
   - `src/content/cloud/08-iac-gitops-iam-observability/cloudIamSecretsAndObservability.tsx:181` (`KmsEnvelopeEncryptionSvg`, slide `kms-envelope-encryption-internals`): `77`-char monospace envelope line (`~443 px`) centered at `x="620"` spills outside both left and right walls of the `384 px` box (`x=428..812`).
   - `src/content/cloud/08-iac-gitops-iam-observability/iacAndGitOpsDelivery.tsx:363` (`TerraformVsCrossplaneSvg`, slide `terraform-state-lock-vs-crossplane`): `73`-char monospace line (`~399 px`) overflows the `366 px` box (`x=444..810`).

3. **Missing `revealAllByDefault={false}` Across 66 Multi-Step Primitives (`CodeWalkthrough`, `SequenceDiagram`, `StateTrace`):**
   - While `<Derivation>` consistently sets `revealAllByDefault={false}`, **every `<CodeWalkthrough>`, `<SequenceDiagram>`, and `<StateTrace>`** in the target chapters omits it—dismantling step-by-step progressive pacing in Slide Mode:
     - **`ds/07..10` (15 instances):** `ds/07/arraysAndLinkedLists.tsx:826,833`; `ds/07/stacksQueuesAndLruCache.tsx:522,741,833,905`; `ds/08/hashFunctionsAndChaining.tsx:756`; `ds/08/openAddressingAndRehashing.tsx:509,675`; `ds/09/binaryTreesAndTraversals.tsx:666`; `ds/09/bstAvlAndRedBlackTrees.tsx:524,813,1007`; `ds/10/binaryHeapsAndPriorityQueues.tsx:618,660`; `ds/10/triesGraphsAndDisjointSet.tsx:985`.
     - **`cloud/01..08` (25 instances):** `cloud/01` (`hardwareVirtualizationAndNitro.tsx:343,715`; `vpcOverlaySdnAndDataplane.tsx:578`), `cloud/02` (`apiServerEtcdAndReconciliation.tsx:372,533`; `schedulerCniCsiAndLab.tsx:574`), `cloud/03` (`autoscalingAndSpotProvisioning.tsx:375,616`), `cloud/04` (`controlDataPlaneSecurityAndCompute.tsx:435,778`; `economicsServicesAndTopology.tsx:792`), `cloud/05` (`blockStorageAndSnapshots.tsx:691,835`; `objectStoragePosixFileAndLab.tsx:423`), `cloud/06` (`loadBalancersAndGlobalTraffic.tsx:477,545`; `privateVpcAndServiceMesh.tsx:526`), `cloud/07` (`batchGpuSchedulingAndLab.tsx:446`; `faasIsolatesAndEventTriggers.tsx:397,763`), `cloud/08` (`cloudIamSecretsAndObservability.tsx:382,477`; `iacAndGitOpsDelivery.tsx:610,762,1026`).
     - **`sysdesign/05..08` (26 instances):** `sysdesign/05` (`designFrameworkAndBuildingBlocks.tsx:569,885,1084`; `storageEngineSelectionMatrix.tsx:553`), `sysdesign/06` (`queuesLogsAndBackpressure.tsx:640,847`; `sagasAndDurableExecution.tsx:202,294,467`), `sysdesign/07` (`jobSchedulerAndNewsFeed.tsx:264,346,691,733`; `urlShortenerAndDynamoKv.tsx:376,573,802,879,954`), `sysdesign/08` (`realtimeChatAndGeoRide.tsx:359,448,800,851`; `videoStreamingAndPaymentsLedger.tsx:340,479,565`).

---

### P1 — High-Impact Pedagogical & `1440×900` Slide Ergonomics Upgrades

1. **Systematic `<CheckQuestion>` Option-Length Cue Bias (`79.4%` Longest-Is-Correct):**
   - Although `correctId` letters are evenly distributed, in **54 of 68 questions (79.4%)** the correct `label` is the longest option, and in **23 of 68 (33.8%)** it is **`>1.25×` the average option length** (up to `1.58×`):
     - Worst offenders: `cloud/06/loadBalancersAndGlobalTraffic.tsx` (`check-cdn-origin-shield`, `195` vs `89–108` chars, `1.58×`; `check-l4-vs-l7-grpc`, `149` vs `83–90`, `1.45×`), `cloud/06/privateVpcAndServiceMesh.tsx` (`check-networking-mesh-synthesis`, `203` vs `103–115`, `1.54×`), `ds/08/openAddressingAndRehashing.tsx` (`158` vs `85–93`, `1.49×`), `cloud/08/cloudIamSecretsAndObservability.tsx` (`174` vs `95–103`, `1.48×`), `ds/07/stacksQueuesAndLruCache.tsx` (`128` vs `65–81`, `1.46×`), `cloud/07/faasIsolatesAndEventTriggers.tsx` (`174` vs `99–105`, `1.44×`), `sysdesign/05/storageEngineSelectionMatrix.tsx` (`check-btree-vs-lsm`, `167` vs `84–112`).
   - Learners can pass ~4 out of 5 diagnostics via length heuristics rather than conceptual reasoning.

2. **`<Callout>` Clutter on Slide Canvas & Vertical Overflow Risks (`27` Slides, Especially `sysdesign/07..08`):**
   - Per `REQUIREMENTS.md` §2, multi-sentence `<Callout>` blocks belong in `notes`, leaving the `visual:` canvas clean. Currently **27 slides** embed `<Callout>` directly inside `visual:`:
     - **`sysdesign/07` (9 slides):** `urlShortenerAndDynamoKv.tsx` (`url-shortener-requirements-math`, `url-shortener-schema-and-penetration`, `url-shortener-sequence-and-clock-skew`, `dynamo-consistent-hash-vnodes`, `dynamo-lsm-and-sota-evolution`) and `jobSchedulerAndNewsFeed.tsx` (`scheduler-requirements-and-schema`, `scheduler-fencing-lease-sequence`, `scheduler-retry-storms-and-jitter`, `news-feed-hydration-and-cursor-pagination`).
     - **`sysdesign/08` (10 slides):** `realtimeChatAndGeoRide.tsx` (`chat-capacity-and-ports`, `chat-sticky-routing-sequence`, `chat-monotonic-seq-and-schema`, `geo-gps-sizing-and-storage-split`, `geo-sota-surge-and-failures`) and `videoStreamingAndPaymentsLedger.tsx` (`video-sizing-and-multipart-upload`, `video-dag-gop-transcoding`, `payments-double-entry-schema`, `payments-psp-decoupling-and-sequence`, `payments-hot-account-sharding-and-recon`).
     - **Also:** `cloud/01/hardwareVirtualizationAndNitro.tsx:813`, `cloud/06/loadBalancersAndGlobalTraffic.tsx:349,691`, `cloud/06/privateVpcAndServiceMesh.tsx:391`, `ds/08/hashFunctionsAndChaining.tsx:410,919`, `ds/08/openAddressingAndRehashing.tsx:673,844`.
   - In `sysdesign/07..08`, stacking a tall `<CodeWalkthrough>` or `<SequenceDiagram>` with a `<Fragment index={1}><Callout>` creates `1440×900` vertical-overflow risk and makes `<Fragment>` pacing feel tacked-on rather than integrated.

3. **Overcrowded / Prose-Heavy `1440×900` Canvases & Stacked Primitives:**
   - `cloud/07/batchGpuSchedulingAndLab.tsx` (`serverless-and-batch-sizing-matrix`): **~322 words**, `fragments: 0`, packing a 5×5 comparison table AND two dense rule cards on one frame.
   - `ds/07/arraysAndLinkedLists.tsx` (`dummy-sentinel-elimination`): Stacks `<CodeWalkthrough>` (`:826`) AND `<StateTrace>` (`:833`) vertically on one slide with `fragments: 0`.
   - `ds/10/binaryHeapsAndPriorityQueues.tsx` (`heap-index-math-and-boundaries`): **~234 words** across two stacked `lab-grid-2` rows (4 text cards) with zero visual diagram.
   - `cloud/05/objectStoragePosixFileAndLab.tsx` (`lifecycle-glacier-and-lakehouse-scans` **~251 words**; `posix-semantics-and-metadata-bottleneck` **~242 words**): Text-only `lab-grid-2` cards with nested bullet lists and no diagram.
   - `cloud/06/loadBalancersAndGlobalTraffic.tsx` (`http2-grpc-pinning-and-tls-cost` **~222 words**): Text-only `lab-grid-2` + `<Callout>` explaining TCP 5-tuple pinning where a simple SVG of 1 multiplexed TCP line pinned to Pod 0 vs. L7 fanout would teach 3× faster.
   - `sysdesign/05/storageEngineSelectionMatrix.tsx` (`storage-families-1-4` **~240 words**, `storage-families-5-7` **~219 words**): Dense 4-card and 3-card text matrices.
   - `ds/09/bstAvlAndRedBlackTrees.tsx` (`production-rbt-kernel-and-pitfalls` **~247 words**).

4. **Missing Explicit Black-Box Framing on `ds/07` LRU Cache (`1.2.3`):**
   - `ds/07/stacksQueuesAndLruCache.tsx` (`lru-cache-architecture-and-code`) teaches `HashMap<Key, Node*> + DLL` in Ch 1 before Hash Tables are built in Ch 3 (`ds/08`). Study notes mention `(Ch 3–4)`, which is good, but adding a 1-line canvas note ("Treat `HashMap` as an O(1) key→node dictionary; built from first principles in Ch 3") prevents cold-reader forward-reference friction.

---

### P2 — Visual & Copy Polish

1. **Drafting Self-Question Typo in Study Notes:**
   - `src/content/ds/08-core-hash-tables-collisions/openAddressingAndRehashing.tsx:348` (`notes`): `"either a key hits it or the empty slot right before it? Specifically, any key hashing..."` — rewrite cleanly into an assertion.
2. **Inconsistent `Predict` Header Label in `K8sControlPlaneLab`:**
   - `cloud/02/labs/K8sControlPlaneLab.tsx:305` renders `Predict Before Stepping:` whereas the other 7 Cloud labs render `Predict:`. Unifying the badge label improves cross-chapter lab consistency.
3. **Dense Table/Matrix Ergonomics (`sysdesign/05`, `cloud/07`):**
   - Add `<Fragment>` pacing or split summary matrices (`cloud/07` `serverless-and-batch-sizing-matrix`) so learners inspect one tier or guardrail rule per beat rather than 5 rows × 5 columns + 2 rule boxes simultaneously.

---

## 4. Concrete Remediation Plan (Exact Target Files & Locations)

| Priority | Target Files & Exact IDs / Lines | Concrete Action |
|---|---|---|
| **P0** | `cloud/01/index.ts`, `hardwareVirtualizationAndNitro.tsx:230,238,483`, `vpcOverlaySdnAndDataplane.tsx:216,224,554`; `cloud/02/index.ts`, `apiServerEtcdAndReconciliation.tsx:281..782`, `schedulerCniCsiAndLab.tsx:253..721`; `cloud/03/index.ts`, `autoscalingAndSpotProvisioning.tsx:211..528`, `finopsDisasterRecoveryAndLab.tsx:193..470` | Renumber `cloud/01`→`number: 2` (`2.1`/`2.2`), `cloud/02`→`number: 6` (`6.1`/`6.2`), `cloud/03`→`number: 8` (`8.1`/`8.2`), and update `prerequisites` in `cloud/01..03/index.ts` to match `src/content/cloud/index.ts`. |
| **P0** | `ds/07/stacksQueuesAndLruCache.tsx:170`, `ds/09/binaryTreesAndTraversals.tsx:116,321`, `cloud/02/apiServerEtcdAndReconciliation.tsx:242`, `cloud/04/economicsServicesAndTopology.tsx:218,221`, `cloud/05/blockStorageAndSnapshots.tsx:252,255`, `cloud/08/cloudIamSecretsAndObservability.tsx:85,181`, `cloud/08/iacAndGitOpsDelivery.tsx:363` | Wrap or shorten overflowing SVG `<text>` strings (split onto 2 `<tspan>`/`<text>` lines or trim redundant parentheticals) so every label stays >=12 px inside its box and `viewBox`. |
| **P0** | All **66** `<CodeWalkthrough>`, `<SequenceDiagram>`, and `<StateTrace>` instances listed in §3 P0 #3 across `ds/07..10`, `cloud/01..08`, `sysdesign/05..08` | Add `revealAllByDefault={false}` to enforce step-by-step progressive pacing in Slide Mode. |
| **P1** | All **23** length-biased `<CheckQuestion>` slides (especially `cloud/06/loadBalancersAndGlobalTraffic.tsx`, `cloud/06/privateVpcAndServiceMesh.tsx`, `ds/08/openAddressingAndRehashing.tsx`, `cloud/08/cloudIamSecretsAndObservability.tsx`, `ds/07/stacksQueuesAndLruCache.tsx`, `cloud/07/faasIsolatesAndEventTriggers.tsx`) | Equalize distractor and correct `label` lengths within `±15%` by moving explanatory clauses into `detail` / `explanation` and enriching plausible distractors. |
| **P1** | `sysdesign/07` (9 slides), `sysdesign/08` (10 slides), `cloud/06` (3 slides), `cloud/01` (1 slide), `ds/08` (4 slides) listed in §3 P1 #2 | Move `<Callout>` blocks from `visual:` into `notes:`, and adjust `fragments` accordingly so `1440×900` canvases stay uncluttered. |
| **P1** | `cloud/07/batchGpuSchedulingAndLab.tsx` (`serverless-and-batch-sizing-matrix`), `ds/07/arraysAndLinkedLists.tsx` (`dummy-sentinel-elimination`), `ds/10/binaryHeapsAndPriorityQueues.tsx` (`heap-index-math-and-boundaries`), `cloud/05/objectStoragePosixFileAndLab.tsx` (`lifecycle-glacier-and-lakehouse-scans`, `posix-semantics-and-metadata-bottleneck`), `cloud/06/loadBalancersAndGlobalTraffic.tsx` (`http2-grpc-pinning-and-tls-cost`) | Split `dummy-sentinel-elimination` (`CodeWalkthrough` vs. `StateTrace`) or `serverless-and-batch-sizing-matrix` (table vs. guardrails) across 2 slides or `<Fragment>` beats; add a small SVG anchor to `http2-grpc-pinning-and-tls-cost` and `heap-index-math-and-boundaries`; trim bullet prose into `notes`. |
| **P2** | `ds/08/openAddressingAndRehashing.tsx:348`, `cloud/02/labs/K8sControlPlaneLab.tsx:305`, `ds/07/stacksQueuesAndLruCache.tsx` (`lru-cache-architecture-and-code`) | Fix `"right before it?"` notes typo; standardize `Predict:` label; add 1-line black-box `HashMap` bridge on LRU slide. |


---

## Persona 4 — Production Systems Practitioner

# Persona 4 Audit — Production Systems Practitioner (`P1 Expanded DS, Cloud & SysDesign`)

**Inspection Scope:** `src/content/{ds,cloud,sysdesign}/index.ts`, `curriculum/{data-structures,cloud-computing,system-design}.md`, and all `16` expanded chapters (`ds/07..10`, `cloud/01..08`, `sysdesign/05..08` — `32` section `.tsx` files / `291` slides + `16` `labs/*.tsx` + `16` module `index.ts` files).  
**Overall Practitioner Verdict & Grade:** **`B+`** (`DS 07–10: B`, `Cloud 01–08: B+`, `SysDesign 05–08: A-`).

The theory-to-practice causal architecture and 2024–2026 SOTA relevance are strong—especially in Cloud Storage/K8s/IAM/Serverless and SysDesign Case Studies, where textbooks mechanisms are wired directly to real failure physics (`bbolt` CoW freelist vs. `NOSPACE`, Nitro VFIO IOMMU DMA, `gp2` burst cliffs, HTTP/2 L4 pinning, `EndpointSlice` drain 502s, `max.poll.interval.ms` rebalance spirals, Temporal `NonDeterminismError`, and `K`-bucket ledger row-lock ceilings). However, Stage 6 stops unevenly across tracks on **live CLI diagnostics/observability runbooks** (absent across `ds/07..08`, `sysdesign/05..08`, and `4/8` Cloud chapters), **CVE/postmortem dissections** (thin outside Capital One SSRF and HashDoS), **HFT/kernel-bypass** & **runtime DB tuning diagnostics**, plus a handful of **P0 technical defects** (one broken `trivy image` AMI command, 5 clipped SVGs, and stale pre-reordering chapter numbers inside `cloud/01..03`).

---

## 1. Three-Failure-Mode & P0 Technical Bug Audit

### Systemic Failure Modes (`REVIEW_GUIDANCE.md` §1)
- **Bottom-Missing:** **PASS.** Every module grounds mechanisms in first principles and formal bounds (Tarjan potential proof, Floyd $O(n)$, birthday bound, pigeonhole quorum overlap, CAP/RUM/PACELC, Little's Law, VT-x/EPT, IaC DAGs).
- **Middle-Compressed:** **PASS (Structural).** Module coverage matches `curriculum/*.md` (`10` ch DS, `8` ch Cloud, `8` ch SysDesign). Minor watch: `cloud/07` packs FaaS isolates, event retries, Slurm/Kueue GPU batch, and RDMA/NVLink AllReduce into one chapter.
- **Top-Missing:** **PARTIAL (`P1`).** SOTA 2024–2026 engines are consistently present (S3-FIFO, Go 1.24 SwissTable, Linux 6.6+ EEVDF & Maple Trees, Cilium eBPF + Istio Ambient, S3 Conditional Writes / Iceberg, OpenTofu state encryption, SPIFFE/SPIRE, OTel eBPF profiler, RFC 9562 UUIDv7, Kafka KIP-848/932/405, Temporal/Restate, TigerBeetle). However, **live 3-AM debugging commands, kernel/DB telemetry counters, and concrete CVE/outage postmortem dissections** are missing from large swaths of `ds/07..10`, `cloud/01,03,06,07`, and `sysdesign/05..08`.

### P0 Automated Structural & Technical Verification
- `fragments: N` vs. `<Fragment>` count in `visual:`: **0 mismatches** across all `32` section files (`291` slides).
- `<Fragment>` inside `notes:`: **0 occurrences**.
- `<Derivation>` missing `revealAllByDefault={false}`: **0 occurrences**.
- `<Callout kind=...>` invalid kinds: **0 occurrences**.
- Labs `reducedMotion` & POE stem placement: All **16/16 labs** import/use `useSlidePlayback().reducedMotion` and place the scenario question stem directly above the `Predict:` / `Predict Before Stepping:` buttons.
- **Verified P0 Technical Bugs:** **1 broken CLI flag/subcommand**, **5 SVG horizontal text overflows/clips**, and **3 Cloud modules with stale internal `Chapter N` cross-references** (detailed in §3).

---

## 2. Verified Practitioner Strengths

1. **Concrete Theory-to-Practice Causal Bridges (`B+`/`A-`):**
   - **OS & Kernel Data Structures (`ds/07`, `ds/09`, `ds/10`):** Linux `struct list_head` + `container_of` intrusive lists (`arraysAndLinkedLists.tsx`), `struct rb_node` 24-byte LSB color bit-packing & Linux 6.6+ EEVDF `rb_root_cached` + 6.1+ VMA RCU Maple Trees (`bstAvlAndRedBlackTrees.tsx`), Linux IPv4 FIB `LPC-trie` (`triesGraphsAndDisjointSet.tsx`), and Redis `ht[0]/ht[1]` incremental rehashing + COW memory caveat (`openAddressingAndRehashing.tsx`).
   - **Cloud Infrastructure Physics (`cloud/01..08`):** `bbolt` CoW freelist behavior explaining why `etcdctl compact` without `defrag` + `alarm disarm` leaves `NOSPACE` armed (`apiServerEtcdAndReconciliation.tsx`); async `EndpointSlice` + ELB deregistration race causing 502s during Spot reclaims without `preStop: sleep 10` (`autoscalingAndSpotProvisioning.tsx`); KMS regional `5,500–10,000 RPS` quota cliff + AES-GCM 96-bit `2^32` nonce limit (`cloudIamSecretsAndObservability.tsx`); SnapStart `userfaultfd` + `vmgenid` PRNG cloning hazard (`faasIsolatesAndEventTriggers.tsx`).
   - **Distributed Systems Production Realism (`sysdesign/05..08`):** `SQS VisibilityTimeout` expiry during GC pause (`queuesLogsAndBackpressure.tsx`), `max.poll.interval.ms` vs. heartbeat-thread rebalance death spiral (`queuesLogsAndBackpressure.tsx:1107-1116`), Temporal `workflow.patched` + `uuid4()` replay `NonDeterminismError` (`sagasAndDurableExecution.tsx`), Kleppmann monotonic fencing tokens defeating GC-paused zombies (`jobSchedulerAndNewsFeed.tsx`), and 3-phase PSP decoupling so open SQL transactions never hold pools over external HTTP calls (`videoStreamingAndPaymentsLedger.tsx`).
2. **Strong Back-of-the-Envelope Sizing Math (`A-`):**
   - Adjacency Matrix vs. List vs. Edge List RAM math for 1M vertices / 4M edges (`triesGraphsAndDisjointSet.tsx`), Cloud CapEx vs. OpEx break-even $u^* = c_{\text{own}} / c_{\text{od}}$ (`economicsServicesAndTopology.tsx`), Little's Law `QD=1` 2,000 IOPS ceiling & 256 KiB EBS accounting (`blockStorageAndSnapshots.tsx`), Glacier 40 KiB metadata tax (`objectStoragePosixFileAndLab.tsx`), Prometheus `trace_id` cardinality OOM math (`cloudIamSecretsAndObservability.tsx`), 5M WebSocket 4-tuple & kernel buffer RAM sizing (`realtimeChatAndGeoRide.tsx`), and K=64 merchant sub-ledger sharding lifting 250 TPS to 16,000 TPS (`videoStreamingAndPaymentsLedger.tsx`).
3. **Working Production Bash Runbooks (Where Present):**
   - `cloud-inspect.sh` (`cloud/04/controlDataPlaneSecurityAndCompute.tsx`: `aws ec2 describe-availability-zones`, `modify-instance-metadata-options --http-tokens required --http-put-response-hop-limit 1`, `lsns`, `cgroups v2`, Firecracker Unix socket).
   - `ebs-ops-runbook.sh` (`cloud/05/blockStorageAndSnapshots.tsx`: `nvme list`, `ebsnvme-id`, `iostat -xz 1 /dev/nvme1n1`, `fio --ioengine=libaio --iodepth=32 --direct=1`, K8s `WaitForFirstConsumer`).

---

## 3. Verified Gaps & Exact Remediation Locations

### P0 Must-Fix (Technical Bugs, Broken CLI, SVG Overflow, Broken Navigation Context)

1. **Broken CLI Subcommand in Golden AMI Pipeline (`P0`):**
   - **Location:** `src/content/cloud/08-iac-gitops-iam-observability/iacAndGitOpsDelivery.tsx` — **Cloud Ch 7**, slide `iac-packer-build-walkthrough` (line 626).
   - **Defect:** `trivy image --exit-code 1 --severity CRITICAL "$AMI_ID"` passes an AWS AMI ID (`ami-09f4c821a77e01b3d`) to `trivy image`, which only accepts OCI/Docker container image references and fails attempting a registry pull.
   - **Fix:** Replace with `trivy vm --scanners vuln --exit-code 1 --severity CRITICAL "ami:$AMI_ID"` (with note on required `ec2:DescribeImages` + `ebs:GetSnapshotBlock` IAM permissions) or `trivy rootfs /` inside the Packer provisioner step.

2. **Stale Pre-Reordering Chapter & Section Cross-References (`P0`):**
   - `src/content/cloud/index.ts` maps Cloud Ch 1–8 as `04 → 01 → 05 → 06 → 07 → 02 → 08 → 03`, but internal files still carry pre-reordering numbers and cross-references that mislead practitioners navigating between chapters:
   - **`src/content/cloud/01-hypervisors-nitro-vpc-dataplane/index.ts`** (Cloud **Ch 2**): declares `number: 1` and `prerequisites: 'None — Chapter 1...'`; topic files (`hardwareVirtualizationAndNitro.tsx`, `vpcOverlaySdnAndDataplane.tsx`) use `'1.1'/'1.2'` and refer to Kubernetes CNI/eBPF (`cloud-02`) as **"Chapter 2" / "Ch 2"** at `vpcOverlaySdnAndDataplane.tsx` slides `vpc-overlay-architecture` / `sota-dpu-srd-ebpf` / `check-vpc-overlay-and-mtu` (lines 713, 733, 831) instead of **Chapter 6**.
   - **`src/content/cloud/02-kubernetes-control-plane-internals/index.ts`** (Cloud **Ch 6**): declares `number: 2`; sections use `'2.1'/'2.2'`; `schedulerCniCsiAndLab.tsx` slides `sota-k8s-cel-gateway-bookmarks` (line 783) and `check-k8s-control-plane-synthesis` (line 883) refer to the current module as **"Chapter 2"** instead of **Chapter 6**.
   - **`src/content/cloud/03-autoscaling-finops-disaster-recovery/index.ts`** (Cloud **Ch 8**): declares `number: 3`; sections use `'3.1'/'3.2'`; `finopsDisasterRecoveryAndLab.tsx` slide `check-finops-and-dr-synthesis` (lines 704–707) refers to Nitro (`Ch 2`) as **"Chapter 1"**, Kubernetes (`Ch 6`) as **"Chapter 2"**, and itself (`Ch 8`) as **"Chapter 3"**.

3. **Inline SVG Text Overflow / Border Clipping (`P0`):**
   - **`src/content/ds/07-arrays-linked-lists-stacks-queues/stacksQueuesAndLruCache.tsx`** (**DS Ch 1**, slide `fifo-queue-and-circular-ring`, lines 169–173): `CircularRingQueueSvg` footer mono string (`172` chars at `fontSize="10"`, `~1032px`) overflows both the `788px` panel and `840px` `viewBox` (`~96px` clipped on both left and right). Split into 2 lines or widen box/wrap.
   - **`src/content/cloud/08-iac-gitops-iam-observability/cloudIamSecretsAndObservability.tsx`** (**Cloud Ch 7**, slide `iam-policy-evaluation-lattice`, line 86; and slide `kms-envelope-encryption-internals`, line 182): `IamEvaluationLatticeSvg` bottom worked text (`177` chars at `fontSize="9.1"`) overflows `x1=808` and `840` `viewBox`; `KmsEnvelopeEncryptionSvg` envelope mono line (`77` chars at `9.6px`, `~444px`) overflows its `384px` inner rect `[428..812]` and clips right edge `840`.
   - **`src/content/cloud/05-cloud-storage-block-object-file/blockStorageAndSnapshots.tsx`** (**Cloud Ch 3**, slide `local-instance-nvme-vs-ebs-pd`, line 253): `EbsNitroReplicationSvg` mono comparison (`96` chars at `9px`, `~518px`) overflows its `466px` box `[350..816]` and clips right edge `840`.
   - **`src/content/ds/09-binary-trees-bst-avl-redblack/binaryTreesAndTraversals.tsx`** (**DS Ch 5**, slide `rooted-binary-tree-anatomy`, line 117): `RootedTreeDepthHeightSvg` mono text (`66` chars at `9.2px`, `~364px` starting at `x=458`) reaches `~822`, overflowing box `x1=792` and `820` `viewBox`.
   - **`src/content/cloud/02-kubernetes-control-plane-internals/apiServerEtcdAndReconciliation.tsx`** (**Cloud Ch 6**, slide `boltdb-mvcc-compaction-quota`, line 243): `EtcdBoltDbMvccSvg` right-panel subtitle (`80` chars at `9.6px` from `x=466`, reaching `~834`) overflows box `x1=826`.

---

### P1 High-Impact Production-Bridge Gaps

1. **Missing Live CLI & Observability Runbooks in DS (`07..10`), SysDesign (`05..08`), and 4/8 Cloud Chapters (`01, 03, 06, 07`):**
   - **DS 07 (`ds/07` Ch 1):** Zero live profiling/debugging commands (`arraysAndLinkedLists.tsx`, `stacksQueuesAndLruCache.tsx`). Add a concise CLI diagnostic (`perf stat -e L1-dcache-load-misses,LLC-load-misses,branch-misses`, `perf c2c` for LRU mutex false-sharing/contention, `redis-cli --latency-history` / `INFO memory` for Redis 24-bit LRU eviction, or `ulimit -s` / AddressSanitizer stack-overflow verification).
   - **DS 08 (`ds/08` Ch 3):** Zero live CLI/observability diagnostics (`hashFunctionsAndChaining.tsx`, `openAddressingAndRehashing.tsx`). Bridge Go 1.24 SwissTable, Python `dict`, and Redis `ht[0]/ht[1]` directly to `redis-cli INFO stats | grep migrate` / `activedefrag`, `go test -bench=. -benchmem` allocs/op, or Linux `perf record` comparing chaining pointer-chase vs. open-addressing cache misses.
   - **SysDesign 05–08 (`sysdesign/05..08` Ch 1, 5, 7, 8):** Zero bash/CLI observability walkthroughs across all 8 files (`designFrameworkAndBuildingBlocks.tsx`, `storageEngineSelectionMatrix.tsx`, `queuesLogsAndBackpressure.tsx`, `sagasAndDurableExecution.tsx`, `urlShortenerAndDynamoKv.tsx`, `jobSchedulerAndNewsFeed.tsx`, `realtimeChatAndGeoRide.tsx`, `videoStreamingAndPaymentsLedger.tsx`). Missing practitioner staples: `EXPLAIN (ANALYZE, BUFFERS)` + `pg_stat_io` + `pg_stat_activity` for B+Tree/VACUUM/connection-pool collapse; `kafka-consumer-groups.sh --describe` for `CURRENT-OFFSET` vs. `LOG-END-OFFSET` lag debugging; `ss -s` / `sysctl net.ipv4.tcp_rmem` / `ulimit -n` verification for 5M WebSocket gateways.
   - **Cloud Networking (`cloud/06` Ch 4):** Discusses PMTUD, `tcpdump`/`ss`/`iptables`/Cilium `sockops` conceptually, but includes zero runnable CLI diagnostics (`loadBalancersAndGlobalTraffic.tsx`, `privateVpcAndServiceMesh.tsx`). Add `cilium bpf lb list` / `cilium monitor`, `ss -tin`, `conntrack -S`, and `curl -w '%{time_connect} %{time_starttransfer}'` / `dig +trace` for GeoDNS/Origin Shield verification.
   - **Cloud Nitro/VPC (`cloud/01` Ch 2):** Explains VFIO, `rp_filter=1`, and PMTUD blackholes without `lspci -nnk` (confirming `vfio-pci`/`ena`), `ethtool -S eth0 | grep -E 'allowance|bw_in_exceeded'` (Nitro PPS/conntrack PPS shaping cliff!), `ip rule show`, or `tracepath -n` MTU discovery (`hardwareVirtualizationAndNitro.tsx`, `vpcOverlaySdnAndDataplane.tsx`).
   - **Cloud Serverless/GPU (`cloud/07` Ch 5):** Explains NCCL Ring AllReduce spine bottlenecks and `cuda-checkpoint` without GPU telemetry CLI (`nvidia-smi topo -m` for NVLink vs. PCIe topology, `efa` / `rdma` counters, `nsys`/`ncu` kernel/comm overlap, `squeue` / `kubectl get workloads` for Slurm/Kueue gang-scheduling `Pending` diagnostics in `batchGpuSchedulingAndLab.tsx`).
   - **Cloud Autoscaling/FinOps/DR (`cloud/03` Ch 8):** Explains `EndpointSlice` 502s and PDB deadlocks without `kubectl get pdb,endpointslices`, `kubectl top pods`, or Karpenter nodeclaim event inspection (`autoscalingAndSpotProvisioning.tsx`, `finopsDisasterRecoveryAndLab.tsx`).

2. **CVE & Real-World Postmortem Dissection Coverage (`ds/08..10`, `cloud/01,02,06`, `sysdesign/05..08`):**
   - Outside of Capital One 2019 SSRF (`cloud/04`), HashDoS (`ds/08` mention), Cloudflare Spectre timer limits (`cloud/07`), and high-level Slack/Dropbox/Discord/Stripe engineering references, most chapters describe *generic* failure scenarios instead of dissecting iconic documented postmortems/CVEs that anchor 3-AM pattern recognition:
     - **DS 08 (`ds/08` Ch 3):** Name-drops `HashDoS` (`hashFunctionsAndChaining.tsx:385`, `openAddressingAndRehashing.tsx:355`) without specifying **CVE-2011-4885 / Bernstein SipHash-2-4 (2012)** or showing the exact $O(n^2)$ CPU-burn payload mechanics on unkeyed Murmur/DJB2/Java `String.hashCode()`.
     - **DS 09–10 (`ds/09`, `ds/10` Ch 5, 7):** Zero CVEs or production incidents cited across all 4 files (e.g., algorithmic complexity DoS via degenerate linked-list/tree recursion stack-exhaustion CVEs, or Linux `rbtree`/`Maple Tree` concurrency bugs).
     - **Cloud K8s (`cloud/02` Ch 6) & LB/Mesh (`cloud/06` Ch 4):** Zero concrete K8s/etcd/Envoy/Cloudflare postmortems (e.g., Cloud/K8s etcd compaction/heartbeat outages, `nf_conntrack` table-full silent packet drops, or Envoy/BGP Anycast route-leak outages).
     - **SysDesign Ledger & Scheduler (`sysdesign/07`, `sysdesign/08` Ch 7, 8):** Payments and Cron chapters miss real-world operational war stories (e.g., leap-second/NTP `-50 ms` outages, Knight Capital flag-reuse / un-fenced deploy disaster, or retry-storm incidents).

3. **Underrepresented Engineering Lenses (especially HFT/Kernel-Bypass & GPU Runtime):**
   - **HFT / Ultra-Low-Latency (`ds/07`, `ds/10`, `cloud/01`):** `ds/07` covers SPSC ring buffers (`stacksQueuesAndLruCache.tsx:701`) but omits **L1 cache-line false sharing (`alignas(64)` between `head` and `tail` atomics)** and `isolcpus` / `nohz_full` / kernel bypass (`AF_XDP`/`DPDK` on `cloud/01`) or limit-order-book price-level tree/array trade-offs (`ds/09`).
   - **Database Operational Cliffs (`sysdesign/05`, `sysdesign/08`):** `storageEngineSelectionMatrix.tsx` covers `AUTOVACUUM` conceptually, but omits **PostgreSQL Transaction ID (XID) wraparound freeze** (`txid_current()`, `age(datfrozenxid)`) and Linux **Transparent Huge Pages (THP) + Redis `BGSAVE` fork COW 2× OOM** in `sysdesign/05`/`07` (noted only briefly for rehashing in `ds/08`).

---

### P2 Operational Polish

1. **Linux Kernel `perf` Event Caveat (`ds/09`, `ds/10`):** `bstAvlAndRedBlackTrees.tsx:1216` and `triesGraphsAndDisjointSet.tsx:1107` use `perf stat -e cycles,instructions,L1-dcache-load-misses,LLC-load-misses,branch-misses ./bench`; add a brief note that hybrid Intel P/E-core CPUs (`cpu_core/`, `cpu_atom/`) or containerized pods with `kernel.perf_event_paranoid > 1` require `--all-cpus` / PMU-prefixed events or unprivileged `CAP_PERFMON`.
2. **Ephemeral vs. Persistent Nitro PPS / Conntrack Tracking Allowance Cliff (`cloud/01` Ch 2):** `hardwareVirtualizationAndNitro.tsx` focuses on P99 microseconds (`28 us`), whereas AWS Nitro ENA instances frequently throttle on **Packets Per Second (`bw_in_exceeded` / `conntrack_allowance_exceeded`)** long before Gbps saturates—worth a 2-line callout on `hypervisor-vs-nitro-latency-chart`.
3. **Cloud 08 Terraform `1.10+` S3 Native Lockfile vs. DynamoDB (`cloud/08` Ch 7):** `iacAndGitOpsDelivery.tsx:835` already notes S3 `If-None-Match` (`use_lockfile = true` in Terraform 1.10+); elevate this from `notes` into the main comparison card so practitioners don't provision unnecessary DynamoDB lock tables on greenfield 2025–2026 stacks.

---

## 4. Prioritized Action Plan (Exact File + Chapter + Slide IDs)

| Priority | Target Location (`File`, `Chapter`, `Slide ID`) | Concrete Remediation |
|---|---|---|
| **P0** | `src/content/cloud/08-iac-gitops-iam-observability/iacAndGitOpsDelivery.tsx` · Cloud Ch 7 · `iac-packer-build-walkthrough` (line 626) | Change broken `trivy image ... "$AMI_ID"` to `trivy vm --scanners vuln --exit-code 1 --severity CRITICAL "ami:$AMI_ID"` (or `trivy rootfs /` inside Packer provisioner). |
| **P0** | `src/content/cloud/01-.../{index.ts,vpcOverlaySdnAndDataplane.tsx}` (Ch 2: slides `vpc-overlay-architecture`, `sota-dpu-srd-ebpf`, `check-vpc-overlay-and-mtu`), `02-.../{index.ts,schedulerCniCsiAndLab.tsx}` (Ch 6: slides `sota-k8s-cel-gateway-bookmarks`, `check-k8s-control-plane-synthesis`), `03-.../{index.ts,finopsDisasterRecoveryAndLab.tsx}` (Ch 8: slide `check-finops-and-dr-synthesis`) | Align module `number`, section prefixes (`1.x`→`2.x`, `2.x`→`6.x`, `3.x`→`8.x`), `prerequisites`, and all `"Chapter X"` prose cross-references with `src/content/cloud/index.ts`. |
| **P0** | `ds/07/.../stacksQueuesAndLruCache.tsx` (Ch 1, `fifo-queue-and-circular-ring`:171); `cloud/08/.../cloudIamSecretsAndObservability.tsx` (Ch 7, `iam-policy-evaluation-lattice`:86 & `kms-envelope-encryption-internals`:182); `cloud/05/.../blockStorageAndSnapshots.tsx` (Ch 3, `local-instance-nvme-vs-ebs-pd`:253); `ds/09/.../binaryTreesAndTraversals.tsx` (Ch 5, `rooted-binary-tree-anatomy`:117); `cloud/02/.../apiServerEtcdAndReconciliation.tsx` (Ch 6, `boltdb-mvcc-compaction-quota`:243) | Wrap/shorten overflowing `<text>` lines or adjust `fontSize` / `<rect>` widths so zero text clips container borders or `viewBox`. |
| **P1** | `src/content/ds/07-.../stacksQueuesAndLruCache.tsx` (Ch 1, `fifo-queue-and-circular-ring` / `lru-production-pitfalls`) & `src/content/ds/08-.../openAddressingAndRehashing.tsx` (Ch 3, `hash-production-sota-engines`) | Add runnable CLI diagnostic snippets (`perf c2c` / `alignas(64)` false-sharing fix for SPSC rings; `redis-cli INFO memory` / `LATENCY DOCTOR`; `perf stat` L1/LLC miss comparison) + dissect **CVE-2011-4885 (`HashDoS`) → SipHash-2-4** in `ds/08` (`hashFunctionsAndChaining.tsx`, `hash-functions-modulus-knuth-fnv`). |
| **P1** | `src/content/cloud/01-.../vpcOverlaySdnAndDataplane.tsx` (Ch 2, `vpc-pmtud-eni-routing-traps`), `cloud/03-.../autoscalingAndSpotProvisioning.tsx` (Ch 8, `spot-reclaims-and-pdb-traps`), `cloud/06-.../privateVpcAndServiceMesh.tsx` (Ch 4, `ebpf-and-ambient-mesh-sota`), `cloud/07-.../batchGpuSchedulingAndLab.tsx` (Ch 5, `gpu-topology-nvlink-rdma`) | Add compact live CLI diagnostic blocks: `ethtool -S` (`conntrack_allowance_exceeded`) + `tracepath -n` (Ch 2); `kubectl get pdb,endpointslices` (Ch 8); `cilium bpf lb list` + `ss -tin` (Ch 4); `nvidia-smi topo -m` + `nsys`/`ncu` + `kubectl get workloads` (Ch 5). |
| **P1** | `src/content/sysdesign/05-.../storageEngineSelectionMatrix.tsx` (Ch 1, `storage-families-1-4` / `polyglot-decision-tree-antipatterns`), `06-.../queuesLogsAndBackpressure.tsx` (Ch 5, `backpressure-consumer-lag-slas`), `08-.../realtimeChatAndGeoRide.tsx` (Ch 8, `chat-capacity-and-ports`) | Add concrete practitioner observability commands (`EXPLAIN (ANALYZE, BUFFERS)`, `pg_stat_io` + XID wraparound `age(datfrozenxid)` check; `kafka-consumer-groups.sh --describe` lag inspection; `ss -s` / `sysctl net.ipv4.tcp_rmem` 4-tuple check). |
| **P2** | `src/content/ds/09-.../bstAvlAndRedBlackTrees.tsx` (Ch 5, line 1216) & `ds/10-.../triesGraphsAndDisjointSet.tsx` (Ch 7, line 1107); `cloud/01-.../hardwareVirtualizationAndNitro.tsx` (Ch 2, `hypervisor-vs-nitro-latency-chart`) | Document `CAP_PERFMON` / hybrid PMU flags on `perf stat`; add Nitro ENA PPS / conntrack allowance throttling note alongside latency chart. |


---
