import type { Module } from '@/types/content';
import { mtimeTrapsAndBuildSystemsALaCarteTopic } from './mtimeTrapsAndBuildSystemsALaCarte';
import { hermeticSandboxingAndEarlyCutoffTopic } from './hermeticSandboxingAndEarlyCutoff';
import { casReapiBwobAndBuck2Topic } from './casReapiBwobAndBuck2';

export const devtoolsModule05BuildSystems: Module = {
  id: '05-build-systems-bazel-buck2-reapi',
  number: 5,
  title: 'Build Systems à la Carte — Incremental DAGs, Bazel/Buck2 & Remote Execution',
  subtitle:
    'Timestamp (mtime) skew traps in Make/Ninja, Build Systems à la Carte (Mokhov, Mitchell & Peyton Jones, ICFP 2018) Scheduler × Trace taxonomy, Early Cutoff invariants, Linux namespace hermetic sandboxing, ijar/rmeta pipelining, REAPI v2 CAS + Action Cache, Build-Without-the-Bytes (BwoB), and Buck2 DICE.',
  prerequisites:
    'Chapter 4 (Dependency Resolution & Hermetic Stores); Linux namespaces and sandboxing are introduced from first principles in Section 5.2.',
  status: 'ready',
  topics: [
    mtimeTrapsAndBuildSystemsALaCarteTopic,
    hermeticSandboxingAndEarlyCutoffTopic,
    casReapiBwobAndBuck2Topic,
  ],
};
