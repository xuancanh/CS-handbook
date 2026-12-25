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
import { cryptographySubject } from './crypto';
import { computerSecuritySubject } from './sec';
import { dataStructuresSubject } from './ds';
import { compilersSubject } from './compilers';
import { systemDesignSubject } from './sysdesign';
import { algorithmsSubject } from './algo';
import { cloudComputingSubject } from './cloud';
import { informationRetrievalSubject } from './ir';
import { discreteMathematicsSubject } from './discrete';
import { linearAlgebraSubject } from './linalg';
import { probabilityStatisticsSubject } from './probstat';
import { optimizationSubject } from './optim';
import { informationTheorySubject } from './infotheory';
import { formalMethodsSubject } from './formal';
import { plSemanticsSubject } from './plsem';
import { parallelComputingSubject } from './parallel';
import { softwareTestingSubject } from './testing';
import { performanceEngineeringSubject } from './perf';
import { webDevelopmentSubject } from './webdev';
import { quantumComputingSubject } from './quantum';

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
  // 01 · Mathematics (7 — 5 active)
  { ...discreteMathematicsSubject, area: 'mathematics' },
  { ...linearAlgebraSubject, area: 'mathematics' },
  planned(
    'calculus',
    'Calculus',
    'Calculus',
    'mathematics',
    5,
    'Limits & continuity, 1D derivatives/integrals, multivariable gradients & Hessians, vector calculus/Stokes/ODEs, and reverse-mode autodiff & physics/graphics sims.'
  ),
  { ...probabilityStatisticsSubject, area: 'mathematics' },
  planned(
    'numerical-computing',
    'Numerical Computing',
    'Numerical',
    'mathematics',
    5,
    'IEEE 754/BF16/FP8/FP4 arithmetic, conditioning & stability, LU/QR/Cholesky & eigensolvers, root finding/splines/quadrature, and online softmax/FlashAttention numerics.'
  ),
  { ...optimizationSubject, area: 'mathematics' },
  { ...informationTheorySubject, area: 'mathematics' },

  // 02 · Algorithms and Theory (5 — 3 active)
  { ...dataStructuresSubject, area: 'algorithms-and-theory' },
  { ...algorithmsSubject, area: 'algorithms-and-theory' },
  planned(
    'theory-of-computation',
    'Theory of Computation',
    'Computation',
    'algorithms-and-theory',
    6,
    'Regular languages & DFA/NFA, context-free grammars & PDAs, Turing machines & decidability (Rice), time/space classes (P/NP/PSPACE/L), IP/PCP/BQP, and compiler/regex engines.'
  ),
  planned(
    'computational-geometry',
    'Computational Geometry',
    'Comp Geometry',
    'algorithms-and-theory',
    5,
    'Robust geometric predicates, convex hulls & line sweep, Delaunay/Voronoi tessellation, spatial trees (k-d/R-tree/BVH), and PostGIS/H3/ray-tracing applications.'
  ),
  { ...formalMethodsSubject, area: 'algorithms-and-theory' },

  // 03 · Programming Languages (5 — 2 active)
  planned(
    'programming-fundamentals',
    'Programming Fundamentals',
    'Prog Basics',
    'programming-languages',
    6,
    'Values, types & control flow, stack frames & recursion, pointers/heap/ownership basics, modularity & error handling, buffered I/O & async basics, and CLI/leak debugging.'
  ),
  { ...plSemanticsSubject, area: 'programming-languages' },
  planned(
    'functional-programming',
    'Functional Programming',
    'Functional',
    'programming-languages',
    5,
    'Pure functions & immutability, ADTs & pattern matching, laziness, functors/monads, structural sharing (HAMTs/Ropes), and effect systems (ZIO/Cats).'
  ),
  planned(
    'object-oriented-design',
    'Object-Oriented Design',
    'OO Design',
    'programming-languages',
    5,
    'Encapsulation & interfaces, SOLID/Liskov & composition over inheritance, core GoF patterns, Domain-Driven Design aggregates, and evolvable SDKs/modular monoliths.'
  ),
  { ...compilersSubject, area: 'programming-languages' },

  // 04 · Systems (7 — 4 active)
  planned(
    'digital-logic',
    'Digital Logic',
    'Digital Logic',
    'systems',
    5,
    'Boolean algebra & Karnaugh maps, combinational adders/MUX/ALUs, sequential flip-flops/FSMs & setup/hold timing, Verilog/FPGA synthesis, and out-of-order/systolic hardware.'
  ),
  { ...computerArchitectureSubject, area: 'systems' },
  planned(
    'systems-programming',
    'Systems Programming',
    'Systems Prog',
    'systems',
    6,
    'ELF/virtual memory layout, POSIX processes/signals/pipes, buffered vs. FD I/O, epoll/kqueue/io_uring multiplexing, zero-copy IPC/mmap, and daemon/gdb/strace triage.'
  ),
  { ...operatingSystemsSubject, area: 'systems' },
  { ...concurrencySubject, area: 'systems' },
  { ...parallelComputingSubject, area: 'systems' },
  planned(
    'storage-systems',
    'Storage Systems',
    'Storage Systems',
    'systems',
    6,
    'HDD physics vs. NAND FTL wear-leveling, NVMe/ZNS/FDP protocols, RAID & Reed–Solomon erasure coding, ext4/ZFS CoW filesystems, and Ceph/S3 disaggregated tail recovery.'
  ),

  // 05 · Networks and Distribution (5 — 4 active)
  { ...computerNetworksSubject, area: 'networks-and-distribution' },
  { ...distributedSystemsSubject, area: 'networks-and-distribution' },
  { ...systemDesignSubject, area: 'networks-and-distribution' },
  { ...cloudComputingSubject, area: 'networks-and-distribution' },
  planned(
    'blockchain-systems',
    'Blockchain Systems',
    'Blockchains',
    'networks-and-distribution',
    6,
    'Hash chains, Merkle tries & signatures, UTXO vs. account models, Nakamoto vs. BFT/PoS finality, EVM/Move gas execution, Optimistic/ZK rollups, MEV & contract security.'
  ),

  // 06 · Data Management (5 — 2 active)
  { ...databasesStorageEnginesSubject, area: 'data-management' },
  planned(
    'data-engineering',
    'Data Engineering',
    'Data Engineering',
    'data-management',
    7,
    'Avro/Protobuf/Parquet & ingestion, Spark/DuckDB batch, Debezium CDC & Flink watermarks, Iceberg/Delta lakehouses, Dagster/Airflow lineage, and zero-copy Arrow backfills.'
  ),
  { ...informationRetrievalSubject, area: 'data-management' },
  planned(
    'data-science',
    'Data Science',
    'Data Science',
    'data-management',
    5,
    'Sampling, data quality & EDA traps, hypothesis testing & power, observational causal inference (DID/IV), CUPED A/B platforms & network spillover, and decision memos.'
  ),
  planned(
    'data-visualization',
    'Data Visualization',
    'Data Viz',
    'data-management',
    5,
    'Visual perception & marks/channels, distributions & uncertainty, log/tail plots (HdrHistogram), WebGL/Canvas rendering, and production SRE telemetry dashboards.'
  ),

  // 07 · Software Engineering (7 — 3 active)
  planned(
    'developer-tools',
    'Developer Tools',
    'Dev Tools',
    'software-engineering',
    6,
    'POSIX shell pipelines, Git DAG/packfile internals, PubGrub SAT lockfiles, Bazel/Buck2 remote caching, rr time-travel debugging & LSPs, and hermetic CI/artifact signing.'
  ),
  planned(
    'software-engineering',
    'Software Engineering',
    'Software Eng',
    'software-engineering',
    6,
    'Requirements, RFCs & ADRs, modularity & coupling, backwards-compatible APIs, trunk-based dev & feature flags, Strangler Fig migrations, and incident/org scaling.'
  ),
  { ...softwareTestingSubject, area: 'software-engineering' },
  { ...performanceEngineeringSubject, area: 'software-engineering' },
  planned(
    'human-computer-interaction',
    'Human–Computer Interaction',
    'HCI',
    'software-engineering',
    5,
    'Human perception & Fitts’s/Hick’s laws, task analysis & wireframing, WCAG AA accessibility & ARIA, <100 ms latency usability, and streaming/agentic AI UX trust.'
  ),
  { ...webDevelopmentSubject, area: 'software-engineering' },
  planned(
    'mobile-development',
    'Mobile Development',
    'Mobile Dev',
    'software-engineering',
    6,
    'iOS/Android lifecycles & sandboxing, SwiftUI/Compose unidirectional state, 120 Hz frame budgets, offline-first SQLite/CRDTs, battery wakeups, and app-store rollouts.'
  ),

  // 08 · Security and Privacy (3 — 2 active)
  { ...cryptographySubject, area: 'security-and-privacy' },
  { ...computerSecuritySubject, area: 'security-and-privacy' },
  planned(
    'ethics-and-privacy',
    'Ethics and Privacy',
    'Ethics & Privacy',
    'security-and-privacy',
    5,
    'Computing ethics & dual-use governance, k-anonymity vs. (epsilon, delta)-differential privacy, DP-SGD & federated analytics, fairness impossibility theorems, and AI provenance/energy.'
  ),

  // 09 · Artificial Intelligence (5 — 1 active)
  { ...mlSystemsForAiSubject, area: 'artificial-intelligence' },
  planned(
    'artificial-intelligence',
    'Artificial Intelligence',
    'AI Search & Planning',
    'artificial-intelligence',
    6,
    'Rational agents & BFS/DFS/IDS, A*/IDA* admissible heuristics, CSP & SAT/CDCL solvers, Minimax/Alpha-Beta/MCTS, MDPs & POMDPs, and symbolic + LLM PDDL planning.'
  ),
  planned(
    'deep-learning',
    'Deep Learning',
    'Deep Learning',
    'artificial-intelligence',
    6,
    'Perceptrons & MLPs, backprop/ResNets/Norm geometry, AdamW/Muon & Double Descent, CNN/Transformer/SSM architectures, VAE/GAN/Diffusion/Flow Matching, and Chinchilla scaling.'
  ),
  planned(
    'natural-language-processing',
    'Natural Language Processing',
    'NLP',
    'artificial-intelligence',
    6,
    'N-grams & linguistic structure, embeddings & byte-level BPE, RNN/LSTM to Self-Attention, RoPE/ALiBi length generalization, beam/top-p/min-p decoding, and long-context grounding.'
  ),
  planned(
    'computer-vision',
    'Computer Vision',
    'Comp Vision',
    'artificial-intelligence',
    6,
    'Image formation & spatial filtering, SIFT & optical flow, pinhole/epipolar geometry, CNNs/ViTs & DETR/YOLO detection, SAM/CLIP multimodal VLMs, and NeRF/3D Gaussian Splatting.'
  ),

  // 10 · Specialized Computing (5 — 1 active)
  planned(
    'signal-processing',
    'Signal Processing',
    'Signal Proc',
    'specialized-computing',
    5,
    'Nyquist–Shannon sampling & aliasing, LTI systems & convolution, Z-transform & DFT/FFT windowing, FIR/IIR filters & fixed-point SNR, and wavelets/OFDM/Opus codecs.'
  ),
  planned(
    'computer-graphics',
    'Computer Graphics',
    'Comp Graphics',
    'specialized-computing',
    6,
    '2D/3D transforms & quaternions, rasterization & Z-buffers, shaders/textures/mipmaps, PBR microfacet BRDFs, path tracing & BVH acceleration, and Vulkan/WebGPU mesh shaders.'
  ),
  planned(
    'embedded-systems',
    'Embedded Systems',
    'Embedded',
    'specialized-computing',
    6,
    'MCU memory maps & volatile/MMIO, timers/interrupts/DMA rings, UART/SPI/I2C/CAN buses, RTOS scheduling & WCET analysis, OTA/watchdogs/secure boot, and HIL debugging.'
  ),
  planned(
    'robotics',
    'Robotics',
    'Robotics',
    'specialized-computing',
    6,
    'SO(3)/SE(3) transforms & kinematics, Kalman/EKF & factor-graph SLAM, RRT*/PRM motion planning, PID/LQR/MPC control, and sim-to-real VLA policy execution & safety.'
  ),
  { ...quantumComputingSubject, area: 'specialized-computing' },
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
