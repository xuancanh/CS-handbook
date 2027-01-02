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
import { systemsProgrammingSubject } from './sysprog';
import { storageSystemsSubject } from './storage';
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
import { deepLearningLlmsSubject } from './deeplearning';
import { dataEngineeringSubject } from './dataeng';
import { developerToolsSubject } from './devtools';
import { softwareEngineeringSubject } from './swe';
import { artificialIntelligenceSubject } from './ai';
import { naturalLanguageProcessingSubject } from './nlp';
import { computerVisionSubject } from './cv';
import { calculusSubject } from './calculus';
import { numericalComputingSubject } from './numcomp';
import { theoryOfComputationSubject } from './toc';
import { computationalGeometrySubject } from './compgeom';
import { programmingFundamentalsSubject } from './progfund';
import { functionalProgrammingSubject } from './fp';
import { objectOrientedDesignSubject } from './ood';
import { digitalLogicSubject } from './dlogic';
import { blockchainSystemsSubject } from './blockchain';
import { dataScienceSubject } from './datascience';
import { dataVisualizationSubject } from './dataviz';
import { humanComputerInteractionSubject } from './hci';
import { mobileDevelopmentSubject } from './mobile';
import { ethicsAndPrivacySubject } from './ethics';
import { signalProcessingSubject } from './dsp';
import { computerGraphicsSubject } from './graphics';
import { embeddedSystemsSubject } from './embedded';
import { roboticsSubject } from './robotics';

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

export const SUBJECTS: Subject[] = [
  // 01 · Mathematics (7 — 7 active)
  { ...discreteMathematicsSubject, area: 'mathematics' },
  { ...linearAlgebraSubject, area: 'mathematics' },
  { ...calculusSubject, area: 'mathematics' },
  { ...probabilityStatisticsSubject, area: 'mathematics' },
  { ...numericalComputingSubject, area: 'mathematics' },
  { ...optimizationSubject, area: 'mathematics' },
  { ...informationTheorySubject, area: 'mathematics' },

  // 02 · Algorithms and Theory (5 — 5 active)
  { ...dataStructuresSubject, area: 'algorithms-and-theory' },
  { ...algorithmsSubject, area: 'algorithms-and-theory' },
  { ...theoryOfComputationSubject, area: 'algorithms-and-theory' },
  { ...computationalGeometrySubject, area: 'algorithms-and-theory' },
  { ...formalMethodsSubject, area: 'algorithms-and-theory' },

  // 03 · Programming Languages (5 — 5 active)
  { ...programmingFundamentalsSubject, area: 'programming-languages' },
  { ...plSemanticsSubject, area: 'programming-languages' },
  { ...functionalProgrammingSubject, area: 'programming-languages' },
  { ...objectOrientedDesignSubject, area: 'programming-languages' },
  { ...compilersSubject, area: 'programming-languages' },

  // 04 · Systems (7 — 7 active)
  { ...digitalLogicSubject, area: 'systems' },
  { ...computerArchitectureSubject, area: 'systems' },
  { ...systemsProgrammingSubject, area: 'systems' },
  { ...operatingSystemsSubject, area: 'systems' },
  { ...concurrencySubject, area: 'systems' },
  { ...parallelComputingSubject, area: 'systems' },
  { ...storageSystemsSubject, area: 'systems' },

  // 05 · Networks and Distribution (5 — 5 active)
  { ...computerNetworksSubject, area: 'networks-and-distribution' },
  { ...distributedSystemsSubject, area: 'networks-and-distribution' },
  { ...systemDesignSubject, area: 'networks-and-distribution' },
  { ...cloudComputingSubject, area: 'networks-and-distribution' },
  { ...blockchainSystemsSubject, area: 'networks-and-distribution' },

  // 06 · Data Management (5 — 5 active)
  { ...databasesStorageEnginesSubject, area: 'data-management' },
  { ...dataEngineeringSubject, area: 'data-management' },
  { ...informationRetrievalSubject, area: 'data-management' },
  { ...dataScienceSubject, area: 'data-management' },
  { ...dataVisualizationSubject, area: 'data-management' },

  // 07 · Software Engineering (7 — 7 active)
  { ...developerToolsSubject, area: 'software-engineering' },
  { ...softwareEngineeringSubject, area: 'software-engineering' },
  { ...softwareTestingSubject, area: 'software-engineering' },
  { ...performanceEngineeringSubject, area: 'software-engineering' },
  { ...humanComputerInteractionSubject, area: 'software-engineering' },
  { ...webDevelopmentSubject, area: 'software-engineering' },
  { ...mobileDevelopmentSubject, area: 'software-engineering' },

  // 08 · Security and Privacy (3 — 3 active)
  { ...cryptographySubject, area: 'security-and-privacy' },
  { ...computerSecuritySubject, area: 'security-and-privacy' },
  { ...ethicsAndPrivacySubject, area: 'security-and-privacy' },

  // 09 · Artificial Intelligence (5 — 5 active)
  { ...mlSystemsForAiSubject, area: 'artificial-intelligence' },
  { ...artificialIntelligenceSubject, area: 'artificial-intelligence' },
  { ...deepLearningLlmsSubject, area: 'artificial-intelligence' },
  { ...naturalLanguageProcessingSubject, area: 'artificial-intelligence' },
  { ...computerVisionSubject, area: 'artificial-intelligence' },

  // 10 · Specialized Computing (5 — 5 active)
  { ...signalProcessingSubject, area: 'specialized-computing' },
  { ...computerGraphicsSubject, area: 'specialized-computing' },
  { ...embeddedSystemsSubject, area: 'specialized-computing' },
  { ...roboticsSubject, area: 'specialized-computing' },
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
