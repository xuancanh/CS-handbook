import type { Module } from '@/types/content';
import { monorepoCliffsPartialSparseTopic } from './monorepoCliffsPartialSparse';
import { vfsScalarEdenStackedDiffsTopic } from './vfsScalarEdenStackedDiffs';
import { jujutsuVcsLabTopic } from './jujutsuVcsLab';

export const devtoolsModule03MonorepoJujutsu: Module = {
  id: '03-monorepo-scaling-vfs-jujutsu',
  number: 3,
  title: 'Monorepo Scaling & Next-Gen VCS (sparse-checkout, VFS & Jujutsu)',
  subtitle:
    'Why Git collapses at 10^6+ files (lstat/index/network cliffs), Partial Clones (--filter=blob:none), OS fsmonitor, sparse-checkout Cone Mode + Sparse Index, Scalar/GVFS vs Meta EdenFS FUSE materialization, Stacked Diffs & LSC sharding, and 2024–2026 jj (Jujutsu).',
  prerequisites: 'Chapter 2 (Git Object Store, Packfiles & .git/index).',
  status: 'ready',
  topics: [
    monorepoCliffsPartialSparseTopic,
    vfsScalarEdenStackedDiffsTopic,
    jujutsuVcsLabTopic,
  ],
};
