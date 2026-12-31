import type { Subject } from '@/types/content';
import { devtoolsModule01ShellCli } from './01-posix-shell-pipelines-tty-cli';
import { devtoolsModule02GitInternals } from './02-git-dag-packfiles-deltas';
import { devtoolsModule03MonorepoJujutsu } from './03-monorepo-scaling-vfs-jujutsu';
import { devtoolsModule04DepsPubgrubNix } from './04-dependency-sat-pubgrub-nix';
import { devtoolsModule05BuildSystems } from './05-build-systems-bazel-buck2-reapi';
import { devtoolsModule06DebuggersRr } from './06-debuggers-dwarf-time-travel-rr';
import { devtoolsModule07LspSalsa } from './07-lsp-treesitter-salsa-codemods';
import { devtoolsModule08DevEnvsCdes } from './08-devcontainers-nix-flakes-cdes';
import { devtoolsModule09CiAiTooling } from './09-ci-runners-caching-ai-tooling';

export const developerToolsSubject: Subject = {
  id: 'developer-tools',
  title: 'Developer Tools',
  shortTitle: 'Dev Tools',
  description:
    'Complete 9-chapter Developer Tools course: POSIX Shell parsing, 8-step expansion, dup2() redirections, PTY/TTY job control & CLI pipelines; Git content-addressable DAGs, binary .git/index, ORT merges, packfile OFS_DELTA compression & bitmaps; Monorepo scaling, partial clones, sparse-checkout, Scalar/EdenFS VFS & Jujutsu (jj); SemVer NP-completeness, CDCL/PubGrub dependency solvers, universal lockfiles & Nix/pnpm CAS stores; Build Systems à la Carte, hermetic Linux sandboxes, early cutoff, Bazel/REAPI v2, BwoB & Buck2 DICE; ptrace breakpoints/watchpoints, DWARF/CFI/split-DWARF symbolization, core dumps & Mozilla rr deterministic time-travel debugging; LSP JSON-RPC/UTF-16 offsets, incremental Tree-sitter CSTs, Salsa query DAGs, Zoekt trigram search & ast-grep/Comby codemods; Devcontainers, Nix Flakes, ZFS/Btrfs/overlayfs CoW snapshots & Cloud CDE parity; and Ephemeral Firecracker CI runners, distributed cache economics, OIDC provenance & 2024–2026 AI coding agents and MCP sandboxing.',
  status: 'active',
  modules: [
    { ...devtoolsModule01ShellCli, number: 1 },
    { ...devtoolsModule02GitInternals, number: 2 },
    { ...devtoolsModule03MonorepoJujutsu, number: 3 },
    { ...devtoolsModule04DepsPubgrubNix, number: 4 },
    { ...devtoolsModule05BuildSystems, number: 5 },
    { ...devtoolsModule06DebuggersRr, number: 6 },
    { ...devtoolsModule07LspSalsa, number: 7 },
    { ...devtoolsModule08DevEnvsCdes, number: 8 },
    { ...devtoolsModule09CiAiTooling, number: 9 },
  ],
};
