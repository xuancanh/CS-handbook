import type {
  Module,
  SearchEntry,
  Section,
  Subject,
  SubjectAreaId,
  SubjectAreaMeta,
  Topic,
} from '@/types/content';
import { operatingSystemsSubject } from './os';
import { computerArchitectureSubject } from './arch';
import { distributedSystemsSubject } from './dist';
import { databasesStorageEnginesSubject } from './db';
import { computerNetworksSubject } from './net';
import { mlSystemsForAiSubject } from './ml';
import { concurrencySubject } from './conc';

export const SUBJECT_AREAS: SubjectAreaMeta[] = [
  {
    id: 'mathematics',
    number: '01',
    title: 'Mathematics',
    shortTitle: 'Mathematics',
    description:
      'Discrete math, linear algebra, multivariable calculus, probability & stochastics, numerical stability, convexity, and information theory.',
  },
  {
    id: 'algorithms-and-theory',
    number: '02',
    title: 'Algorithms and Theory',
    shortTitle: 'Algorithms & Theory',
    description:
      'Cache-conscious data structures, graph & string algorithms, automata & complexity classes, computational geometry, and formal verification.',
  },
  {
    id: 'programming-languages',
    number: '03',
    title: 'Programming Languages',
    shortTitle: 'Languages & Compilers',
    description:
      'Execution models, lexical scoping & ownership semantics, functional persistence, object boundaries, SSA compilers, JITs, and MLIR/Triton.',
  },
  {
    id: 'systems',
    number: '04',
    title: 'Systems',
    shortTitle: 'Systems',
    description:
      'Digital logic, CPU/GPU architecture, systems programming, operating systems kernels, lock-free concurrency, parallel execution, and durable storage.',
  },
  {
    id: 'networks-and-distribution',
    number: '05',
    title: 'Networks and Distribution',
    shortTitle: 'Networks & Dist',
    description:
      'Layer 1–7 networking, BGP/QUIC/AI GPU fabrics, consensus & distributed transactions, capacity-driven system design, cloud planes, and BFT ledgers.',
  },
  {
    id: 'data-management',
    number: '06',
    title: 'Data Management',
    shortTitle: 'Data Management',
    description:
      'Storage engines, MVCC/ARIES, NewSQL, open lakehouses & stateful streaming, BM25/vector search, statistical inference, and uncertainty visualization.',
  },
  {
    id: 'software-engineering',
    number: '07',
    title: 'Software Engineering',
    shortTitle: 'Software Eng',
    description:
      'Shell & build toolchains, API evolution, deterministic/property testing, HdrHistogram tail profiling, HCI, browser engines, and mobile runtimes.',
  },
  {
    id: 'security-and-privacy',
    number: '08',
    title: 'Security and Privacy',
    shortTitle: 'Security & Privacy',
    description:
      'AEAD, signatures, Post-Quantum NIST ML-KEM/ML-DSA & ZKPs, threat modeling, Passkeys/Zanzibar/SLSA, differential privacy, and AI alignment ethics.',
  },
  {
    id: 'artificial-intelligence',
    number: '09',
    title: 'Artificial Intelligence',
    shortTitle: 'Artificial Intelligence',
    description:
      'LLM training & inference systems (FlashAttention-3, vLLM, DeepSeek MLA, GRPO, MCP), search/planning, classical ML, Transformers, and vision.',
  },
  {
    id: 'specialized-computing',
    number: '10',
    title: 'Specialized Computing',
    shortTitle: 'Specialized',
    description:
      'Spectral DSP & Fourier transforms, rasterization & path-tracing graphics, RTOS/embedded peripherals, robotics SLAM/MPC, and fault-tolerant quantum computing.',
  },
];

export const SUBJECT_AREA_BY_ID: Record<SubjectAreaId, SubjectAreaMeta> =
  SUBJECT_AREAS.reduce(
    (acc, area) => {
      acc[area.id] = area;
      return acc;
    },
    {} as Record<SubjectAreaId, SubjectAreaMeta>
  );

function planned(
  id: string,
  title: string,
  shortTitle: string,
  area: SubjectAreaId,
  plannedChapters: number,
  description: string
): Subject {
  return {
    id,
    title,
    shortTitle,
    description,
    status: 'planned',
    area,
    plannedChapters,
    modules: [],
  };
}

export const SUBJECTS: Subject[] = [
  // 01 · Mathematics (7)
  planned(
    'discrete-mathematics',
    'Discrete Mathematics',
    'Discrete Math',
    'mathematics',
    7,
    'Propositional & predicate logic, induction/structural proofs, combinatorics, modular number theory for cryptography, and graph theory.'
  ),
  planned(
    'linear-algebra',
    'Linear Algebra',
    'Linear Algebra',
    'mathematics',
    4,
    'Vector spaces, orthogonality, eigendecomposition, SVD/low-rank LoRA & KV-cache factorizations, and numerical matrix conditioning.'
  ),
  planned(
    'calculus',
    'Calculus',
    'Calculus',
    'mathematics',
    3,
    'Limits, multivariable chain rule, Jacobians/Hessians, Taylor approximations, reverse-mode differentiation, and continuous integration.'
  ),
  planned(
    'probability-and-statistics',
    'Probability & Statistics',
    'Probability',
    'mathematics',
    5,
    'Heavy-tail distributions, Markov chains, M/M/1 & M/G/1 queueing bounds, Bayesian inference, sequential testing, and A/B pitfalls.'
  ),
  planned(
    'numerical-computing',
    'Numerical Computing',
    'Numerical',
    'mathematics',
    3,
    'IEEE 754 / BF16 / FP8 / FP4 rounding error, condition numbers, numerically stable online softmax, root finding, and linear solvers.'
  ),
  planned(
    'optimization',
    'Optimization',
    'Optimization',
    'mathematics',
    3,
    'Convex sets, KKT optimality, linear & mixed-integer scheduling programs, Lagrangian duality, and SGD/AdamW/Muon convergence bounds.'
  ),
  planned(
    'information-theory',
    'Information Theory',
    'Info Theory',
    'mathematics',
    3,
    'Shannon entropy, KL divergence, arithmetic/ANS/zstd source coding, Nyquist & Shannon–Hartley channel capacity, and Reed–Solomon/LDPC FEC.'
  ),

  // 02 · Algorithms and Theory (5)
  planned(
    'data-structures',
    'Data Structures',
    'Data Structures',
    'algorithms-and-theory',
    6,
    'Cache-line memory layout, SwissTable SIMD hashing, B-trees & ART in RAM, persistent/Prolly trees, Ribbon filters, and succinct bitmaps.'
  ),
  planned(
    'algorithms',
    'Algorithms',
    'Algorithms',
    'algorithms-and-theory',
    10,
    'Amortized/potential analysis, graph shortest paths & max-flow, FST/zstd strings & ReDoS, HLL++ streaming sketches, external-memory & HNSW ANN.'
  ),
  planned(
    'theory-of-computation',
    'Theory of Computation',
    'Computation',
    'algorithms-and-theory',
    4,
    'Finite automata & linear-time regex engines, context-free grammars, undecidability reductions, and P/NP/PSPACE/BQP complexity classes.'
  ),
  planned(
    'computational-geometry',
    'Computational Geometry',
    'Comp Geometry',
    'algorithms-and-theory',
    3,
    'Robust orientation predicates, line-sweep & polygon clipping, convex hulls, R-trees, Voronoi/Delaunay tessellation, and k-d/BVH spatial queries.'
  ),
  planned(
    'formal-methods',
    'Formal Methods',
    'Formal Methods',
    'algorithms-and-theory',
    3,
    'TLA+ temporal specifications, Alloy relational modeling, explicit-state model checking, SMT/Z3 solvers, and inductive crash-safety invariants.'
  ),

  // 03 · Programming Languages (5)
  planned(
    'programming-fundamentals',
    'Programming Fundamentals',
    'Prog Basics',
    'programming-languages',
    4,
    'Abstract machines, stack vs. heap value representation, ABI calling conventions, structured control flow, buffered I/O, and error propagation.'
  ),
  planned(
    'programming-language-semantics',
    'Programming Language Semantics',
    'PL Semantics',
    'programming-languages',
    3,
    'Lexical closures & upvalues, structural/nominal type systems, Hindley–Milner inference, dynamic vtable dispatch, and Rust affine/borrow ownership.'
  ),
  planned(
    'functional-programming',
    'Functional Programming',
    'Functional',
    'programming-languages',
    3,
    'Higher-order combinators, algebraic data types, strict vs. lazy evaluation, structural sharing/persistent HAMTs, and monadic effect boundaries.'
  ),
  planned(
    'object-oriented-design',
    'Object-Oriented Design',
    'OO Design',
    'programming-languages',
    3,
    'Encapsulation & invariant boundaries, Liskov behavioral contracts, composition over inheritance, dependency inversion, and modular patterns.'
  ),
  planned(
    'compilers',
    'Compilers',
    'Compilers',
    'programming-languages',
    5,
    'Lexing & LR/Pratt parsing, SSA dataflow, graph-coloring register allocation, tiered JITs, concurrent GC (ZGC), MLIR/Triton, and Wasm codegen.'
  ),

  // 04 · Systems (7 — 3 active)
  planned(
    'digital-logic',
    'Digital Logic',
    'Digital Logic',
    'systems',
    3,
    'CMOS switching physics, Boolean minimization, adders/MUXes/ALUs, clocked D-flip-flops, metastability, setup/hold timing, and FPGA LUTs.'
  ),
  { ...computerArchitectureSubject, area: 'systems' },
  planned(
    'systems-programming',
    'Systems Programming',
    'Systems Prog',
    'systems',
    3,
    'POSIX process spawning, file descriptor inheritance, mmap/zero-copy memory, signal safety, epoll/kqueue multiplexing, and raw socket daemons.'
  ),
  { ...operatingSystemsSubject, area: 'systems' },
  { ...concurrencySubject, area: 'systems' },
  planned(
    'parallel-computing',
    'Parallel Computing',
    'Parallelism',
    'systems',
    3,
    'Amdahl/Gustafson scaling, Gunther USL contention/coherence, work-stealing deques, parallel prefix scan/reduce, and SIMT GPU execution.'
  ),
  planned(
    'storage-systems',
    'Storage Systems',
    'Storage Systems',
    'systems',
    3,
    'NVMe namespaces & ZNS flash translation layers, RAID parity/rebuild cliffs, erasure coding, Ceph/object tiering, and checksum scrubbers.'
  ),

  // 05 · Networks and Distribution (5 — 2 active)
  { ...computerNetworksSubject, area: 'networks-and-distribution' },
  { ...distributedSystemsSubject, area: 'networks-and-distribution' },
  planned(
    'system-design',
    'System Design',
    'System Design',
    'networks-and-distribution',
    4,
    'Back-of-the-envelope capacity planning, API/schema evolution, multi-region active-active, rate limiting, load shedding, and blast-radius cells.'
  ),
  planned(
    'cloud-computing',
    'Cloud Computing',
    'Cloud Computing',
    'networks-and-distribution',
    3,
    'AWS Nitro/hypervisor fleets, Kubernetes API/etcd/scheduler/CNI/CSI internals, HPA/Karpenter autoscaling, multi-tenant FinOps, and DR game days.'
  ),
  planned(
    'blockchain-systems',
    'Blockchain Systems',
    'Blockchains',
    'networks-and-distribution',
    3,
    'UTXO vs. account Merkle tries, deterministic VM gas metering, HotStuff/Mysticeti finality, optimistic/ZK rollups, and MEV ordering.'
  ),

  // 06 · Data Management (5 — 1 active)
  { ...databasesStorageEnginesSubject, area: 'data-management' },
  planned(
    'data-engineering',
    'Data Engineering',
    'Data Engineering',
    'data-management',
    4,
    'WAL logical CDC (Debezium), dimensional/Medallion modeling, Spark/Flink stateful DAGs, Iceberg compaction, backfill idempotency, and lineage.'
  ),
  planned(
    'information-retrieval',
    'Information Retrieval',
    'Info Retrieval',
    'data-management',
    3,
    'Lucene inverted indexes, FST dictionaries, Roaring Bitmaps, BM25 scoring, Hybrid BM25+Vector RRF fusion, cross-encoder reranking, and NDCG.'
  ),
  planned(
    'data-science',
    'Data Science',
    'Data Science',
    'data-management',
    3,
    'Sampling bias & unit-of-analysis traps, data drift & leakage, causal/quasi-experimental inference, Simpson’s paradox, and reproducible pipelines.'
  ),
  planned(
    'data-visualization',
    'Data Visualization',
    'Data Viz',
    'data-management',
    2,
    'Perceptual channels, log/quantile scales, ECDF & tail-percentile heatmaps (HdrHistogram), confidence intervals, and uncertainty encodings.'
  ),

  // 07 · Software Engineering (7)
  planned(
    'developer-tools',
    'Developer Tools',
    'Dev Tools',
    'software-engineering',
    3,
    'POSIX shell pipelines, Git DAG/packfile internals, PubGrub SAT dependency resolution, hermetic Bazel/Nix builds, DWARF symbols, and rr debugging.'
  ),
  planned(
    'software-engineering',
    'Software Engineering',
    'Software Eng',
    'software-engineering',
    3,
    'Domain boundaries, semantic & wire backward compatibility, feature flags & progressive rollouts, code review culture, and DORA telemetry.'
  ),
  planned(
    'software-testing',
    'Software Testing',
    'Testing',
    'software-engineering',
    3,
    'Hermetic unit/integration pyramids, property-based testing (QuickCheck/Hypothesis), AFL++/libFuzzer, Deterministic Simulation Testing (DST), and chaos.'
  ),
  planned(
    'performance-engineering',
    'Performance Engineering',
    'Perf Eng',
    'software-engineering',
    3,
    'HdrHistogram & coordinated omission, CPU/off-CPU flame graphs, PMU hardware counters, microbenchmark traps, and Little’s Law backpressure.'
  ),
  planned(
    'human-computer-interaction',
    'Human–Computer Interaction',
    'HCI',
    'software-engineering',
    3,
    'Fitts’s Law & keystroke cognitive models, progressive disclosure, keyboard-first command palettes, WCAG AA+ accessibility, and error recovery.'
  ),
  planned(
    'web-development',
    'Web Development',
    'Web Dev',
    'software-engineering',
    4,
    'Blink/Gecko DOM/layout/paint/compositor pipeline, V8 TurboFan/Maglev JIT & GC, Core Web Vitals, Cache-Control/CDN semantics, CSP, and Web Workers.'
  ),
  planned(
    'mobile-development',
    'Mobile Development',
    'Mobile Dev',
    'software-engineering',
    3,
    'iOS/Android app lifecycles, unidirectional UI state, 120 Hz vsync frame budgets, SQLite offline conflict sync, battery wakeups, and keychain enclaves.'
  ),

  // 08 · Security and Privacy (3)
  planned(
    'cryptography',
    'Cryptography',
    'Cryptography',
    'security-and-privacy',
    8,
    'IND-CCA AEAD (AES-GCM/ChaCha20), Ed25519, TLS 1.3 & Signal Double Ratchet, NIST PQC (ML-KEM/ML-DSA), zk-SNARKs/STARKs, MPC/FHE, and HSM KMS.'
  ),
  planned(
    'computer-security',
    'Computer Security',
    'Comp Security',
    'security-and-privacy',
    8,
    'Threat modeling, Passkeys/WebAuthn & OIDC, Zanzibar ReBAC, XSS/SSRF/SQLi, SLSA/Sigstore/XZ supply-chain security, cloud IAM/K8s, and IR forensics.'
  ),
  planned(
    'ethics-and-privacy',
    'Ethics and Privacy',
    'Ethics & Privacy',
    'security-and-privacy',
    3,
    'Epsilon-delta differential privacy, PATE/DP-SGD, algorithmic fairness impossibility, provenance/accountability auditing, and datacenter energy budgets.'
  ),

  // 09 · Artificial Intelligence (5 — 1 active)
  { ...mlSystemsForAiSubject, area: 'artificial-intelligence' },
  planned(
    'artificial-intelligence',
    'Artificial Intelligence',
    'AI Search & Planning',
    'artificial-intelligence',
    4,
    'A*/IDA* heuristic search, constraint satisfaction & SAT, MCTS & AlphaZero game trees, MDPs, POMDPs, and classical symbolic planning.'
  ),
  planned(
    'deep-learning',
    'Deep Learning',
    'Deep Learning',
    'artificial-intelligence',
    3,
    'Loss landscapes, AdamW/LayerNorm/ResNet dynamics, ViTs, Diffusion/Flow-Matching generative architectures, scaling laws (Chinchilla), and regularization.'
  ),
  planned(
    'natural-language-processing',
    'Natural Language Processing',
    'NLP',
    'artificial-intelligence',
    4,
    'Byte-level BPE tokenization, distributional semantics, Transformer positional generalization (RoPE/ALiBi), beam/nucleus decoding, and long-context evals.'
  ),
  planned(
    'computer-vision',
    'Computer Vision',
    'Comp Vision',
    'artificial-intelligence',
    3,
    'Pinhole/epipolar camera geometry, spatial convolutions & Vision Transformers, CLIP multimodal alignment, object detection, and 3D Gaussian/NeRF.'
  ),

  // 10 · Specialized Computing (5)
  planned(
    'signal-processing',
    'Signal Processing',
    'Signal Proc',
    'specialized-computing',
    3,
    'Nyquist–Shannon sampling & aliasing, quantization SNR, Cooley–Tukey FFT & RoPE frequency spectra, FIR/IIR filters, and wavelet transforms.'
  ),
  planned(
    'computer-graphics',
    'Computer Graphics',
    'Comp Graphics',
    'specialized-computing',
    3,
    'Homogeneous transforms, tile-based GPU rasterization, PBR microfacet BRDFs, BVH acceleration structures, ray/path tracing, and mesh shaders.'
  ),
  planned(
    'embedded-systems',
    'Embedded Systems',
    'Embedded',
    'specialized-computing',
    4,
    'Bare-metal MMIO & volatile semantics, DMA ring descriptors, SPI/I2C/CAN buses, priority-inheritance RTOS tasks, WCET analysis, and watchdogs.'
  ),
  planned(
    'robotics',
    'Robotics',
    'Robotics',
    'specialized-computing',
    3,
    'SE(3) rigid transforms & quaternions, forward/inverse kinematics, EKF & factor-graph SLAM localization, RRT*/trajectory planning, and PID/MPC control.'
  ),
  planned(
    'quantum-computing',
    'Quantum Computing',
    'Quantum',
    'specialized-computing',
    4,
    'Dirac state vectors, Bloch sphere & Clifford+T gates, Bell entanglement & QFT/Shor/Grover, decoherence noise, and Surface/qLDPC error correction.'
  ),
];

export function findSubject(subjectId: string): Subject | undefined {
  return SUBJECTS.find((s) => s.id === subjectId);
}

export function findSectionRoute(
  subjectId: string,
  moduleId: string,
  topicId: string,
  sectionId: string
): { subject: Subject; module: Module; topic: Topic; section: Section } | null {
  const subject = findSubject(subjectId);
  if (!subject) return null;
  const module = subject.modules.find((m) => m.id === moduleId);
  if (!module) return null;
  const topic = module.topics.find((t) => t.id === topicId);
  if (!topic) return null;
  const section = topic.sections.find((sec) => sec.id === sectionId);
  if (!section) return null;
  return { subject, module, topic, section };
}

export function getFlatReadySections(subject: Subject) {
  const list: Array<{
    module: Module;
    topic: Topic;
    section: Section;
    path: string;
  }> = [];

  for (const module of subject.modules) {
    for (const topic of module.topics) {
      for (const section of topic.sections) {
        list.push({
          module,
          topic,
          section,
          path: `/${subject.id}/${module.id}/${topic.id}/${section.id}`,
        });
      }
    }
  }
  return list;
}

export function buildSearchIndex(): SearchEntry[] {
  const entries: SearchEntry[] = [];

  for (const subject of SUBJECTS) {
    if (subject.status !== 'active') continue;
    entries.push({
      id: `sub-${subject.id}`,
      kind: 'subject',
      title: subject.title,
      subtitle: `${subject.modules.length} modules`,
      path: `/${subject.id}`,
      keywords: `${subject.title} ${subject.description}`,
    });

    for (const module of subject.modules) {
      for (const topic of module.topics) {
        if (topic.sections.length === 0) continue;
        const firstSec = topic.sections[0];
        entries.push({
          id: `top-${subject.id}-${topic.id}`,
          kind: 'topic',
          title: `${topic.number} ${topic.title}`,
          subtitle: `${subject.shortTitle} · Module ${module.number}: ${module.title}`,
          path: `/${subject.id}/${module.id}/${topic.id}/${firstSec.id}`,
          keywords: `${topic.title} ${topic.summary}`,
        });

        for (const section of topic.sections) {
          const secPath = `/${subject.id}/${module.id}/${topic.id}/${section.id}`;
          entries.push({
            id: `sec-${subject.id}-${section.id}`,
            kind: 'section',
            title: `${section.number} ${section.title}`,
            subtitle: `${topic.title} · ${section.slides.length} slides`,
            path: secPath,
            depth: section.depth,
            keywords: `${section.title} ${section.summary} ${section.terms.join(' ')}`,
          });

          section.slides.forEach((slide, idx) => {
            entries.push({
              id: `sld-${section.id}-${slide.id}`,
              kind: 'slide',
              title: slide.title,
              subtitle: `§${section.number} ${section.title} · Slide ${idx + 1}`,
              path: `${secPath}?slide=${idx + 1}`,
              depth: section.depth,
              keywords: `${slide.title} ${slide.subtitle ?? ''} ${(slide.terms ?? []).join(' ')}`,
            });
          });
        }
      }
    }
  }

  return entries;
}
