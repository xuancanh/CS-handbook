import type { Module } from '@/types/content';
import { gitObjectStoreDagTopic } from './gitObjectStoreDag';
import { mergeOrtPackfilesBitmapsTopic } from './mergeOrtPackfilesBitmaps';
import { reflogGcBisectTopic } from './reflogGcBisect';

export const devtoolsModule02GitInternals: Module = {
  id: '02-git-dag-packfiles-deltas',
  number: 2,
  title: 'Version Control Internals — Git Content-Addressable DAG, Packfiles & Delta Compression',
  subtitle:
    'SHA-1/SHA-256 object store (blob/tree/commit/tag + zlib), HEAD & binary .git/index stat cache, 3-way vs recursive & ORT merge engines, packfile (.pack/.idx) OFS_DELTA compression, commit-graph + EWAH bitmaps, reflog/GC windows, and git bisect run.',
  prerequisites: 'Chapter 1 (POSIX CLI & Files); cryptographic hashes and Merkle DAGs are introduced from first principles in Section 2.1.',
  status: 'ready',
  topics: [
    gitObjectStoreDagTopic,
    mergeOrtPackfilesBitmapsTopic,
    reflogGcBisectTopic,
  ],
};
