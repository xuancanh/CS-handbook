import type { Module } from '@/types/content';
import { semverAndSatComplexityTopic } from './semverAndSatComplexity';
import { cdclAndPubgrubSolversTopic } from './cdclAndPubgrubSolvers';
import { lockfilesPnpmAndNixStoreTopic } from './lockfilesPnpmAndNixStore';

export const devtoolsModule04DepsPubgrubNix: Module = {
  id: '04-dependency-sat-pubgrub-nix',
  number: 4,
  title: 'Dependency Resolution, SAT/PubGrub Solvers & Hermetic Package Stores',
  subtitle:
    'SemVer ranges (^, ~), diamond conflicts & 3-SAT NP-completeness reduction, CDCL vs. PubGrub interval incompatibilities & backjumping, Python PEP 658/uv vs. Go MVS, universal lockfiles, pnpm CAS hardlinks, and Nix/Guix input-addressed vs. content-addressed closures.',
  prerequisites:
    'Chapter 2 (Git Object DAG & Packfiles) & Chapter 3 (Monorepo Scaling & Hermetic Developer Workspaces).',
  status: 'ready',
  topics: [
    semverAndSatComplexityTopic,
    cdclAndPubgrubSolversTopic,
    lockfilesPnpmAndNixStoreTopic,
  ],
};
