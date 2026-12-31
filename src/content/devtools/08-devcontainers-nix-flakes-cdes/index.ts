import type { Module } from '@/types/content';
import { driftAndDevcontainersTopic } from './driftAndDevcontainers';
import { nixFlakesAndCowSnapshotsTopic } from './nixFlakesAndCowSnapshots';
import { cloudCdesAndParityLabTopic } from './cloudCdesAndParityLab';

export const devtoolsModule08DevEnvsCdes: Module = {
  id: '08-devcontainers-nix-flakes-cdes',
  number: 8,
  title: 'Reproducible Dev Environments, Devcontainers & Cloud CDEs',
  subtitle:
    'Eliminating OpenSSL/glibc/Python host drift, devcontainer.json OCI specs vs. UID/GID bind-mount ownership & macOS VirtioFS syscall tax, Nix Flakes (flake.lock) + nix-direnv declarative shells, ZFS/Btrfs/overlayfs CoW workspace snapshots, pre-warmed Cloud CDEs (Coder, Gitpod, Codespaces), and p95 inner-loop latency & CI parity.',
  prerequisites:
    'Chapters 1–7 (Shells, Nix Content-Addressed Closures, Build Systems, and LSPs).',
  status: 'ready',
  topics: [
    driftAndDevcontainersTopic,
    nixFlakesAndCowSnapshotsTopic,
    cloudCdesAndParityLabTopic,
  ],
};
