import type { Module } from '@/types/content';
import { shellParsingExpansionTopic } from './shellParsingExpansion';
import { redirectionsErrexitJobControlTopic } from './redirectionsErrexitJobControl';
import { staffCliPipelinesTopic } from './staffCliPipelines';

export const devtoolsModule01ShellCli: Module = {
  id: '01-posix-shell-pipelines-tty-cli',
  number: 1,
  title: 'POSIX Shell, Pipelines, TTY/PTYs & Unix CLI Craft',
  subtitle:
    'Shell parsing & 8-step expansion order, why unquoted $VAR fractures filenames, subshell variable-loss traps, set -euo pipefail edge cases, left-to-right dup2() FD redirections, PTY N_TTY job control, and Staff CLI pipelines (ripgrep/fd/jq/awk/xargs -0).',
  prerequisites: 'Basic terminal command familiarity (execve, FDs, subshells, and PTYs are taught from first principles in Section 1.1).',
  status: 'ready',
  topics: [
    shellParsingExpansionTopic,
    redirectionsErrexitJobControlTopic,
    staffCliPipelinesTopic,
  ],
};
